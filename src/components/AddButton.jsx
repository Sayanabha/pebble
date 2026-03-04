export default function AddButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-8 right-6 w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center shadow-lg hover:bg-gray-700 active:scale-95 transition-all"
      aria-label="Add habit"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 3v12M3 9h12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    </button>
  );
}