export function euros(cents: number): string {
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export function hourLabel(hour: number): string {
  return `${String(hour).padStart(2, "0")}:00`;
}

export function dateLabel(date: string): string {
  return new Intl.DateTimeFormat("pt-PT", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date + "T00:00:00Z"));
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const DISCIPLINE_LABELS: Record<string, string> = {
  dressage: "Dressage",
  obstaculos: "Saltos de obstáculos",
  "equitacao-trabalho": "Equitação de trabalho",
  "atrelagem": "Atrelagem",
  "equitacao-classica": "Equitação clássica",
  passeio: "Passeio / lazer",
  volteio: "Volteio",
  horseball: "Horseball",
};

export const AMENITY_LABELS: Record<string, string> = {
  iluminacao: "Iluminação noturna",
  rega: "Rega automática",
  espelhos: "Espelhos",
  boxes: "Boxes de apoio",
  duche: "Duche para cavalos",
  "estacionamento-atrelado": "Estacionamento de atrelado",
  bar: "Bar / zona social",
  balneario: "Balneários",
  paddock: "Paddock de aquecimento",
  som: "Sistema de som",
};

export const KIND_LABELS: Record<string, string> = {
  coberto: "Picadeiro coberto",
  exterior: "Pista exterior",
  misto: "Coberto + exterior",
};

export const STATUS_LABELS: Record<string, string> = {
  pending: "Pendente",
  confirmed: "Confirmada",
  declined: "Recusada",
  cancelled: "Cancelada",
};
