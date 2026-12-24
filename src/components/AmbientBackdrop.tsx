export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      <div className="ambient-light-wash absolute inset-0" />
      <div className="ambient-orb-field absolute inset-0">
        <div
          className="ambient-orb ambient-orb-1 absolute -top-40 -left-32 w-[42rem] h-[42rem] rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--ambient-orb-blue) 0%, var(--ambient-orb-blue-soft) 38%, transparent 72%)",
          }}
        />
        <div
          className="ambient-orb ambient-orb-2 absolute top-24 -right-32 w-[38rem] h-[38rem] rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--ambient-orb-magenta) 0%, var(--ambient-orb-magenta-soft) 38%, transparent 72%)",
          }}
        />
        <div
          className="ambient-orb ambient-orb-3 absolute bottom-8 left-[12%] w-[34rem] h-[34rem] rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--ambient-orb-blue) 0%, var(--ambient-orb-blue-lower-soft) 36%, transparent 72%)",
          }}
        />
        <div
          className="ambient-orb ambient-orb-4 absolute top-[42%] right-[16%] w-[28rem] h-[28rem] rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--ambient-orb-yellow) 0%, var(--ambient-orb-yellow-soft) 36%, transparent 70%)",
          }}
        />
      </div>
      <div className="ambient-grid-wrap absolute inset-x-0 bottom-0 h-[44vh] min-h-[260px] max-h-[460px] overflow-hidden">
        <div className="ambient-grid-floor absolute -left-[35%] -right-[35%] -bottom-[25%] h-[150%]" />
      </div>
    </div>
  );
}
