import { motion } from "framer-motion";

export default function NavLogo() {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex items-center gap-3 cursor-pointer"
    >
      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500" />

      <span className="text-2xl font-bold text-gradient">
        Galaxious
      </span>
    </motion.div>
  );
}