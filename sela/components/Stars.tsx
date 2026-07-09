import { Star } from "lucide-react";

export default function Stars({ rating, count }: { rating: number; count?: number }) {
  if (!count) {
    return <span className="text-sm text-stone-500">Sem avaliações</span>;
  }
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <Star className="h-4 w-4 fill-terra-500 text-terra-500" aria-hidden />
      <span className="font-semibold">{rating.toFixed(1)}</span>
      <span className="text-stone-500">({count})</span>
    </span>
  );
}
