import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { createBookingSchema } from "@/lib/validation";
import {
  BLOCKING_STATUSES,
  computePricing,
  isPastDate,
  isRangeAvailable,
  isValidDateStr,
} from "@/lib/booking";

// Cria uma reserva. O pagamento é simulado no MVP (paymentRef "mock_...");
// em produção este passo cria um Stripe PaymentIntent com capture diferida
// e só captura quando o anfitrião confirma.
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Inicia sessão para reservar" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = createBookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos" },
      { status: 400 }
    );
  }
  const { facilityId, date, startHour, hours, horses, note } = parsed.data;

  if (!isValidDateStr(date) || isPastDate(date)) {
    return NextResponse.json({ error: "Escolhe uma data futura válida" }, { status: 400 });
  }

  const facility = await prisma.facility.findUnique({ where: { id: facilityId } });
  if (!facility || !facility.published) {
    return NextResponse.json({ error: "Instalação não encontrada" }, { status: 404 });
  }
  if (facility.hostId === user.id) {
    return NextResponse.json(
      { error: "Não podes reservar a tua própria instalação" },
      { status: 400 }
    );
  }
  if (horses > facility.capacity) {
    return NextResponse.json(
      { error: `Esta instalação aceita no máximo ${facility.capacity} conjuntos` },
      { status: 400 }
    );
  }

  const pricing = computePricing(facility.hourlyCents, hours);

  // Transação com re-verificação de conflito para evitar dupla reserva
  // entre a leitura e a escrita.
  try {
    const booking = await prisma.$transaction(async (tx) => {
      const dayBookings = await tx.booking.findMany({
        where: { facilityId, date, status: { in: BLOCKING_STATUSES } },
        select: { startHour: true, hours: true, status: true },
      });
      if (!isRangeAvailable(facility, date, startHour, hours, dayBookings)) {
        throw new Error("SLOT_TAKEN");
      }
      return tx.booking.create({
        data: {
          facilityId,
          riderId: user.id,
          date,
          startHour,
          hours,
          horses,
          note: note || null,
          status: facility.instantBook ? "confirmed" : "pending",
          ...pricing,
          paymentRef: `mock_${Date.now().toString(36)}`,
        },
      });
    });
    return NextResponse.json({ ok: true, booking }, { status: 201 });
  } catch (e) {
    if (e instanceof Error && e.message === "SLOT_TAKEN") {
      return NextResponse.json(
        { error: "Esse horário já não está disponível" },
        { status: 409 }
      );
    }
    throw e;
  }
}
