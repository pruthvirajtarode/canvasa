export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      <div className="studio-grid-bg absolute inset-0" />
      <div
        className="ambient-orb ambient-orb-1 absolute -top-48 -left-40 w-[38rem] h-[38rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--ambient-orb-blue) 0%, transparent 70%)",
        }}
      />
      <div
        className="ambient-orb ambient-orb-2 absolute top-12 -right-40 w-[34rem] h-[34rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--ambient-orb-magenta) 0%, transparent 70%)",
        }}
      />
      <div
        className="ambient-orb ambient-orb-3 absolute bottom-[-10rem] left-[32%] w-[32rem] h-[32rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--ambient-orb-yellow) 0%, transparent 72%)",
        }}
      />
    </div>
  );
}
