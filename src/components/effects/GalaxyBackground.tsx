import Stars from "./Stars";
import Aurora from "./Aurora";
import GridOverlay from "./GridOverlay";

export default function GalaxyBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* Base Background */}
      <div className="absolute inset-0 bg-slate-950" />

      {/* Aurora Glow */}
      <Aurora />

      {/* Animated Stars */}
      <Stars />

      {/* Grid */}
      <GridOverlay />

      {/* Radial Glow */}
      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[900px]
          w-[900px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-cyan-400/10
          blur-[180px]
        "
      />

      {/* Dark Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950" />
    </div>
  );
}