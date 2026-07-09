// Lógica de reservas e preços da Sela.
// Funções puras, sem I/O — cobertas por testes em tests/booking.test.ts.

export const GUEST_FEE_PCT = 0.12; // taxa de serviço do cavaleiro
export const HOST_FEE_PCT = 0.05; // comissão do anfitrião
export const MIN_HOURS = 1;
export const MAX_HOURS = 4;

export interface Pricing {
  baseCents: number;
  guestFeeCents: number;
  hostFeeCents: number;
  totalCents: number; // o que o cavaleiro paga
  hostPayoutCents: number; // o que o anfitrião recebe
}

export function computePricing(hourlyCents: number, hours: number): Pricing {
  if (!Number.isInteger(hourlyCents) || hourlyCents <= 0) {
    throw new Error("hourlyCents inválido");
  }
  if (!Number.isInteger(hours) || hours < MIN_HOURS || hours > MAX_HOURS) {
    throw new Error("duração inválida");
  }
  const baseCents = hourlyCents * hours;
  const guestFeeCents = Math.round(baseCents * GUEST_FEE_PCT);
  const hostFeeCents = Math.round(baseCents * HOST_FEE_PCT);
  return {
    baseCents,
    guestFeeCents,
    hostFeeCents,
    totalCents: baseCents + guestFeeCents,
    hostPayoutCents: baseCents - hostFeeCents,
  };
}

/** Duas reservas no mesmo dia sobrepõem-se? Intervalos [start, start+hours). */
export function overlaps(
  aStart: number,
  aHours: number,
  bStart: number,
  bHours: number
): boolean {
  return aStart < bStart + bHours && bStart < aStart + aHours;
}

export interface FacilityHours {
  openHour: number;
  closeHour: number;
  openDays: string; // "0,1,2,..." com 0=domingo
}

export interface BusyBooking {
  startHour: number;
  hours: number;
  status: string;
}

/** Estados que bloqueiam o calendário (pendentes reservam o slot até decisão). */
export const BLOCKING_STATUSES = ["pending", "confirmed"];

export function isValidDateStr(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const d = new Date(date + "T00:00:00Z");
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === date;
}

export function weekdayOf(date: string): number {
  return new Date(date + "T00:00:00Z").getUTCDay();
}

export function isOpenOn(facility: FacilityHours, date: string): boolean {
  const days = facility.openDays.split(",").map((d) => parseInt(d, 10));
  return days.includes(weekdayOf(date));
}

export interface Slot {
  hour: number;
  available: boolean;
}

/**
 * Slots de 1h para um dia: cada hora entre a abertura e o fecho,
 * marcada como ocupada se colidir com uma reserva pendente/confirmada.
 */
export function slotsForDay(
  facility: FacilityHours,
  date: string,
  bookings: BusyBooking[]
): Slot[] {
  if (!isOpenOn(facility, date)) return [];
  const busy = bookings.filter((b) => BLOCKING_STATUSES.includes(b.status));
  const slots: Slot[] = [];
  for (let h = facility.openHour; h < facility.closeHour; h++) {
    const taken = busy.some((b) => overlaps(h, 1, b.startHour, b.hours));
    slots.push({ hour: h, available: !taken });
  }
  return slots;
}

/** O intervalo pedido cabe no horário e não colide com reservas ativas? */
export function isRangeAvailable(
  facility: FacilityHours,
  date: string,
  startHour: number,
  hours: number,
  bookings: BusyBooking[]
): boolean {
  if (!Number.isInteger(startHour) || !Number.isInteger(hours)) return false;
  if (hours < MIN_HOURS || hours > MAX_HOURS) return false;
  if (!isOpenOn(facility, date)) return false;
  if (startHour < facility.openHour) return false;
  if (startHour + hours > facility.closeHour) return false;
  return !bookings
    .filter((b) => BLOCKING_STATUSES.includes(b.status))
    .some((b) => overlaps(startHour, hours, b.startHour, b.hours));
}

/** "YYYY-MM-DD" de hoje em UTC (referência única do MVP). */
export function todayStr(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function isPastDate(date: string, now = new Date()): boolean {
  return date < todayStr(now);
}
