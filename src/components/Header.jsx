import ThemeToggle from "./ThemeToggle";

export default function Header({ progress, completedCount, total, theme, onThemeToggle }) {
  const pct = Math.round(progress * 100);
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <header className="pt-10 pb-6 px-6">
      <div className="flex items-center justify-between mb-1">
        <p className="font-mono text-xs tracking-widest uppercase" style={{ color: "var(--text-secondary)" }}>
          {dateStr}
        </p>
        <ThemeToggle theme={theme} onToggle={onThemeToggle} />
      </div>
      <div className="flex items-end justify-between">
        <h1 className="text-3xl font-light tracking-tight" style={{ color: "var(--text-primary)" }}>
          {pct === 100 ? "All done." : pct === 0 ? "Let's begin." : "In progress."}
        </h1>
        <span className="font-mono text-sm mb-1" style={{ color: "var(--text-secondary)" }}>
          {completedCount}
          <span style={{ color: "var(--text-muted)" }}>/{total}</span>
        </span>
      </div>
      <div className="progress-bar-bg mt-4">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
    </header>
  );
}