export function MeshBackground({ className = "" }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div className="absolute -left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-[var(--glow-1)] opacity-40 blur-[100px] animate-pulse-slow" />
      <div className="absolute -right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-[var(--glow-2)] opacity-35 blur-[90px] animate-float" />
      <div className="absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-full bg-[var(--glow-3)] opacity-30 blur-[80px]" />
    </div>
  );
}
