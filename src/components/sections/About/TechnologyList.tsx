import { useEffect, useRef } from "react";
import type { StackFilter, Technology } from "@/data/technologies";

interface TechnologyListProps {
  activeFilter: StackFilter;
  ariaLabel: string;
  technologies: Technology[];
  isInView: boolean;
}

export default function TechnologyList({
  activeFilter,
  ariaLabel,
  technologies,
  isInView,
}: TechnologyListProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const animationsRef = useRef<Animation[]>([]);

  useEffect(() => {
    animationsRef.current.forEach((animation) => animation.cancel());
    animationsRef.current = [];

    if (
      !isInView ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const items = listRef.current?.querySelectorAll("li");
    if (!items) return;

    animationsRef.current = Array.from(items).map((element, index) =>
      element.animate(
        [
          { opacity: 0, transform: "translateY(12px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 420,
          delay: Math.min(index * 32, 160),
          easing: "cubic-bezier(.22, 1, .36, 1)",
          fill: "backwards",
        },
      ),
    );

    return () => {
      animationsRef.current.forEach((animation) => animation.cancel());
      animationsRef.current = [];
    };
  }, [activeFilter, isInView, technologies]);

  return (
    <ul
      ref={listRef}
      className="stack-words"
      dir="ltr"
      aria-label={ariaLabel}
      aria-live="polite"
    >
      {technologies.map((technology) => (
        <li key={technology.name}>{technology.name}</li>
      ))}
    </ul>
  );
}
