export default function Stars() {
  return (
    <div
      className="
        absolute
        inset-0
        opacity-70
      "
      style={{
        backgroundImage: `
          radial-gradient(circle at 20% 30%, white 1px, transparent 2px),
          radial-gradient(circle at 80% 20%, white 1px, transparent 2px),
          radial-gradient(circle at 40% 70%, white 1px, transparent 2px),
          radial-gradient(circle at 70% 80%, white 1px, transparent 2px),
          radial-gradient(circle at 10% 90%, white 1px, transparent 2px),
          radial-gradient(circle at 90% 60%, white 1px, transparent 2px)
        `,
        backgroundSize: "350px 350px",
      }}
    />
  );
}