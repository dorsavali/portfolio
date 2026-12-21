import { useEffect, useRef } from "react";

interface ParticleMonogramProps {
  label: string;
}

interface Particle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  phase: number;
  shape: "rectangle" | "circle";
}

interface PointerPosition {
  x: number;
  y: number;
  active: boolean;
}

const INK = "#111724";
const ACCENT = "#ff2d91";

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(Math.max(value, minimum), maximum);
}

function roundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const safeRadius = Math.min(radius, width / 2, height / 2);

  context.beginPath();
  context.moveTo(x + safeRadius, y);
  context.lineTo(x + width - safeRadius, y);
  context.arcTo(x + width, y, x + width, y + safeRadius, safeRadius);
  context.lineTo(x + width, y + height - safeRadius);
  context.arcTo(
    x + width,
    y + height,
    x + width - safeRadius,
    y + height,
    safeRadius,
  );
  context.lineTo(x + safeRadius, y + height);
  context.arcTo(x, y + height, x, y + height - safeRadius, safeRadius);
  context.lineTo(x, y + safeRadius);
  context.arcTo(x, y, x + safeRadius, y, safeRadius);
  context.closePath();
}

export default function ParticleMonogram({ label }: ParticleMonogramProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    const canvas = canvasRef.current;

    if (!button || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let animationFrame = 0;
    let previousTime = 0;
    let reducedMotion = reducedMotionQuery.matches;
    let disposed = false;
    const pointer: PointerPosition = { x: 0, y: 0, active: false };

    const drawParticles = () => {
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        const speed = Math.hypot(particle.vx, particle.vy);
        const restingWidth = particle.size * 0.78;
        const particleWidth =
          restingWidth + Math.min(speed * 0.8, restingWidth * 1.35);
        const particleHeight = particle.size * 0.72;
        const rotation =
          speed > 0.08
            ? Math.atan2(particle.vy, particle.vx)
            : particle.phase * 0.2;

        context.save();
        context.translate(particle.x, particle.y);
        context.fillStyle = particle.color;

        if (particle.shape === "circle") {
          const diameter = particle.size * 0.72;
          context.beginPath();
          context.arc(0, 0, diameter / 2, 0, Math.PI * 2);
        } else {
          context.rotate(rotation);
          roundedRect(
            context,
            -particleWidth / 2,
            -particleHeight / 2,
            particleWidth,
            particleHeight,
            Math.min(4, particleHeight / 2),
          );
        }

        context.fill();
        context.restore();
      });
    };

    const stopAnimation = () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
      previousTime = 0;
    };

    const animate = (currentTime: number) => {
      const dt = previousTime
        ? clamp((currentTime - previousTime) / 16.67, 0.35, 1.8)
        : 1;
      previousTime = currentTime;
      const radius = Math.min(width, height) * 0.34;
      let maximumEnergy = 0;

      particles.forEach((particle) => {
        let forceX = (particle.ox - particle.x) * 0.075;
        let forceY = (particle.oy - particle.y) * 0.075;

        if (pointer.active) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.max(0.001, Math.hypot(dx, dy));

          if (distance < radius) {
            const force = (1 - distance / radius) ** 2 * 4.4;

            forceX +=
              (dx / distance) * force - (dy / distance) * force * 0.26;
            forceY +=
              (dy / distance) * force + (dx / distance) * force * 0.26;
          }
        }

        particle.vx =
          (particle.vx + forceX * dt) * Math.pow(0.79, dt);
        particle.vy =
          (particle.vy + forceY * dt) * Math.pow(0.79, dt);
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;

        maximumEnergy = Math.max(
          maximumEnergy,
          Math.hypot(particle.ox - particle.x, particle.oy - particle.y) +
            Math.hypot(particle.vx, particle.vy),
        );
      });

      drawParticles();

      if (!pointer.active && maximumEnergy < 0.13) {
        particles.forEach((particle) => {
          particle.x = particle.ox;
          particle.y = particle.oy;
          particle.vx = 0;
          particle.vy = 0;
        });
        drawParticles();
        stopAnimation();
        return;
      }

      animationFrame = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (reducedMotion || animationFrame) return;
      previousTime = 0;
      animationFrame = window.requestAnimationFrame(animate);
    };

    const rebuildParticles = () => {
      const bounds = button.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);

      const stencilDensity = 2;
      const stencil = document.createElement("canvas");
      stencil.width = Math.round(width * stencilDensity);
      stencil.height = Math.round(height * stencilDensity);
      const stencilContext = stencil.getContext("2d", {
        willReadFrequently: true,
      });

      if (!stencilContext) return;

      const fontSize = Math.min(width * 0.9, height * 0.96);
      stencilContext.setTransform(
        stencilDensity,
        0,
        0,
        stencilDensity,
        0,
        0,
      );
      stencilContext.font = `700 ${fontSize}px "DM Sans"`;
      stencilContext.textBaseline = "alphabetic";

      const glyphMetrics = stencilContext.measureText("D");
      const ascent = glyphMetrics.actualBoundingBoxAscent;
      const descent = glyphMetrics.actualBoundingBoxDescent;
      const glyphWidth =
        glyphMetrics.actualBoundingBoxLeft +
        glyphMetrics.actualBoundingBoxRight;
      const glyphHeight = ascent + descent;
      const periodDiameter = glyphHeight * 0.2;
      const periodRadius = periodDiameter / 2;
      const compositionGap = glyphHeight * 0.12;
      const compositionWidth = glyphWidth + compositionGap + periodDiameter;
      const compositionStartX = (width - compositionWidth) / 2;
      const glyphOriginX =
        compositionStartX + glyphMetrics.actualBoundingBoxLeft;
      const baselineY = (height - glyphHeight) / 2 + ascent;
      const glyphBottom = baselineY + descent;
      const periodCenterX =
        compositionStartX + glyphWidth + compositionGap + periodRadius;
      const periodCenterY = glyphBottom - periodRadius;

      stencilContext.fillStyle = INK;
      stencilContext.fillText("D", glyphOriginX, baselineY);

      const pixels = stencilContext.getImageData(
        0,
        0,
        stencil.width,
        stencil.height,
      ).data;
      const step = clamp(Math.min(width, height) / 49, 4.4, 8);
      const nextParticles: Particle[] = [];

      const alphaCoverage = (x: number, y: number) => {
        const centerX = Math.round(x * stencilDensity);
        const centerY = Math.round(y * stencilDensity);
        const offsets = [
          [0, 0],
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1],
        ];
        let totalAlpha = 0;

        offsets.forEach(([offsetX, offsetY]) => {
          const pixelX = clamp(centerX + offsetX, 0, stencil.width - 1);
          const pixelY = clamp(centerY + offsetY, 0, stencil.height - 1);
          totalAlpha += pixels[(pixelY * stencil.width + pixelX) * 4 + 3];
        });

        return totalAlpha / offsets.length;
      };

      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          if (alphaCoverage(x, y) <= 180) continue;

          const phase = Math.sin(x * 0.31 + y * 0.15);

          nextParticles.push({
            ox: x,
            oy: y,
            x,
            y,
            vx: 0,
            vy: 0,
            color: INK,
            size: step,
            phase,
            shape: "rectangle",
          });
        }
      }

      const dotStep = periodDiameter / 9;
      const dotParticleRadius = dotStep * 0.36;
      const dotLimit = Math.ceil(
        (periodRadius - dotParticleRadius) / dotStep,
      );

      for (let row = -dotLimit; row <= dotLimit; row += 1) {
        for (let column = -dotLimit; column <= dotLimit; column += 1) {
          const dx = column * dotStep;
          const dy = row * dotStep;

          if (
            Math.hypot(dx, dy) >
            periodRadius - dotParticleRadius + 0.001
          ) {
            continue;
          }

          const x = periodCenterX + dx;
          const y = periodCenterY + dy;

          nextParticles.push({
            ox: x,
            oy: y,
            x,
            y,
            vx: 0,
            vy: 0,
            color: ACCENT,
            size: dotStep,
            phase: Math.sin(x * 0.31 + y * 0.15),
            shape: "circle",
          });
        }
      }

      stopAnimation();
      particles = nextParticles;
      pointer.active = false;
      drawParticles();
    };

    const getLocalPoint = (clientX: number, clientY: number) => {
      const bounds = button.getBoundingClientRect();
      return { x: clientX - bounds.left, y: clientY - bounds.top };
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType === "touch") return;

      const point = getLocalPoint(event.clientX, event.clientY);
      pointer.x = point.x;
      pointer.y = point.y;
      pointer.active = true;
      startAnimation();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      startAnimation();
    };

    const handleClick = (event: MouseEvent) => {
      if (reducedMotion || particles.length === 0) return;

      const interactionPoint =
        event.detail === 0
          ? { x: width / 2, y: height / 2 }
          : getLocalPoint(event.clientX, event.clientY);
      const mobileMultiplier =
        window.innerWidth <= 680 ? clamp(width / 210, 0.52, 1) : 1;

      pointer.active = false;

      particles.forEach((particle) => {
        const dx = particle.x - interactionPoint.x;
        const dy = particle.y - interactionPoint.y;
        const distance = Math.max(4, Math.hypot(dx, dy));
        const strength =
          (8 + 10 * Math.exp(-distance / 100)) * mobileMultiplier;

        particle.vx +=
          (dx / distance) * strength - particle.phase * 2.7;
        particle.vy +=
          (dy / distance) * strength + particle.phase * 2.7;
      });

      startAnimation();
    };

    const handleMotionPreference = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      pointer.active = false;

      if (reducedMotion) {
        stopAnimation();
        particles.forEach((particle) => {
          particle.x = particle.ox;
          particle.y = particle.oy;
          particle.vx = 0;
          particle.vy = 0;
        });
        drawParticles();
      }
    };

    const handleVisibilityChange = () => {
      pointer.active = false;
      if (document.hidden) stopAnimation();
      else startAnimation();
    };

    const resizeObserver = new ResizeObserver(rebuildParticles);

    button.addEventListener("pointermove", handlePointerMove);
    button.addEventListener("pointerleave", handlePointerLeave);
    button.addEventListener("click", handleClick);
    reducedMotionQuery.addEventListener("change", handleMotionPreference);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const initialize = async () => {
      try {
        await document.fonts.load('700 100px "DM Sans"');
      } catch {
        // The local fallback still allows the canvas to render if FontFaceSet fails.
      }

      if (disposed) return;
      rebuildParticles();
      resizeObserver.observe(button);
    };

    void initialize();

    return () => {
      disposed = true;
      stopAnimation();
      resizeObserver.disconnect();
      button.removeEventListener("pointermove", handlePointerMove);
      button.removeEventListener("pointerleave", handlePointerLeave);
      button.removeEventListener("click", handleClick);
      reducedMotionQuery.removeEventListener("change", handleMotionPreference);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <button
      ref={buttonRef}
      className="monogram-art"
      type="button"
      aria-label={label}
    >
      <canvas ref={canvasRef} aria-hidden="true" />
    </button>
  );
}
