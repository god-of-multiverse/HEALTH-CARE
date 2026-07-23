import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <HeroBackground />

      <HeroContent />
    </section>
  );
}