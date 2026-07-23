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
          className={`mt-5 flex h-20 items-center justify-between rounded-3xl border px-8 transition-all duration-500 ${
           isScrolled
  ? "border-white/20 bg-white/10 backdrop-blur-2xl shadow-2xl"
  : "border-white/10 bg-white/5 backdrop-blur-md shadow-lg"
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