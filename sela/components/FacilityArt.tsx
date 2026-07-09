// Ilustração determinística de cada instalação (sem imagens externas):
// céu em gradiente, vedação de picadeiro e silhueta de cavalo, com a
// paleta escolhida a partir do imageSeed. `wide` produz a variante
// panorâmica usada no banner da página de detalhe.

const PALETTES = [
  { sky1: "#f6d5a8", sky2: "#e9a178", ground: "#b7754b", horse: "#5d362b" },
  { sky1: "#cfe0e8", sky2: "#8fb3c7", ground: "#849a53", horse: "#384228" },
  { sky1: "#f3e0c8", sky2: "#d6a77a", ground: "#a0b271", horse: "#4a3227" },
  { sky1: "#e8d8ef", sky2: "#b795c9", ground: "#8c6f4e", horse: "#3d2b36" },
  { sky1: "#fbe3c4", sky2: "#f0a868", ground: "#9a7b4f", horse: "#59372a" },
  { sky1: "#d8e6d3", sky2: "#9dbb98", ground: "#b08f5e", horse: "#33402f" },
];

// Silhueta de cavalo de perfil (corpo+pernas e cauda em traçados separados).
const HORSE_BODY =
  "M0 16 L2 13 Q3 11 8 10 L13 9 L15 4 L18 9 Q28 12 33 21 Q46 17 56 19 Q65 20 67 25 L69 42 L71 58 L67 58 L63 44 L60 43 L61 58 L57 58 L55 42 Q48 45 43 43 L44 58 L40 58 L38 43 L35 42 L35 58 L31 58 L30 39 Q26 36 24 29 Q18 22 12 18 L4 20 Q0 20 0 16 Z";
const HORSE_TAIL = "M67 25 Q75 27 74 45 L71 44 Q72 31 65 29 Z";

export default function FacilityArt({
  seed,
  className = "",
  wide = false,
}: {
  seed: number;
  className?: string;
  wide?: boolean;
}) {
  const p = PALETTES[Math.abs(seed) % PALETTES.length];
  const W = wide ? 260 : 160;
  const sunX = ((20 + ((seed * 37) % 60)) * W) / 160;
  const gid = `sky-${wide ? "w" : "n"}-${Math.abs(seed) % PALETTES.length}`;
  const posts = [];
  for (let x = 8; x < W - 6; x += 32) posts.push(x);

  return (
    <svg
      viewBox={`0 0 ${W} 90`}
      className={className}
      role="img"
      aria-label="Ilustração da instalação equestre"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.sky1} />
          <stop offset="100%" stopColor={p.sky2} />
        </linearGradient>
      </defs>
      <rect width={W} height="90" fill={`url(#${gid})`} />
      <circle cx={sunX} cy="22" r="9" fill="#fff7e6" opacity="0.85" />
      <rect y="62" width={W} height="28" fill={p.ground} />
      <rect y="62" width={W} height="3" fill="#00000022" />
      {/* vedação do picadeiro */}
      {posts.map((x) => (
        <rect key={x} x={x} y="52" width="3" height="16" rx="1" fill="#ffffffbb" />
      ))}
      <rect x="6" y="54" width={W - 12} height="2.5" rx="1" fill="#ffffffbb" />
      <rect x="6" y="60" width={W - 12} height="2.5" rx="1" fill="#ffffff99" />
      {/* cavalo */}
      <g transform={`translate(${(W - 72) / 2} 8) scale(0.9)`}>
        <path d={HORSE_BODY} fill={p.horse} />
        <path d={HORSE_TAIL} fill={p.horse} />
      </g>
    </svg>
  );
}
