import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  BLOCKING_STATUSES,
  isPastDate,
  isValidDateStr,
  slotsForDay,
} from "@/lib/booking";

// Disponibilidade de um dia: GET /api/facilities/:id/slots?date=YYYY-MM-DD
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const date = new URL(req.url).searchParams.get("date") ?? "";
  if (!isValidDateStr(date)) {
    return NextResponse.json({ error: "Data inválida" }, { status: 400 });
  }

  const facility = await prisma.facility.findUnique({
    where: { id: params.id },
    select: { openHour: true, closeHour: true, openDays: true },
  });
  if (!facility) {
    return NextResponse.json({ error: "Instalação não encontrada" }, { status: 404 });
  }

  if (isPastDate(date)) {
    return NextResponse.json({ slots: [] });
  }

  const bookings = await prisma.booking.findMany({
    where: { facilityId: params.id, date, status: { in: BLOCKING_STATUSES } },
    select: { startHour: true, hours: true, status: true },
  });

  return NextResponse.json({ slots: slotsForDay(facility, date, bookings) });
}
