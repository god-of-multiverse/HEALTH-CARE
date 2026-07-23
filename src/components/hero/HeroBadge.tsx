import { Sparkles } from "lucide-react";

export default function HeroBadge() {
  return (
    <div
      className="
        inline-flex
        items-center
        gap-2
        rounded-full
        border
        border-cyan-400/30
        bg-cyan-400/10
        px-5
        py-2
      "
    >
      <Sparkles size={18} />

      <span className="text-sm">
        AI-Powered Healthcare Platform
      </span>
    </div>
  );
}