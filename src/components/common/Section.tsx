import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

interface SectionProps {
  children: ReactNode;
  className?: string;
}

export default function Section({
  children,
  className,
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative py-24 md:py-32",
        className
      )}
    >
      {children}
    </section>
  );
}