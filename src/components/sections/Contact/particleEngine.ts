import {
  clamp,
  createContactShape,
  type ContactMode,
  type ShapePoint,
} from "./particleGeometry";

interface Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  pink: boolean;
  alpha: number;
  targetAlpha: number;
}

interface CanvasTarget extends ShapePoint {
  x: number;
  y: number;
}

interface PointerState {
  x: number;
  y: number;
  active: boolean;
}

export interface ParticleEngine {
  morph: (mode: ContactMode) => void;
  destroy: () => void;
}

export function createParticleEngine(
  canvas: HTMLCanvasElement,
  host: HTMLElement,
): ParticleEngine {
  const context = canvas.getContext("2d");
  if (!context) return { morph: () => undefined, destroy: () => undefined };

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer: PointerState = { x: 0, y: 0, active: false };
  let particles: Particle[] = [];
  let mode: ContactMode = "envelope";
  let width = 1;
  let height = 1;
  let scale = 1;
  let pixelRatio = 1;
  let animationFrame = 0;
  let previousFrameTime = 0;
  let destroyed = false;

  const scaledTargets = (nextMode: ContactMode): CanvasTarget[] => {
    const uniformScale = Math.min(width / 240, height / 120);
    const offsetX = (width - 240 * uniformScale) / 2;
    const offsetY = (height - 120 * uniformScale) / 2;
    scale = uniformScale;

    return createContactShape(nextMode).map((point) => ({
      x: point.x * uniformScale + offsetX,
      y: point.y * uniformScale + offsetY,
      pink: point.pink,
    }));
  };

  const draw = () => {
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);
    const size = Math.max(2.5, 4 * scale);

    particles.forEach((particle) => {
      if (particle.alpha <= 0.001) return;
      const speed = Math.hypot(particle.vx, particle.vy);
      const stretch = Math.min(speed * 0.28, size * 1.1);

      context.save();
      context.globalAlpha = particle.alpha;
      context.translate(particle.x, particle.y);
      if (speed > 0.2) context.rotate(Math.atan2(particle.vy, particle.vx));
      context.fillStyle = particle.pink ? "#ff2d91" : "#111724";
      context.beginPath();
      context.roundRect(
        -(size + stretch) / 2,
        -size * 0.34,
        size + stretch,
        size * 0.68,
        Math.min(3, size / 2),
      );
      context.fill();
      context.restore();
    });
  };

  const stop = () => {
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    previousFrameTime = 0;
  };

  const animate = (now: number) => {
    const dt = previousFrameTime
      ? clamp((now - previousFrameTime) / 16.67, 0.35, 1.8)
      : 1;
    previousFrameTime = now;
    const radius = Math.min(75, height * 0.65);
    let allSettled = true;

    particles.forEach((particle) => {
      let fx = (particle.tx - particle.x) * 0.09;
      let fy = (particle.ty - particle.y) * 0.09;

      if (pointer.active && mode === "envelope") {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy);

        if (distance < radius && distance > 0.01) {
          const force = (1 - distance / radius) ** 2 * 4.4;
          fx += (dx / distance) * force;
          fy += (dy / distance) * force;
        }
      }

      particle.vx =
        (particle.vx + fx * dt) * Math.pow(0.77, dt);
      particle.vy =
        (particle.vy + fy * dt) * Math.pow(0.77, dt);
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.alpha +=
        (particle.targetAlpha - particle.alpha) * Math.min(0.18 * dt, 0.5);

      const movement =
        Math.abs(particle.x - particle.tx) +
        Math.abs(particle.y - particle.ty) +
        Math.abs(particle.vx) +
        Math.abs(particle.vy);
      const settled =
        movement <= 0.16 &&
        Math.abs(particle.alpha - particle.targetAlpha) <= 0.01;

      if (settled && !pointer.active) {
        particle.x = particle.tx;
        particle.y = particle.ty;
        particle.vx = 0;
        particle.vy = 0;
        particle.alpha = particle.targetAlpha;
      } else {
        allSettled = false;
      }
    });

    particles = particles.filter(
      (particle) => !(particle.targetAlpha === 0 && particle.alpha < 0.01),
    );
    draw();

    if (allSettled && !pointer.active) {
      stop();
      return;
    }

    animationFrame = window.requestAnimationFrame(animate);
  };

  const start = () => {
    if (motionQuery.matches || animationFrame || destroyed) return;
    previousFrameTime = 0;
    animationFrame = window.requestAnimationFrame(animate);
  };

  const applyImmediately = (nextMode: ContactMode) => {
    const targets = scaledTargets(nextMode);
    particles = targets.map((target) => ({
      x: target.x,
      y: target.y,
      tx: target.x,
      ty: target.y,
      vx: 0,
      vy: 0,
      pink: target.pink,
      alpha: 1,
      targetAlpha: 1,
    }));
    mode = nextMode;
    pointer.active = false;
    stop();
    draw();
  };

  const morph = (nextMode: ContactMode) => {
    mode = nextMode;
    pointer.active = false;
    if (motionQuery.matches || particles.length === 0) {
      applyImmediately(nextMode);
      return;
    }

    const targets = scaledTargets(nextMode);
    const used = new Set<number>();

    targets.forEach((target) => {
      let bestIndex = -1;
      let bestCost = Number.POSITIVE_INFINITY;

      particles.forEach((particle, index) => {
        if (used.has(index)) return;
        const cost =
          (particle.x - target.x) ** 2 +
          (particle.y - target.y) ** 2 +
          (particle.pink !== target.pink ? 130 : 0);
        if (cost < bestCost) {
          bestCost = cost;
          bestIndex = index;
        }
      });

      if (bestIndex === -1) {
        particles.push({
          x: width / 2,
          y: height / 2,
          tx: target.x,
          ty: target.y,
          vx: 0,
          vy: 0,
          pink: target.pink,
          alpha: 0,
          targetAlpha: 1,
        });
        used.add(particles.length - 1);
        return;
      }

      const particle = particles[bestIndex];
      used.add(bestIndex);
      particle.tx = target.x;
      particle.ty = target.y;
      particle.pink = target.pink;
      particle.targetAlpha = 1;
    });

    particles.forEach((particle, index) => {
      if (used.has(index)) return;
      particle.tx = width / 2;
      particle.ty = height / 2;
      particle.targetAlpha = 0;
    });
    start();
  };

  const resize = () => {
    const bounds = canvas.getBoundingClientRect();
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    applyImmediately(mode);
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (
      motionQuery.matches ||
      mode !== "envelope" ||
      event.pointerType === "touch"
    ) {
      return;
    }
    const bounds = canvas.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    pointer.active = true;
    start();
  };

  const handlePointerLeave = () => {
    if (!pointer.active) return;
    pointer.active = false;
    start();
  };

  const handleMotionChange = () => applyImmediately(mode);
  const handleVisibilityChange = () => {
    pointer.active = false;
    if (document.hidden) stop();
    else start();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  host.addEventListener("pointermove", handlePointerMove);
  host.addEventListener("pointerleave", handlePointerLeave);
  motionQuery.addEventListener("change", handleMotionChange);
  document.addEventListener("visibilitychange", handleVisibilityChange);
  resize();

  return {
    morph,
    destroy: () => {
      destroyed = true;
      stop();
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerleave", handlePointerLeave);
      motionQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    },
  };
}
