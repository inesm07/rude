import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { updateBookingSchema } from "@/lib/validation";

// Transições de estado:
//   anfitrião: pending -> confirmed | declined
//   cavaleiro: pending | confirmed -> cancelled
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sessão necessária" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = updateBookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Ação inválida" }, { status: 400 });
  }
  const { action } = parsed.data;

  const booking = await prisma.booking.findUnique({
    where: { id: params.id },
    include: { facility: { select: { hostId: true } } },
  });
  if (!booking) {
    return NextResponse.json({ error: "Reserva não encontrada" }, { status: 404 });
  }

  const isHost = booking.facility.hostId === user.id;
  const isRider = booking.riderId === user.id;

  let newStatus: string | null = null;
  if (action === "confirm" && isHost && booking.status === "pending") {
    newStatus = "confirmed";
  } else if (action === "decline" && isHost && booking.status === "pending") {
    newStatus = "declined";
  } else if (
    action === "cancel" &&
    isRider &&
    ["pending", "confirmed"].includes(booking.status)
  ) {
    newStatus = "cancelled";
  }

  if (!newStatus) {
    return NextResponse.json(
      { error: "Não tens permissão para esta ação neste estado" },
      { status: 403 }
    );
  }

  const updated = await prisma.booking.update({
    where: { id: booking.id },
    data: { status: newStatus },
  });
  return NextResponse.json({ ok: true, booking: updated });
}
