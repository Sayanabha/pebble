import { useState, useEffect } from "react";

const TODAY = new Date().toISOString().slice(0, 10);

const DEFAULTS = [
  { id: 1, name: "Morning walk", category: "routine", streak: 3 },
  { id: 2, name: "Read 20 pages", category: "growth", streak: 7 },
  { id: 3, name: "Drink 2L water", category: "routine", streak: 1 },
  { id: 4, name: "Journal entry", category: "growth", streak: 5 },
];

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch { return fallback; }
}

export function useHabits() {
  const [habits, setHabits] = useState(() => load("pebble_habits", DEFAULTS));
  const [checked, setChecked] = useState(() => load(`pebble_checked_${TODAY}`, {}));
  const [history, setHistory] = useState(() => load("pebble_history", {}));

  useEffect(() => { localStorage.setItem("pebble_habits", JSON.stringify(habits)); }, [habits]);
  useEffect(() => { localStorage.setItem(`pebble_checked_${TODAY}`, JSON.stringify(checked)); }, [checked]);
  useEffect(() => { localStorage.setItem("pebble_history", JSON.stringify(history)); }, [history]);

  const toggle = (id) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      // update streak
      setHabits((hs) => hs.map((h) => {
        if (h.id !== id) return h;
        const wasChecked = prev[id];
        return { ...h, streak: wasChecked ? Math.max(0, h.streak - 1) : h.streak + 1 };
      }));
      return next;
    });
  };

  const addHabit = ({ name, category }) => {
    const id = Date.now();
    setHabits((prev) => [...prev, { id, name, category, streak: 0 }]);
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
    setChecked((prev) => { const n = { ...prev }; delete n[id]; return n; });
  };

  const completedCount = habits.filter((h) => checked[h.id]).length;
  const progress = habits.length ? completedCount / habits.length : 0;

  return { habits, checked, toggle, addHabit, deleteHabit, progress, completedCount };
}