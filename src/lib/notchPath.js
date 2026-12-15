// Silhueta dos cartões numerados: rectângulo arredondado com uma mordida circular no canto inferior direito.
// O círculo numerado assenta nessa mordida, concêntrico e com uma folga fixa (sem sobreposição).
// Todas as medidas estão no sistema de coordenadas do viewBox (0 0 W H).

const W = 300;
const H = 400;
const CORNER = 30; // raio dos cantos do cartão
const BADGE_R = 40; // raio do círculo
const GAP = 10; // folga entre o círculo e o cartão
const MARGIN = 6; // distância do círculo às arestas do cartão
const FILLET = 14; // raio dos cantos onde a mordida encontra as arestas

const round = (n) => Math.round(n * 100) / 100;

function build() {
  const cx = W - BADGE_R - MARGIN;
  const cy = H - BADGE_R - MARGIN;
  const rc = BADGE_R + GAP; // raio da mordida
  const d = rc + FILLET;

  // Canto de cima (aresta direita): centro do concordante em (W - f, y1)
  const y1 = cy - Math.sqrt(d ** 2 - (W - FILLET - cx) ** 2);
  const f1 = { x: W - FILLET, y: y1 };
  const p1 = { x: cx + (rc * (f1.x - cx)) / d, y: cy + (rc * (f1.y - cy)) / d };

  // Canto de baixo (aresta inferior): centro do concordante em (x2, H - f)
  const x2 = cx - Math.sqrt(d ** 2 - (H - FILLET - cy) ** 2);
  const f2 = { x: x2, y: H - FILLET };
  const p2 = { x: cx + (rc * (f2.x - cx)) / d, y: cy + (rc * (f2.y - cy)) / d };

  const a1 = Math.atan2(p1.y - cy, p1.x - cx);
  const a2 = Math.atan2(p2.y - cy, p2.x - cx);
  const span = (((a1 - a2) * 180) / Math.PI + 360) % 360; // percurso anti-horário de p1 a p2
  const large = span > 180 ? 1 : 0;

  const r = CORNER;
  const path = [
    `M ${r} 0`,
    `H ${W - r}`,
    `Q ${W} 0 ${W} ${r}`,
    `V ${round(y1)}`,
    `A ${FILLET} ${FILLET} 0 0 1 ${round(p1.x)} ${round(p1.y)}`,
    `A ${rc} ${rc} 0 ${large} 0 ${round(p2.x)} ${round(p2.y)}`,
    `A ${FILLET} ${FILLET} 0 0 1 ${round(x2)} ${H}`,
    `H ${r}`,
    `Q 0 ${H} 0 ${H - r}`,
    `V ${r}`,
    `Q 0 0 ${r} 0`,
    "Z",
  ].join(" ");

  return {
    path,
    viewBox: `0 0 ${W} ${H}`,
    aspect: `${W} / ${H}`,
    badge: {
      left: `${round(((cx - BADGE_R) / W) * 100)}%`,
      top: `${round(((cy - BADGE_R) / H) * 100)}%`,
      width: `${round(((BADGE_R * 2) / W) * 100)}%`,
    },
    textMaxHeight: `${round((y1 / H) * 100)}%`,
  };
}

export const NOTCH = build();
