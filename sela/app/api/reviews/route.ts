import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { createReviewSchema } from "@/lib/validation";
import { todayStr } from "@/lib/booking";

// Só o cavaleiro de uma reserva confirmada e já decorrida pode avaliar.
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sessão necessária" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = createReviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos" },
      { status: 400 }
    );
  }
  const { bookingId, rating, comment } = parsed.data;

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { review: true },
  });
  if (!booking || booking.riderId !== user.id) {
    return NextResponse.json({ error: "Reserva não encontrada" }, { status: 404 });
  }
  if (booking.status !== "confirmed" || booking.date > todayStr()) {
    return NextResponse.json(
      { error: "Só podes avaliar reservas confirmadas já realizadas" },
      { status: 400 }
    );
  }
  if (booking.review) {
    return NextResponse.json({ error: "Esta reserva já foi avaliada" }, { status: 409 });
  }

  const review = await prisma.review.create({
    data: {
      bookingId,
      facilityId: booking.facilityId,
      authorId: user.id,
      rating,
      comment,
    },
  });
  return NextResponse.json({ ok: true, review }, { status: 201 });
}
