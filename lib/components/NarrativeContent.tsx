interface NarrativeContentProps {
  paragraphs: string[];
  extraParagraphs: string[];
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export default function NarrativeContent({
  paragraphs,
  extraParagraphs,
  isExpanded,
  onToggleExpand,
}: NarrativeContentProps) {
  return (
    <div className="mt-12">
      <div className="prose prose-lg mx-auto max-w-prose font-serif text-gray-800">
        {paragraphs.map((p, i) => (
          <p key={i} className="mb-6 leading-relaxed">
            {p}
          </p>
        ))}

        {isExpanded &&
          extraParagraphs.map((p, i) => (
            <p key={`extra-${i}`} className="mb-6 leading-relaxed">
              {p}
            </p>
          ))}

        <div className="mt-8 text-center">
          <button
            onClick={onToggleExpand}
            className="rounded-full border border-gray-300 px-6 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-400"
          >
            {isExpanded ? "Show less" : "Read more"}
          </button>
        </div>
      </div>
    </div>
  );
}
