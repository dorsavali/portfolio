import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[var(--layout-max-width)] ${className}`}>
      {children}
    </div>
  );
}
export default Container;
