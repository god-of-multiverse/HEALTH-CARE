import Container from "../common/Container";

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

        <h1 className="mt-8 max-w-5xl">
          Your Intelligent
          <br />
          Healthcare Companion
        </h1>

        <p className="mt-8 max-w-3xl text-lg">
          Experience AI-assisted symptom analysis, medicine
          guidance, emergency support, and personalized health
          insights—all within a secure, modern platform.
        </p>

        <HeroButtons />

        <HeroStats />
      </div>
    </Container>
  );
}