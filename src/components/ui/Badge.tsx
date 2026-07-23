import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {}

export default function Button({
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "px-6 py-3 rounded-xl bg-cyan-400 text-black font-semibold transition hover:scale-105",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}