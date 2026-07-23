import { motion } from "framer-motion";

import Container from "../common/Container";
import NavLogo from "./NavLogo";
import NavLinks from "./NavLinks";
import NavActions from "./NavActions";

import useScroll from "../../hooks/useScroll";

export default function Navbar() {
  const isScrolled = useScroll();

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <Container>
        <nav
          className={`mt-4 flex h-16 items-center justify-between rounded-2xl border transition-all duration-300 ${
            isScrolled
              ? "bg-white/10 backdrop-blur-xl border-white/20 shadow-lg"
              : "bg-transparent border-transparent"
          } px-6`}
        >
          <NavLogo />

          <NavLinks />

          <NavActions />
        </nav>
      </Container>
    </motion.header>
  );
}