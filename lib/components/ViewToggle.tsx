interface ViewToggleProps {
  viewMode: "narrative" | "timeline";
  onToggle: () => void;
}

export default function ViewToggle({ viewMode, onToggle }: ViewToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="group inline-flex items-center gap-2 rounded-full bg-gray-100 px-5 py-2.5 text-sm font-medium text-gray-800 shadow-sm transition hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400"
      aria-label={viewMode === "narrative" ? "Switch to timeline view" : "Switch to article view"}
    >
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        {viewMode === "narrative" ? (
          <>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            <circle cx="8" cy="6" r="1" fill="currentColor" />
            <circle cx="8" cy="12" r="1" fill="currentColor" />
            <circle cx="8" cy="18" r="1" fill="currentColor" />
          </>
        ) : (
          <>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 4h6M9 8h6M9 12h6M9 16h6M9 20h6" />
            <line x1="4" y1="6" x2="8" y2="6" strokeWidth="2" />
            <line x1="4" y1="10" x2="8" y2="10" strokeWidth="2" />
            <line x1="4" y1="14" x2="8" y2="14" strokeWidth="2" />
            <line x1="4" y1="18" x2="8" y2="18" strokeWidth="2" />
          </>
        )}
      </svg>
      {viewMode === "narrative" ? "View as Timeline" : "View as Article"}
    </button>
  );
}
