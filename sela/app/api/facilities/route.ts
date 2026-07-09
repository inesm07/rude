import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { createFacilitySchema } from "@/lib/validation";
import { slugify } from "@/lib/format";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sessão necessária" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = createFacilitySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos" },
      { status: 400 }
    );
  }
  const f = parsed.data;

  const baseSlug = slugify(f.name) || "picadeiro";
  let slug = baseSlug;
  for (let i = 2; await prisma.facility.findUnique({ where: { slug } }); i++) {
    slug = `${baseSlug}-${i}`;
  }

  const facility = await prisma.facility.create({
    data: {
      hostId: user.id,
      slug,
      name: f.name,
      kind: f.kind,
      disciplines: f.disciplines.join(","),
      description: f.description,
      location: f.location,
      region: f.region,
      arena: f.arena,
      hourlyCents: Math.round(f.hourlyEuros * 100),
      capacity: f.capacity,
      amenities: f.amenities.join(","),
      openHour: f.openHour,
      closeHour: f.closeHour,
      openDays: f.openDays.join(","),
      instantBook: f.instantBook,
      imageSeed: Math.floor(Math.random() * 1000) + 1,
    },
  });

  // Quem publica uma instalação passa a anfitrião.
  if (user.role !== "host") {
    await prisma.user.update({ where: { id: user.id }, data: { role: "host" } });
  }

  return NextResponse.json({ ok: true, facility }, { status: 201 });
}
