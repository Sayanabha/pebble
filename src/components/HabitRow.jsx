import { useState } from "react";

const CATEGORY_LABELS = { routine: "routine", growth: "growth", custom: "custom" };

export default function HabitRow({ habit, isChecked, onToggle, onDelete }) {
  const [popping, setPopping] = useState(false);
  const [holding, setHolding] = useState(false);
  let holdTimer = null;

  const handleCheck = () => {
    setPopping(true);
    onToggle(habit.id);
    setTimeout(() => setPopping(false), 350);
  };

  const handleMouseDown = () => {
    holdTimer = setTimeout(() => {
      setHolding(true);
    }, 600);
  };

  const handleMouseUp = () => {
    clearTimeout(holdTimer);
    if (holding) { onDelete(habit.id); setHolding(false); }
  };

  const dots = Array.from({ length: 7 }, (_, i) => i < Math.min(habit.streak, 7));

  return (
    <div
      className={`habit-row ${isChecked ? "done" : ""} flex items-center gap-4 px-6 py-4 rounded-xl cursor-default animate-fade-up`}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={() => { clearTimeout(holdTimer); setHolding(false); }}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
    >
      {/* Check ring */}
      <button
        className={`check-ring ${isChecked ? "checked" : ""} ${popping ? "animate-pop" : ""}`}
        onClick={handleCheck}
        aria-label="toggle habit"
      >
        {isChecked && (
          <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
            <path d="M1 4L4.5 7.5L11 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {/* Name + meta */}
      <div className="flex-1 min-w-0">
<p
  className={`text-sm font-medium truncate transition-all ${isChecked ? "line-through" : ""}`}
  style={{ color: isChecked ? "var(--text-secondary)" : "var(--text-primary)" }}
>          {habit.name}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className="tag-pill">{CATEGORY_LABELS[habit.category] || "custom"}</span>
          <div className="flex gap-[3px] items-center">
            {dots.map((active, i) => (
              <div key={i} className={`streak-dot ${active ? "active" : ""}`} />
            ))}
          </div>
          {habit.streak > 0 && (
            <span className="font-mono text-[10px] text-gray-400">{habit.streak}d</span>
          )}
        </div>
      </div>

      {/* Hold hint */}
      {holding && (
        <span className="text-[10px] font-mono text-red-400 animate-fade-up">release to delete</span>
      )}
    </div>
  );
}