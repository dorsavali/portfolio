import { useEffect, useRef, useState } from "react";
import ParticleEnvelope from "./ParticleEnvelope";

const EMAIL = "dorsavalli.dev@gmail.com";

type ContactStatus = "idle" | "copying" | "copied" | "error";

interface ContactClipboardProps {
  copyLabel: string;
  copiedLabel: string;
  errorLabel: string;
  isInView: boolean;
  onInteraction: () => void;
  onCopied: () => void;
}

function fallbackCopy(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);

  try {
    textarea.select();
    return document.execCommand("copy");
  } finally {
    textarea.remove();
  }
}

async function copyEmail() {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(EMAIL);
      return true;
    } catch {
      return fallbackCopy(EMAIL);
    }
  }

  return fallbackCopy(EMAIL);
}

export default function ContactClipboard({
  copyLabel,
  copiedLabel,
  errorLabel,
  isInView,
  onInteraction,
  onCopied,
}: ContactClipboardProps) {
  const [status, setStatus] = useState<ContactStatus>("idle");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const resetTimerRef = useRef<number | null>(null);
  const requestInFlightRef = useRef(false);

  useEffect(
    () => () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      requestInFlightRef.current = false;
    },
    [],
  );

  const handleCopy = async () => {
    if (
      requestInFlightRef.current ||
      status === "copying" ||
      status === "copied"
    ) {
      return;
    }
    requestInFlightRef.current = true;
    setStatus("copying");

    try {
      const copied = await copyEmail();
      if (!copied) throw new Error("Clipboard copy failed");
      setStatus("copied");
      onCopied();
      resetTimerRef.current = window.setTimeout(() => {
        setStatus("idle");
        requestInFlightRef.current = false;
        resetTimerRef.current = null;
      }, 2600);
    } catch {
      requestInFlightRef.current = false;
      setStatus("error");
    }
  };

  const isCopied = status === "copied";
  const isError = status === "error";
  const feedback = isCopied ? copiedLabel : isError ? errorLabel : "";

  return (
    <div
      className={`contact-panel reveal${isInView ? " in-view" : ""}`}
      onMouseEnter={onInteraction}
      onFocus={onInteraction}
    >
      <button
        ref={buttonRef}
        type="button"
        className="contact-clipboard"
        aria-label={copyLabel}
        data-copied={isCopied}
        data-error={isError}
        onClick={handleCopy}
      >
        <ParticleEnvelope
          mode={isCopied ? "check" : "envelope"}
          hostRef={buttonRef}
          enabled={isInView}
        />

        <span className="contact-card-row">
          <span className="contact-email" dir="ltr">
            {EMAIL}
          </span>
          <span className="copy-mark" aria-hidden="true">
            <i />
            <i />
          </span>
        </span>

        <span className="contact-copy-feedback">{feedback}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {feedback}
      </span>
    </div>
  );
}
