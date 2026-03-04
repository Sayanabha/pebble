import { useState } from "react";

export default function AddHabitModal({ onAdd, onClose }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("routine");

  const submit = () => {
    if (!name.trim()) return;
    onAdd({ name: name.trim(), category });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-base font-medium text-gray-900 mb-5">New habit</h2>

        <div className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="What's the habit?"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            autoFocus
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="routine">Routine</option>
            <option value="growth">Growth</option>
            <option value="custom">Custom</option>
          </select>
        </div>

        <div className="flex gap-2 mt-5">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm text-gray-400 border border-gray-200 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-gray-900 text-white hover:bg-gray-700 transition"
          >
            Add
          </button>
        </div>

        <p className="text-center text-[10px] font-mono text-gray-300 mt-4">
          hold any habit to delete it
        </p>
      </div>
    </div>
  );
}