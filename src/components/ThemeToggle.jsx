export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      className="relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none"
      style={{
        background: isDark ? "var(--text-primary)" : "var(--progress-bg)",
      }}
    >
      {/* track icons */}
      <span
        className="absolute inset-0 flex items-center justify-between px-1.5 pointer-events-none"
        aria-hidden
      >
        {/* sun */}
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
          <circle cx="5.5" cy="5.5" r="2.2" fill={isDark ? "transparent" : "#888"} />
          {[0,45,90,135,180,225,270,315].map((deg) => (
            <line
              key={deg}
              x1="5.5" y1="1.2" x2="5.5" y2="0.2"
              stroke={isDark ? "transparent" : "#888"}
              strokeWidth="1"
              strokeLinecap="round"
              transform={`rotate(${deg} 5.5 5.5)`}
            />
          ))}
        </svg>
        {/* moon */}
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M8.5 5.8A4 4 0 0 1 4.2 1.5a4 4 0 1 0 4.3 4.3z"
            fill={isDark ? "var(--bg)" : "transparent"}
          />
        </svg>
      </span>

      {/* thumb */}
      <span
        className="absolute top-0.5 w-5 h-5 rounded-full shadow-sm transition-all duration-300"
        style={{
          background: isDark ? "var(--bg)" : "var(--surface)",
          left: isDark ? "calc(100% - 22px)" : "2px",
          border: `1px solid ${isDark ? "var(--border)" : "var(--border-light)"}`,
        }}
      />
    </button>
  );
}