import { Sun, Droplets, Thermometer, CalendarCheck, Shirt } from "lucide-react";

interface Weather {
  destination: string;
  season: string;
  temperature: string;
  conditions: string;
  humidity: string;
  bestTime: string;
  packingTips: string[];
}

export function WeatherCard({ weather }: { weather: Weather }) {
  return (
    <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl overflow-hidden">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-sky-600/20 via-blue-600/15 to-indigo-600/10 px-5 py-4 border-b border-[var(--card-border)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-sky-400 uppercase tracking-wider mb-1">
              Weather in {weather.destination}
            </p>
            <p className="text-2xl font-bold text-white">{weather.temperature}</p>
          </div>
          <div className="text-right">
            <Sun className="w-10 h-10 text-amber-400 ml-auto mb-1" />
            <p className="text-sm text-[var(--muted)]">{weather.season}</p>
          </div>
        </div>
      </div>

      <div className="p-5">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-red-400" />
            <div>
              <p className="text-xs text-[var(--muted)]">Conditions</p>
              <p className="text-sm text-white">{weather.conditions}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-400" />
            <div>
              <p className="text-xs text-[var(--muted)]">Humidity</p>
              <p className="text-sm text-white">{weather.humidity}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CalendarCheck className="w-4 h-4 text-green-400" />
            <div>
              <p className="text-xs text-[var(--muted)]">Best Time</p>
              <p className="text-sm text-white">{weather.bestTime}</p>
            </div>
          </div>
        </div>

        {/* Packing tips */}
        <div className="pt-3 border-t border-[var(--card-border)]">
          <p className="text-xs text-[var(--muted)] uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Shirt className="w-3.5 h-3.5" /> Packing Tips
          </p>
          <div className="flex flex-wrap gap-2">
            {weather.packingTips.map((tip, i) => (
              <span
                key={i}
                className="text-xs bg-sky-500/10 text-sky-400 px-2.5 py-1 rounded-md"
              >
                {tip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
