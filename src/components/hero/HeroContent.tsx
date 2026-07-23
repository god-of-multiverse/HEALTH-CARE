import Container from "../common/Container";
import { motion } from "framer-motion";
import HeroBadge from "./HeroBadge";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

export default function HeroContent() {
  return (
    <Container>
      <div
        className="
          flex
          min-h-screen
          flex-col
          items-center
          justify-center
          text-center
        "
      >
        <HeroBadge />

       <motion.h1
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.8,
    delay: 0.2,
  }}
  className="
    mt-10
    max-w-5xl
    text-center
    font-extrabold
    tracking-tight
  "
>
  Your Intelligent

  <span className="block gradient-text">
    Healthcare
  </span>

  <span className="block">
    Companion
  </span>
</motion.h1>

       <motion.p
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.8,
    delay: 0.45,
  }}
  className="
    mt-8
    max-w-2xl
    text-lg
    leading-8
    text-slate-300
  "
>
  AI-powered symptom analysis, medicine guidance,
  emergency assistance, and personalized healthcare—
  all designed to help you make informed decisions
  with confidence.
</motion.p>

        <HeroButtons />

        <HeroStats />
      </div>
    </Container>
  );
}