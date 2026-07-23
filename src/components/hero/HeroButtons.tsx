import { ArrowRight, Play } from "lucide-react";
import Button from "../ui/Button";

export default function HeroButtons() {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-5">
      <Button
        size="lg"
        rightIcon={<ArrowRight size={18} />}
      >
        Get Started
      </Button>

      <Button
        variant="secondary"
        size="lg"
        leftIcon={<Play size={18} />}
      >
        Watch Demo
      </Button>
    </div>
  );
}