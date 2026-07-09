import { z } from "zod";
import { MAX_HOURS, MIN_HOURS } from "./booking";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Nome demasiado curto").max(80),
  email: z.string().trim().toLowerCase().email("Email inválido"),
  password: z.string().min(8, "A palavra-passe precisa de 8+ caracteres").max(200),
  role: z.enum(["rider", "host"]).default("rider"),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});

export const createBookingSchema = z.object({
  facilityId: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data inválida"),
  startHour: z.number().int().min(0).max(23),
  hours: z.number().int().min(MIN_HOURS).max(MAX_HOURS),
  horses: z.number().int().min(1).max(10).default(1),
  note: z.string().trim().max(500).optional(),
});

export const updateBookingSchema = z.object({
  action: z.enum(["confirm", "decline", "cancel"]),
});

export const createFacilitySchema = z.object({
  name: z.string().trim().min(3).max(80),
  kind: z.enum(["coberto", "exterior", "misto"]),
  disciplines: z.array(z.string().trim().min(1)).min(1).max(8),
  description: z.string().trim().min(30, "Descreve a instalação (30+ caracteres)").max(2000),
  location: z.string().trim().min(2).max(80),
  region: z.string().trim().min(2).max(40),
  arena: z.string().trim().min(3).max(120),
  hourlyEuros: z.number().min(5).max(500),
  capacity: z.number().int().min(1).max(20).default(2),
  amenities: z.array(z.string().trim().min(1)).max(12).default([]),
  openHour: z.number().int().min(0).max(22).default(8),
  closeHour: z.number().int().min(1).max(24).default(20),
  openDays: z.array(z.number().int().min(0).max(6)).min(1).default([0, 1, 2, 3, 4, 5, 6]),
  instantBook: z.boolean().default(false),
}).refine((f) => f.closeHour > f.openHour, {
  message: "A hora de fecho tem de ser depois da abertura",
  path: ["closeHour"],
});

export const createReviewSchema = z.object({
  bookingId: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().min(5).max(1000),
});
