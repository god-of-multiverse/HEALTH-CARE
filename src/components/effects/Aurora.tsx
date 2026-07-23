export default function Aurora() {
  return (
    <>
      {/* Top Left Glow */}
      <div
        className="
          absolute
          -top-72
          -left-72
          h-[700px]
          w-[700px]
          rounded-full
          bg-cyan-500/15
          blur-[140px]
          animate-pulse
          float-slow
        "
      />

      {/* Bottom Right Glow */}
      <div
        className="
          absolute
          -bottom-80
          -right-80
          h-[800px]
          w-[800px]
          rounded-full
          bg-blue-600/10
          blur-[180px]
          animate-pulse
          float-slow
        "
        style={{
          animationDuration: "8s",
        }}
      />

      {/* Center Glow */}
      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[500px]
          w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-cyan-400/10
          blur-[120px]
          float-slow
        "
      />
    </>
  );
}