interface SectionHeadingProps {
  children: string;
  id?: string;
  className?: string;
}

export default function SectionHeading({
  children,
  id,
  className = "",
}: SectionHeadingProps) {
  return (
    <h2 id={id} className={`section-heading ${className}`.trim()}>
      {children}
    </h2>
  );
}
