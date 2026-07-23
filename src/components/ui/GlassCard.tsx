import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export default function GlassCard({
  children,
  className,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass rounded-3xl p-8",
        className
      )}
    >
      {children}
    </div>
  );
}