// Seed de demonstração: anfitriões e cavaleiros de teste, oito instalações
// pelo país e algumas reservas/avaliações para dar vida ao MVP.
import { PrismaClient, type Facility } from "@prisma/client";
import bcrypt from "bcryptjs";
import { computePricing } from "../lib/booking";

const prisma = new PrismaClient();

function dateFromToday(offsetDays: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

async function main() {
  await prisma.review.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.facility.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash("password123", 10);

  const [joao, teresa, miguel, ana, rui] = await Promise.all(
    [
      { name: "João Falcão", email: "joao@sela.pt", role: "host" },
      { name: "Teresa Vasconcelos", email: "teresa@sela.pt", role: "host" },
      { name: "Miguel Andrade", email: "miguel@sela.pt", role: "host" },
      { name: "Ana Correia", email: "ana@sela.pt", role: "rider" },
      { name: "Rui Peixoto", email: "rui@sela.pt", role: "rider" },
    ].map((u) => prisma.user.create({ data: { ...u, passwordHash: password } }))
  );

  const facilities = [
    {
      hostId: joao.id,
      slug: "picadeiro-coudelaria-do-vale-golega",
      name: "Picadeiro da Coudelaria do Vale",
      kind: "coberto",
      disciplines: "dressage,equitacao-classica,equitacao-trabalho",
      description:
        "Picadeiro coberto de 20x60 na capital do cavalo. Piso de areia de sílica com fibra geotêxtil, nivelado semanalmente. Espelhos ao longo do lado comprido e letras de dressage fixas. Ideal para preparar provas ou trabalhar ao frio e à chuva.\n\nA coudelaria cria Lusitanos há três gerações — pedimos apenas respeito pelos horários e pelo descanso dos cavalos residentes.",
      location: "Golegã, Santarém",
      region: "Ribatejo",
      arena: "20x60 m coberto, areia de sílica com fibra",
      hourlyCents: 3500,
      capacity: 3,
      amenities: "iluminacao,espelhos,boxes,duche,estacionamento-atrelado,paddock",
      openHour: 7,
      closeHour: 22,
      instantBook: true,
      imageSeed: 1,
    },
    {
      hostId: joao.id,
      slug: "pista-de-obstaculos-quinta-da-lezirira",
      name: "Pista de Obstáculos da Lezíria",
      kind: "exterior",
      disciplines: "obstaculos,passeio",
      description:
        "Pista exterior de 40x80 com piso de areia lavada e drenagem nova (2025). Parque completo de obstáculos: 14 saltos, bidés, ríos e linha de gimnástica. Montamos percursos a pedido com 24h de antecedência.\n\nJunto à lezíria, com vista aberta — cavalos verdes agradecem o ambiente calmo.",
      location: "Vila Franca de Xira, Lisboa",
      region: "Ribatejo",
      arena: "40x80 m exterior, areia lavada com drenagem",
      hourlyCents: 3000,
      capacity: 4,
      amenities: "rega,estacionamento-atrelado,paddock,duche",
      openHour: 8,
      closeHour: 20,
      instantBook: false,
      imageSeed: 2,
    },
    {
      hostId: teresa.id,
      slug: "centro-hipico-costa-do-sol-cascais",
      name: "Centro Hípico Costa do Sol",
      kind: "misto",
      disciplines: "dressage,obstaculos,volteio",
      description:
        "Duas pistas a 10 minutos do centro de Cascais: picadeiro coberto 20x40 e pista exterior 30x70. Reserva dá acesso à pista escolhida em exclusivo. Piso renovado em 2026, sistema de rega automática e iluminação LED para treinos noturnos.\n\nBar de apoio aberto das 9h às 19h.",
      location: "Cascais, Lisboa",
      region: "Grande Lisboa",
      arena: "Coberto 20x40 + exterior 30x70, areia com fibra",
      hourlyCents: 4500,
      capacity: 2,
      amenities: "iluminacao,rega,espelhos,bar,balneario,estacionamento-atrelado",
      openHour: 7,
      closeHour: 23,
      instantBook: true,
      imageSeed: 3,
    },
    {
      hostId: teresa.id,
      slug: "picadeiro-serra-de-sintra",
      name: "Picadeiro da Serra de Sintra",
      kind: "coberto",
      disciplines: "equitacao-classica,dressage",
      description:
        "Picadeiro coberto intimista (15x35) numa quinta centenária da serra. Perfeito para trabalho de baixa escola, jovens cavalos ou sessões tranquilas longe de movimento. Piso fofo de areia e aparas.\n\nAcesso por estrada de terra batida — atrelados grandes devem confirmar antes.",
      location: "Sintra, Lisboa",
      region: "Grande Lisboa",
      arena: "15x35 m coberto, areia com aparas",
      hourlyCents: 2000,
      capacity: 1,
      amenities: "boxes,duche",
      openHour: 9,
      closeHour: 19,
      openDays: "1,2,3,4,5,6",
      instantBook: false,
      imageSeed: 4,
    },
    {
      hostId: miguel.id,
      slug: "campo-de-treino-herdade-do-sobreiro",
      name: "Campo de Treino da Herdade do Sobreiro",
      kind: "exterior",
      disciplines: "equitacao-trabalho,atrelagem,passeio",
      description:
        "Campo aberto de 50x90 na planície alentejana, com garrocha, vacas mecânicas e cancelas para treino de equitação de trabalho. Piso natural cuidado. Depois do treino há sempre lugar à sombra do sobreiro e água fresca para os cavalos.\n\nPossibilidade de combinar sessões com gado bravo mediante contacto prévio.",
      location: "Évora",
      region: "Alentejo",
      arena: "50x90 m campo exterior, piso natural",
      hourlyCents: 1800,
      capacity: 6,
      amenities: "estacionamento-atrelado,paddock,duche",
      openHour: 7,
      closeHour: 21,
      instantBook: true,
      imageSeed: 5,
    },
    {
      hostId: miguel.id,
      slug: "picadeiro-real-alter-do-chao",
      name: "Picadeiro Real de Alter",
      kind: "coberto",
      disciplines: "equitacao-classica,dressage,atrelagem",
      description:
        "Picadeiro coberto 20x60 junto à coudelaria histórica de Alter do Chão. Pé direito alto, bancada para 40 pessoas e sistema de som — ideal para clínicas e ensaios com público. Piso premium de areia de sílica.\n\nDisponível para aluguer à hora fora do calendário de eventos.",
      location: "Alter do Chão, Portalegre",
      region: "Alto Alentejo",
      arena: "20x60 m coberto, areia de sílica premium",
      hourlyCents: 5000,
      capacity: 4,
      amenities: "iluminacao,espelhos,som,bar,balneario,boxes,estacionamento-atrelado",
      openHour: 8,
      closeHour: 22,
      instantBook: false,
      imageSeed: 6,
    },
    {
      hostId: teresa.id,
      slug: "arena-atlantica-comporta",
      name: "Arena Atlântica",
      kind: "exterior",
      disciplines: "passeio,dressage,obstaculos",
      description:
        "Pista exterior 30x60 entre os pinhais da Comporta, a 5 minutos da praia. Muito procurada para aquecer antes dos passeios na areia e para treinos ao pôr do sol. Piso de areia natural compactada.\n\nEm agosto reserva com antecedência — é a nossa época alta.",
      location: "Comporta, Setúbal",
      region: "Alentejo Litoral",
      arena: "30x60 m exterior, areia natural",
      hourlyCents: 2800,
      capacity: 3,
      amenities: "rega,paddock,estacionamento-atrelado",
      openHour: 7,
      closeHour: 21,
      instantBook: true,
      imageSeed: 7,
    },
    {
      hostId: joao.id,
      slug: "picadeiro-do-lima-ponte-de-lima",
      name: "Picadeiro do Lima",
      kind: "misto",
      disciplines: "obstaculos,dressage,volteio,horseball",
      description:
        "Instalação familiar nas margens do Lima: picadeiro coberto 20x40 e pista exterior 25x60 com saltos móveis. Piso de areia com fibra em ambos. Balizas de horseball disponíveis a pedido.\n\nCafé da aldeia a 200 m — provavelmente o melhor pós-treino do Minho.",
      location: "Ponte de Lima, Viana do Castelo",
      region: "Minho",
      arena: "Coberto 20x40 + exterior 25x60, areia com fibra",
      hourlyCents: 2200,
      capacity: 4,
      amenities: "iluminacao,boxes,duche,estacionamento-atrelado,bar",
      openHour: 8,
      closeHour: 21,
      instantBook: false,
      imageSeed: 8,
    },
  ];

  const created: Facility[] = [];
  for (const f of facilities) {
    created.push(await prisma.facility.create({ data: f }));
  }

  // Reservas passadas confirmadas (para reviews) + futuras variadas.
  const mkBooking = async (
    facility: Facility,
    riderId: string,
    date: string,
    startHour: number,
    hours: number,
    status: string
  ) => {
    const pricing = computePricing(facility.hourlyCents, hours);
    return prisma.booking.create({
      data: {
        facilityId: facility.id,
        riderId,
        date,
        startHour,
        hours,
        horses: 1,
        status,
        ...pricing,
        paymentRef: `mock_seed_${Math.random().toString(36).slice(2, 8)}`,
      },
    });
  };

  const past1 = await mkBooking(created[0], ana.id, dateFromToday(-9), 10, 1, "confirmed");
  const past2 = await mkBooking(created[2], ana.id, dateFromToday(-6), 18, 2, "confirmed");
  const past3 = await mkBooking(created[4], rui.id, dateFromToday(-4), 8, 2, "confirmed");
  const past4 = await mkBooking(created[0], rui.id, dateFromToday(-3), 9, 1, "confirmed");
  const past5 = await mkBooking(created[6], ana.id, dateFromToday(-2), 19, 1, "confirmed");

  await mkBooking(created[0], ana.id, dateFromToday(2), 10, 1, "confirmed");
  await mkBooking(created[0], rui.id, dateFromToday(2), 15, 2, "confirmed");
  await mkBooking(created[1], ana.id, dateFromToday(3), 9, 2, "pending");
  await mkBooking(created[2], rui.id, dateFromToday(1), 18, 1, "confirmed");
  await mkBooking(created[5], ana.id, dateFromToday(5), 10, 3, "pending");

  const reviews = [
    {
      b: past1,
      rating: 5,
      comment:
        "Piso impecável e ambiente muito calmo. O João recebeu-nos com todas as indicações — voltarei antes da próxima prova.",
    },
    {
      b: past2,
      rating: 5,
      comment:
        "Treinar à noite com a iluminação LED é outra coisa. Reserva imediata sem complicações.",
    },
    {
      b: past3,
      rating: 4,
      comment:
        "O campo é enorme e a garrocha estava disponível como combinado. Só falta sombra junto ao estacionamento dos atrelados.",
    },
    {
      b: past4,
      rating: 5,
      comment: "Espelhos, letras, silêncio. O melhor 20x60 onde já trabalhei o meu cavalo.",
    },
    {
      b: past5,
      rating: 4,
      comment:
        "Pôr do sol fantástico e piso honesto. Em agosto convém mesmo reservar cedo, como avisam.",
    },
  ];
  for (const r of reviews) {
    await prisma.review.create({
      data: {
        bookingId: r.b.id,
        facilityId: r.b.facilityId,
        authorId: r.b.riderId,
        rating: r.rating,
        comment: r.comment,
      },
    });
  }

  console.log("Seed concluído:");
  console.log(`  ${facilities.length} instalações, 5 utilizadores, 10 reservas, 5 avaliações`);
  console.log("  Contas de demonstração (password: password123):");
  console.log("    anfitrião  joao@sela.pt / teresa@sela.pt / miguel@sela.pt");
  console.log("    cavaleiro  ana@sela.pt / rui@sela.pt");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
