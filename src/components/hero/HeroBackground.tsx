export default function HeroBackground() {
  return (
    <>
      {/* Base Background */}
      <div className="absolute inset-0 bg-[var(--bg-primary)]" />

      {/* Cyan Glow */}
      <div
        className="
          absolute
          left-1/2
          top-0
          h-[500px]
          w-[500px]
          -translate-x-1/2
          rounded-full
          bg-cyan-400/10
          blur-[140px]
        "
      />

      {/* Purple Glow */}
      <div
        className="
          absolute
          bottom-0
          right-0
          h-[450px]
          w-[450px]
          rounded-full
          bg-violet-500/10
          blur-[140px]
        "
      />

      {/* Noise layer (we'll add later) */}
    </>
  );
}