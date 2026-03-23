import { Clock, MapPin, Lightbulb, ExternalLink } from "lucide-react";

interface Activity {
  time: string;
  activity: string;
  location: string;
  tip: string;
}

interface Day {
  day: number;
  title: string;
  activities: Activity[];
}

export function ItineraryCard({ day }: { day: Day }) {
  return (
    <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl overflow-hidden">
      {/* Day header */}
      <div className="bg-gradient-to-r from-orange-600/20 to-amber-600/10 px-5 py-3 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-sm font-bold text-white">
            {day.day}
          </span>
          <div>
            <span className="text-xs text-orange-400 uppercase tracking-wider">
              Day {day.day}
            </span>
            <h4 className="font-semibold text-white">{day.title}</h4>
          </div>
        </div>
      </div>

      {/* Activities */}
      <div className="p-5 space-y-0">
        {day.activities.map((activity, i) => (
          <div key={i} className="flex gap-4">
            {/* Timeline */}
            <div className="flex flex-col items-center">
              <div className="w-2.5 h-2.5 rounded-full bg-orange-500 mt-1.5 ring-4 ring-orange-500/10" />
              {i < day.activities.length - 1 && (
                <div className="w-px flex-1 bg-[var(--card-border)] my-1" />
              )}
            </div>

            {/* Content */}
            <div className="pb-5 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-3.5 h-3.5 text-orange-400" />
                <span className="text-sm font-medium text-orange-400">
                  {activity.time}
                </span>
              </div>
              <h5 className="font-medium text-white mb-1">
                {activity.activity}
              </h5>
              <a
                href={`https://www.google.com/maps/search/${encodeURIComponent(activity.location)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-orange-400 transition-colors mb-2 w-fit"
              >
                <MapPin className="w-3.5 h-3.5" />
                {activity.location}
                <ExternalLink className="w-3 h-3" />
              </a>
              <div className="flex items-start gap-1.5 text-xs text-amber-400/80 bg-amber-500/5 px-3 py-2 rounded-lg">
                <Lightbulb className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                <span>{activity.tip}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
