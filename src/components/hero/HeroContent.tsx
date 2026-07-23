import Button from "../ui/Button";
import Container from "../common/Container";

export default function HeroContent() {
  return (
    <Container>
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center text-center">
        <p className="mb-4 text-cyan-400">
          AI-Powered Healthcare Platform
        </p>

        <h1 className="max-w-5xl text-6xl font-bold leading-tight">
          The Future of Healthcare Begins Here
        </h1>

        <p className="mt-6 max-w-2xl text-gray-300">
          Intelligent diagnostics, personalized insights, and
          modern healthcare tools—all in one experience.
        </p>

        <Button className="mt-10">
          Explore Platform
        </Button>
      </div>
    </Container>
  );
}