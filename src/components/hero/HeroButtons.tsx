import Button from "../ui/Button";

export default function HeroButtons() {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-5">
      <Button>
        Get Started
      </Button>

      <Button className="glass">
        Watch Demo
      </Button>
    </div>
  );
}