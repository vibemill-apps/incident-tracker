"use client";

import { useState } from "react";
import { articleData } from "@/lib/data";
import HeroSection from "@/lib/components/HeroSection";
import NarrativeContent from "@/lib/components/NarrativeContent";
import TimelineView from "@/lib/components/TimelineView";
import ViewToggle from "@/lib/components/ViewToggle";

export default function Page() {
  const [viewMode, setViewMode] = useState<"narrative" | "timeline">("narrative");
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleView = () => {
    setViewMode((prev) => (prev === "narrative" ? "timeline" : "narrative"));
  };

  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-3xl px-5 py-12 sm:px-6 lg:px-8">
        <HeroSection
          title={articleData.title}
          subtitle={articleData.subtitle}
          heroStat={articleData.heroStat}
          lede={articleData.lede}
        />

        <div className="mt-10 flex justify-end">
          <ViewToggle viewMode={viewMode} onToggle={toggleView} />
        </div>

        {viewMode === "narrative" ? (
          <>
            <NarrativeContent
              paragraphs={articleData.paragraphs}
              extraParagraphs={articleData.extraParagraphs}
              isExpanded={isExpanded}
              onToggleExpand={() => setIsExpanded(!isExpanded)}
            />
            <footer className="mt-16 border-t border-gray-200 pt-8">
              <div className="prose prose-gray max-w-none text-sm">
                <h3 className="text-base font-semibold">Sources</h3>
                <ul>
                  {articleData.sources.map((s, i) => (
                    <li key={i}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline hover:text-blue-800"
                      >
                        {s.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </footer>
          </>
        ) : (
          <>
            <TimelineView events={articleData.timelineEvents} />
            <footer className="mt-16 border-t border-gray-200 pt-8">
              <div className="prose prose-gray max-w-none text-sm">
                <h3 className="text-base font-semibold">Sources</h3>
                <ul>
                  {articleData.sources.map((s, i) => (
                    <li key={i}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline hover:text-blue-800"
                      >
                        {s.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </footer>
          </>
        )}
      </article>
    </main>
  );
}
// hmm
