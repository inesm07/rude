// Conteúdo do site — substituir pelos dados reais e fotografia profissional
// definitiva antes do lançamento. As imagens usam Lorem Picsum como
// placeholders neutros (sem custos de licenciamento) e devem ser
// trocadas por fotografia de autor do espaço e dos pratos.

export const siteConfig = {
  name: "Rude",
  locality: "Viseu",
  country: "Portugal",
  tagline: "Cozinha espanhola. Sem rodeios.",
  description:
    "Rude é um restaurante espanhol contemporâneo em Viseu, com cozinha de brasa, produto ibérico e uma sala íntima inspirada nos bares de Madrid e Barcelona.",
  phone: "+351 232 419 822",
  phoneDisplay: "232 419 822",
  email: "reservas@rude.pt",
  instagram: "@rude.viseu",
  instagramUrl: "https://instagram.com/rude.viseu",
  address: {
    line1: "Rua Direita 24",
    line2: "3500-141 Viseu, Portugal",
  },
  hours: [
    { days: "Terça – Sábado", time: "12h30 – 15h00 · 19h30 – 23h00" },
    { days: "Domingo", time: "12h30 – 15h30" },
    { days: "Segunda-feira", time: "Fechado" },
  ],
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Rua+Direita,+3500-141+Viseu,+Portugal&output=embed",
  mapsLinkUrl: "https://maps.google.com/?q=Rua+Direita,3500-141+Viseu,Portugal",
};

export type Specialty = {
  id: string;
  name: string;
  description: string;
  image: string;
  alt: string;
};

export const specialties: Specialty[] = [
  {
    id: "pulpo",
    name: "Pulpo a la Brasa",
    description:
      "Polvo grelhado em brasa de carvalho, puré de batata fumado e pimentão da Vera.",
    image: "https://picsum.photos/seed/rude-pulpo/1400/1700",
    alt: "Polvo grelhado em brasa servido sobre puré de batata fumado",
  },
  {
    id: "jamon",
    name: "Jamón Ibérico de Bellota",
    description:
      "Corte ao momento, pão de fermentação lenta tostado e tomate em rama.",
    image: "https://picsum.photos/seed/rude-jamon/1400/1100",
    alt: "Fatias de presunto ibérico de bellota cortadas à mão",
  },
  {
    id: "arroz",
    name: 'Arroz de Marisco "Rude"',
    description:
      "Arroz cremoso de marisco, açafrão e alioli de limão queimado.",
    image: "https://picsum.photos/seed/rude-arroz/1400/1100",
    alt: "Arroz de marisco servido em travessa de barro",
  },
  {
    id: "santiago",
    name: "Tarta de Santiago",
    description:
      "Tarte de amêndoa, gelado de leite e mel da Serra da Estrela.",
    image: "https://picsum.photos/seed/rude-santiago/1400/1700",
    alt: "Fatia de tarte de Santiago com gelado de leite",
  },
];

export type MenuItem = {
  name: string;
  description: string;
  price: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "petiscos",
    title: "Para Partilhar",
    items: [
      {
        name: "Pan con Tomate",
        description: "Pão de fermentação lenta, tomate maduro, azeite virgem extra",
        price: "6€",
      },
      {
        name: "Croquetas de Jamón",
        description: "Croquetes de presunto ibérico, maionese de alho assado",
        price: "9€",
      },
      {
        name: "Pimientos de Padrón",
        description: "Pimentos fritos, flor de sal",
        price: "7€",
      },
    ],
  },
  {
    id: "mar",
    title: "Mar",
    items: [
      {
        name: "Pulpo a la Brasa",
        description: "Polvo grelhado, puré fumado, pimentão da Vera",
        price: "24€",
      },
      {
        name: "Gambas al Ajillo",
        description: "Camarão salteado, alho, malagueta, vinho fino",
        price: "16€",
      },
      {
        name: "Bacalao Confitado",
        description: "Bacalhau confitado em azeite, pil pil de alho",
        price: "22€",
      },
    ],
  },
  {
    id: "terra",
    title: "Terra",
    items: [
      {
        name: "Solomillo de Ibérico",
        description: "Lombo ibérico grelhado, puré de castanha, jus de Pedro Ximénez",
        price: "23€",
      },
      {
        name: "Carrillera de Cerdo",
        description: "Bochecha de porco estufada em vinho tinto, batata violeta",
        price: "19€",
      },
      {
        name: "Costela Curada 48h",
        description: "Costela de vaca curada, chimichurri de ervas da horta",
        price: "26€",
      },
    ],
  },
  {
    id: "arroz-paella",
    title: "Arroz & Paella",
    note: "Mínimo 2 pessoas",
    items: [
      {
        name: "Paella Valenciana",
        description: "Frango, coelho, feijão verde, açafrão",
        price: "19€ / pessoa",
      },
      {
        name: "Arroz Negro",
        description: "Tinta de choco, lulas, alioli",
        price: "21€ / pessoa",
      },
      {
        name: 'Arroz de Marisco "Rude"',
        description: "Marisco fresco, açafrão, limão queimado",
        price: "24€ / pessoa",
      },
    ],
  },
  {
    id: "doces",
    title: "Doces",
    items: [
      {
        name: "Tarta de Santiago",
        description: "Tarte de amêndoa, gelado de baunilha",
        price: "8€",
      },
      {
        name: "Crema Catalana",
        description: "Creme queimado, canela, casca de limão",
        price: "7€",
      },
      {
        name: "Torrija Caramelizada",
        description: "Pão doce caramelizado, gelado de canela",
        price: "8€",
      },
    ],
  },
];

export type GalleryImage = {
  src: string;
  alt: string;
};

export const galleryImages: GalleryImage[] = [
  { src: "https://picsum.photos/seed/rude-sala/1200/1500", alt: "Sala do restaurante Rude, ambiente íntimo" },
  { src: "https://picsum.photos/seed/rude-balcao/1400/1000", alt: "Balcão e zona de brasa" },
  { src: "https://picsum.photos/seed/rude-vinho/1100/1500", alt: "Vinho a ser servido à mesa" },
  { src: "https://picsum.photos/seed/rude-petiscos/1400/1000", alt: "Tábua de petiscos para partilhar" },
  { src: "https://picsum.photos/seed/rude-chef/1100/1500", alt: "Detalhe da emplatagem na cozinha" },
  { src: "https://picsum.photos/seed/rude-mesa/1400/1000", alt: "Mesa posta para o jantar" },
  { src: "https://picsum.photos/seed/rude-bar/1100/1500", alt: "Bar do restaurante Rude" },
  { src: "https://picsum.photos/seed/rude-detalhe/1400/1000", alt: "Detalhe de loiça e talheres" },
];
