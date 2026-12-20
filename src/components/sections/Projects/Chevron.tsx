interface ChevronProps {
  className?: string;
}

export default function Chevron({ className = "" }: ChevronProps) {
  return (
    <span className={`project-chevron ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 12 12">
        <path d="m3.5 4.75 2.5 2.5 2.5-2.5" />
      </svg>
    </span>
  );
}
