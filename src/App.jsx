import { useState } from "react";
import { useHabits } from "./hooks/useHabits";
import { useTheme } from "./hooks/useTheme";
import Header from "./components/Header";
import HabitRow from "./components/HabitRow";
import AddHabitModal from "./components/AddHabitModal";
import AddButton from "./components/AddButton";

const FILTERS = ["all", "routine", "growth", "custom"];

export default function App() {
  const { habits, checked, toggle, addHabit, deleteHabit, progress, completedCount } = useHabits();
  const { theme, toggle: toggleTheme } = useTheme();
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? habits : habits.filter((h) => h.category === filter);
  const pending = filtered.filter((h) => !checked[h.id]);
  const done = filtered.filter((h) => checked[h.id]);

  return (
    <div className="min-h-screen max-w-md mx-auto relative pb-28">
      <Header
        progress={progress}
        completedCount={completedCount}
        total={habits.length}
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      {/* Filter tabs */}
      <div className="flex gap-2 px-6 mb-4">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="tag-pill cursor-pointer"
            style={
              filter === f
                ? { background: "var(--text-primary)", color: "var(--bg)", borderColor: "var(--text-primary)" }
                : {}
            }
          >
            {f}
          </button>
        ))}
      </div>

      {/* Habit list */}
      <main className="px-2">
        {habits.length === 0 && (
          <div className="text-center py-20">
            <p className="font-mono text-sm" style={{ color: "var(--text-muted)" }}>no habits yet</p>
            <p className="font-mono text-xs mt-1" style={{ color: "var(--text-muted)" }}>tap + to add one</p>
          </div>
        )}

        {pending.map((h, i) => (
          <div key={h.id} style={{ animationDelay: `${i * 40}ms` }}>
            <HabitRow habit={h} isChecked={false} onToggle={toggle} onDelete={deleteHabit} />
          </div>
        ))}

        {done.length > 0 && (
          <>
            <div className="flex items-center gap-3 px-6 mt-4 mb-1">
              <div className="h-px flex-1" style={{ background: "var(--border)" }} />
              <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
                done
              </span>
              <div className="h-px flex-1" style={{ background: "var(--border)" }} />
            </div>
            {done.map((h, i) => (
              <div key={h.id} style={{ animationDelay: `${i * 40}ms` }}>
                <HabitRow habit={h} isChecked={true} onToggle={toggle} onDelete={deleteHabit} />
              </div>
            ))}
          </>
        )}
      </main>

      {showModal && (
        <AddHabitModal onAdd={addHabit} onClose={() => setShowModal(false)} />
      )}

      <AddButton onClick={() => setShowModal(true)} />
    </div>
  );
}