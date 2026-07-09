import Link from "next/link";
import { MapPin, Zap } from "lucide-react";
import FacilityArt from "./FacilityArt";
import Stars from "./Stars";
import { euros, KIND_LABELS } from "@/lib/format";

export interface FacilityCardData {
  slug: string;
  name: string;
  kind: string;
  location: string;
  hourlyCents: number;
  imageSeed: number;
  instantBook: boolean;
  avgRating: number;
  reviewCount: number;
}

export default function FacilityCard({ facility }: { facility: FacilityCardData }) {
  return (
    <Link
      href={`/picadeiros/${facility.slug}`}
      className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <FacilityArt seed={facility.imageSeed} className="h-full w-full transition group-hover:scale-105" />
        {facility.instantBook && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-terra-800">
            <Zap className="h-3 w-3" /> Reserva imediata
          </span>
        )}
      </div>
      <div className="space-y-1.5 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-stone-900 group-hover:text-terra-800">
            {facility.name}
          </h3>
          <Stars rating={facility.avgRating} count={facility.reviewCount} />
        </div>
        <p className="flex items-center gap-1 text-sm text-stone-500">
          <MapPin className="h-3.5 w-3.5" />
          {facility.location} · {KIND_LABELS[facility.kind] ?? facility.kind}
        </p>
        <p className="pt-1 text-sm text-stone-900">
          <span className="font-bold">{euros(facility.hourlyCents)}</span>
          <span className="text-stone-500"> / hora</span>
        </p>
      </div>
    </Link>
  );
}
