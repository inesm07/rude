import { describe, expect, it } from "vitest";
import {
  computePricing,
  GUEST_FEE_PCT,
  HOST_FEE_PCT,
  isOpenOn,
  isPastDate,
  isRangeAvailable,
  isValidDateStr,
  overlaps,
  slotsForDay,
} from "../lib/booking";

const facility = { openHour: 8, closeHour: 20, openDays: "0,1,2,3,4,5,6" };
const weekdaysOnly = { openHour: 9, closeHour: 18, openDays: "1,2,3,4,5" };

describe("computePricing", () => {
  it("calcula base, taxas e totais para 1 hora", () => {
    const p = computePricing(3000, 1);
    expect(p.baseCents).toBe(3000);
    expect(p.guestFeeCents).toBe(Math.round(3000 * GUEST_FEE_PCT));
    expect(p.hostFeeCents).toBe(Math.round(3000 * HOST_FEE_PCT));
    expect(p.totalCents).toBe(3360);
    expect(p.hostPayoutCents).toBe(2850);
  });

  it("escala com a duração", () => {
    const p = computePricing(2500, 3);
    expect(p.baseCents).toBe(7500);
    expect(p.totalCents).toBe(7500 + Math.round(7500 * 0.12));
  });

  it("a plataforma ganha as duas taxas", () => {
    const p = computePricing(3333, 2);
    const take = p.totalCents - p.hostPayoutCents;
    expect(take).toBe(p.guestFeeCents + p.hostFeeCents);
  });

  it("rejeita durações fora dos limites", () => {
    expect(() => computePricing(3000, 0)).toThrow();
    expect(() => computePricing(3000, 5)).toThrow();
    expect(() => computePricing(3000, 1.5)).toThrow();
  });

  it("rejeita preços inválidos", () => {
    expect(() => computePricing(0, 1)).toThrow();
    expect(() => computePricing(-100, 1)).toThrow();
  });
});

describe("overlaps", () => {
  it("deteta sobreposição parcial", () => {
    expect(overlaps(10, 2, 11, 2)).toBe(true);
    expect(overlaps(11, 2, 10, 2)).toBe(true);
  });

  it("deteta contenção total", () => {
    expect(overlaps(10, 4, 11, 1)).toBe(true);
  });

  it("intervalos adjacentes não colidem", () => {
    expect(overlaps(10, 2, 12, 2)).toBe(false);
    expect(overlaps(12, 2, 10, 2)).toBe(false);
  });
});

describe("datas", () => {
  it("valida o formato YYYY-MM-DD", () => {
    expect(isValidDateStr("2026-07-15")).toBe(true);
    expect(isValidDateStr("2026-02-30")).toBe(false);
    expect(isValidDateStr("15-07-2026")).toBe(false);
    expect(isValidDateStr("hoje")).toBe(false);
  });

  it("identifica datas passadas", () => {
    const now = new Date("2026-07-09T12:00:00Z");
    expect(isPastDate("2026-07-08", now)).toBe(true);
    expect(isPastDate("2026-07-09", now)).toBe(false);
    expect(isPastDate("2026-07-10", now)).toBe(false);
  });

  it("respeita os dias de abertura", () => {
    // 2026-07-11 é sábado (6), 2026-07-13 é segunda (1)
    expect(isOpenOn(weekdaysOnly, "2026-07-11")).toBe(false);
    expect(isOpenOn(weekdaysOnly, "2026-07-13")).toBe(true);
  });
});

describe("slotsForDay", () => {
  it("gera um slot por hora dentro do horário", () => {
    const slots = slotsForDay(facility, "2026-07-15", []);
    expect(slots).toHaveLength(12);
    expect(slots[0]).toEqual({ hour: 8, available: true });
    expect(slots.at(-1)).toEqual({ hour: 19, available: true });
  });

  it("marca como ocupadas as horas com reservas ativas", () => {
    const slots = slotsForDay(facility, "2026-07-15", [
      { startHour: 10, hours: 2, status: "confirmed" },
    ]);
    const map = Object.fromEntries(slots.map((s) => [s.hour, s.available]));
    expect(map[9]).toBe(true);
    expect(map[10]).toBe(false);
    expect(map[11]).toBe(false);
    expect(map[12]).toBe(true);
  });

  it("reservas pendentes bloqueiam; recusadas/canceladas não", () => {
    const slots = slotsForDay(facility, "2026-07-15", [
      { startHour: 9, hours: 1, status: "pending" },
      { startHour: 14, hours: 1, status: "declined" },
      { startHour: 16, hours: 1, status: "cancelled" },
    ]);
    const map = Object.fromEntries(slots.map((s) => [s.hour, s.available]));
    expect(map[9]).toBe(false);
    expect(map[14]).toBe(true);
    expect(map[16]).toBe(true);
  });

  it("devolve vazio em dias fechados", () => {
    expect(slotsForDay(weekdaysOnly, "2026-07-12", [])).toEqual([]); // domingo
  });
});

describe("isRangeAvailable", () => {
  it("aceita um intervalo livre dentro do horário", () => {
    expect(isRangeAvailable(facility, "2026-07-15", 10, 2, [])).toBe(true);
  });

  it("rejeita intervalos fora do horário", () => {
    expect(isRangeAvailable(facility, "2026-07-15", 7, 1, [])).toBe(false);
    expect(isRangeAvailable(facility, "2026-07-15", 19, 2, [])).toBe(false);
  });

  it("a última hora do dia é reservável", () => {
    expect(isRangeAvailable(facility, "2026-07-15", 19, 1, [])).toBe(true);
  });

  it("rejeita colisões com reservas ativas", () => {
    const busy = [{ startHour: 10, hours: 2, status: "confirmed" }];
    expect(isRangeAvailable(facility, "2026-07-15", 11, 2, busy)).toBe(false);
    expect(isRangeAvailable(facility, "2026-07-15", 12, 2, busy)).toBe(true);
  });

  it("rejeita dias fechados e durações inválidas", () => {
    expect(isRangeAvailable(weekdaysOnly, "2026-07-12", 10, 1, [])).toBe(false);
    expect(isRangeAvailable(facility, "2026-07-15", 10, 0, [])).toBe(false);
    expect(isRangeAvailable(facility, "2026-07-15", 10, 5, [])).toBe(false);
  });
});
