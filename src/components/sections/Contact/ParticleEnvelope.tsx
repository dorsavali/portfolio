import { useEffect, useRef, type RefObject } from "react";
import type { ContactMode } from "./particleGeometry";
import type { ParticleEngine } from "./particleEngine";

interface ParticleEnvelopeProps {
  mode: ContactMode;
  hostRef: RefObject<HTMLButtonElement | null>;
  enabled: boolean;
}

export default function ParticleEnvelope({
  mode,
  hostRef,
  enabled,
}: ParticleEnvelopeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<ParticleEngine | null>(null);
  const modeRef = useRef(mode);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host || !enabled) return;
    let disposed = false;

    void import("./particleEngine").then(({ createParticleEngine }) => {
      if (disposed) return;
      const engine = createParticleEngine(canvas, host);
      engineRef.current = engine;
      if (modeRef.current !== "envelope") engine.morph(modeRef.current);
    });

    return () => {
      disposed = true;
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, [enabled, hostRef]);

  useEffect(() => {
    modeRef.current = mode;
    engineRef.current?.morph(mode);
  }, [mode]);

  return (
    <span className="contact-art">
      <canvas ref={canvasRef} aria-hidden="true" />
    </span>
  );
}
