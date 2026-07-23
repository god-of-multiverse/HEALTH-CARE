import Container from "../../components/common/Container";
import Section from "../../components/common/Section";
import GlassCard from "../../components/ui/GlassCard";
import Button from "../../components/ui/Button";

export default function Landing() {
  return (
    <Section>
      <Container>
        <GlassCard>
          <h1 className="text-5xl font-bold">
            Galaxious Health
          </h1>

          <p className="mt-4 text-gray-300">
            AI-powered healthcare platform.
          </p>

          <Button className="mt-8">
            Get Started
          </Button>
        </GlassCard>
      </Container>
    </Section>
  );
}