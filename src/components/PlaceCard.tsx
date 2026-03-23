import {
  Landmark,
  TreePine,
  Church,
  ShoppingBag,
  UtensilsCrossed,
  Mountain,
  Palmtree,
  Building2,
  Clock,
  Ticket,
  ExternalLink,
} from "lucide-react";

const categoryConfig: Record<
  string,
  { icon: React.ReactNode; color: string }
> = {
  heritage: {
    icon: <Landmark className="w-4 h-4" />,
    color: "text-amber-400 bg-amber-500/10",
  },
  nature: {
    icon: <TreePine className="w-4 h-4" />,
    color: "text-emerald-400 bg-emerald-500/10",
  },
  temple: {
    icon: <Church className="w-4 h-4" />,
    color: "text-orange-400 bg-orange-500/10",
  },
  market: {
    icon: <ShoppingBag className="w-4 h-4" />,
    color: "text-pink-400 bg-pink-500/10",
  },
  food: {
    icon: <UtensilsCrossed className="w-4 h-4" />,
    color: "text-red-400 bg-red-500/10",
  },
  adventure: {
    icon: <Mountain className="w-4 h-4" />,
    color: "text-cyan-400 bg-cyan-500/10",
  },
  beach: {
    icon: <Palmtree className="w-4 h-4" />,
    color: "text-sky-400 bg-sky-500/10",
  },
  museum: {
    icon: <Building2 className="w-4 h-4" />,
    color: "text-violet-400 bg-violet-500/10",
  },
};

interface Place {
  name: string;
  description: string;
  category: string;
  timing: string;
  entryFee: string;
}

export function PlaceCard({ place }: { place: Place }) {
  const config = categoryConfig[place.category] || categoryConfig.heritage;
  const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(place.name)}`;

  return (
    <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="block bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4 hover:border-orange-500/30 transition-all group cursor-pointer">
      <div
        className={`w-10 h-10 rounded-lg ${config.color} flex items-center justify-center mb-3`}
      >
        {config.icon}
      </div>

      <h4 className="font-semibold text-white group-hover:text-orange-400 transition-colors mb-1.5">
        {place.name}
      </h4>
      <p className="text-sm text-[var(--muted)] mb-3 leading-relaxed">
        {place.description}
      </p>

      <div className="flex items-center gap-4 text-xs text-[var(--muted)] pt-3 border-t border-[var(--card-border)]">
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          {place.timing}
        </span>
        <span className="flex items-center gap-1">
          <Ticket className="w-3.5 h-3.5" />
          {place.entryFee}
        </span>
        <span className="flex items-center gap-1 ml-auto group-hover:text-orange-400 transition-colors">
          Map <ExternalLink className="w-3 h-3" />
        </span>
      </div>
    </a>
  );
}
