import { Brain, ShieldCheck, Stethoscope } from "lucide-react";

const items = [
  {
    icon: Brain,
    title: "AI Assistance",
    description: "Smart health guidance",
  },
  {
    icon: ShieldCheck,
    title: "Privacy First",
    description: "Designed with security in mind",
  },
  {
    icon: Stethoscope,
    title: "Health Tools",
    description: "Multiple healthcare features",
  },
];

export default function HeroStats() {
  return (
    <div className="mt-16 grid gap-6 md:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
  key={item.title}
  className="
    glass
    rounded-3xl
    p-8
    text-center
    transition-all
    duration-300
    hover:-translate-y-2
    hover:shadow-2xl
  "
>
            <Icon className="mx-auto mb-4 h-8 w-8 text-cyan-400" />

            <h3 className="text-lg font-semibold">
              {item.title}
            </h3>

            <p className="mt-2 text-sm text-gray-300">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}