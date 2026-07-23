import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="
        glass
        inline-flex
        items-center
        gap-3
        rounded-full
        px-5
        py-3
      "
    >
      <Sparkles
        className="text-cyan-400"
        size={18}
      />

      <span className="font-medium">
        AI Powered Healthcare
      </span>

      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-xs text-slate-300">
          Live
        </span>
      </div>
    </motion.div>
  );
}