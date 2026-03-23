import { Star, MapPin, Wifi, Car, Coffee, Dumbbell, Waves, Utensils, ExternalLink } from "lucide-react";

const amenityIcons: Record<string, React.ReactNode> = {
  wifi: <Wifi className="w-3.5 h-3.5" />,
  parking: <Car className="w-3.5 h-3.5" />,
  breakfast: <Coffee className="w-3.5 h-3.5" />,
  gym: <Dumbbell className="w-3.5 h-3.5" />,
  pool: <Waves className="w-3.5 h-3.5" />,
  restaurant: <Utensils className="w-3.5 h-3.5" />,
};

function getAmenityIcon(amenity: string) {
  const key = amenity.toLowerCase();
  for (const [k, icon] of Object.entries(amenityIcons)) {
    if (key.includes(k)) return icon;
  }
  return <Coffee className="w-3.5 h-3.5" />;
}

const categoryColors = {
  budget: "bg-green-500/10 text-green-400 border-green-500/20",
  "mid-range": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  luxury: "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

interface Hotel {
  name: string;
  rating: number;
  pricePerNight: string;
  location: string;
  amenities: string[];
  category: "budget" | "mid-range" | "luxury";
}

export function HotelCard({ hotel }: { hotel: Hotel }) {
  const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(hotel.name + " " + hotel.location + " hotel booking")}`;

  return (
    <a href={searchUrl} target="_blank" rel="noopener noreferrer" className="block bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5 hover:border-orange-500/30 transition-all group cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="font-semibold text-white group-hover:text-orange-400 transition-colors">
            {hotel.name}
          </h4>
          <div className="flex items-center gap-1.5 mt-1 text-sm text-[var(--muted)]">
            <MapPin className="w-3.5 h-3.5" />
            {hotel.location}
          </div>
        </div>
        <span
          className={`text-xs px-2.5 py-1 rounded-full border ${categoryColors[hotel.category]}`}
        >
          {hotel.category}
        </span>
      </div>

      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < Math.floor(hotel.rating)
                ? "text-amber-400 fill-amber-400"
                : "text-gray-600"
            }`}
          />
        ))}
        <span className="text-sm text-[var(--muted)] ml-1">
          {hotel.rating}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {hotel.amenities.map((amenity, i) => (
          <span
            key={i}
            className="flex items-center gap-1.5 text-xs text-[var(--muted)] bg-white/5 px-2.5 py-1 rounded-md"
          >
            {getAmenityIcon(amenity)}
            {amenity}
          </span>
        ))}
      </div>

      <div className="flex items-end justify-between pt-3 border-t border-[var(--card-border)]">
        <div>
          <span className="text-xl font-bold text-orange-400">
            {hotel.pricePerNight}
          </span>
          <span className="text-sm text-[var(--muted)]"> / night</span>
        </div>
        <span className="flex items-center gap-1 text-xs text-[var(--muted)] group-hover:text-orange-400 transition-colors">
          Book <ExternalLink className="w-3 h-3" />
        </span>
      </div>
    </a>
  );
}
