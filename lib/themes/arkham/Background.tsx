export function ArkhamBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background:
          "radial-gradient(ellipse at top, rgba(0,120,200,.18), transparent 55%), radial-gradient(ellipse at bottom, rgba(255,120,0,.08), transparent 60%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,.35) 0 1px, transparent 1px 3px)",
        }}
      />
    </div>
  );
}
