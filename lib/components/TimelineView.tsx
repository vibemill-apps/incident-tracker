interface TimelineEvent {
  time: string;
  description: string;
}

interface TimelineViewProps {
  events: TimelineEvent[];
}

export default function TimelineView({ events }: TimelineViewProps) {
  return (
    <div className="mt-12">
      <h2 className="mb-8 text-center font-serif text-2xl font-bold text-gray-900">
        Timeline of Events
      </h2>
      <div className="relative mx-auto max-w-2xl">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 h-full w-0.5 bg-gray-200 sm:left-6" />

        <ul className="space-y-10">
          {events.map((event, index) => (
            <li key={index} className="relative pl-12 sm:pl-16">
              {/* Dot */}
              <div className="absolute left-2 top-1.5 h-4 w-4 rounded-full border-2 border-gray-400 bg-white sm:left-4" />
              <time className="block text-sm font-medium uppercase tracking-wider text-gray-500">
                {event.time}
              </time>
              <p className="mt-1 text-base leading-relaxed text-gray-800">
                {event.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
