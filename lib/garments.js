// Siluetas SVG de respaldo (viewBox 120x190). Se usan cuando no hay foto.
const SHAPES = {
  tee:    "M38 8 L10 28 L20 56 L32 50 L32 180 L88 180 L88 50 L100 56 L110 28 L82 8 Q60 24 38 8Z",
  crew:   "M38 8 L12 24 L6 150 L24 152 L32 66 L32 178 L88 178 L88 66 L96 152 L114 150 L108 24 L82 8 Q60 22 38 8Z",
  shirt:  "M38 8 L12 24 L6 160 L24 162 L32 66 L32 182 L88 182 L88 66 L96 162 L114 160 L108 24 L82 8 Q60 16 38 8Z",
  cardi:  "M38 8 L12 24 L6 156 L24 158 L32 66 L32 184 L88 184 L88 66 L96 158 L114 156 L108 24 L82 8 Q60 22 38 8Z",
  hoodie: "M36 10 L10 26 L4 156 L24 158 L32 66 L32 180 L88 180 L88 66 L96 158 L116 156 L110 26 L84 10 Q60 -2 36 10Z",
  polo:   "M38 8 L10 26 L20 58 L32 52 L32 178 L88 178 L88 52 L100 58 L110 26 L82 8 Q60 20 38 8Z",
  henley: "M38 8 L12 24 L6 152 L24 154 L32 66 L32 178 L88 178 L88 66 L96 154 L114 152 L108 24 L82 8 Q60 20 38 8Z",
};

function darker(hex, k = 0.78) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.round(v * k).toString(16).padStart(2, "0");
  return "#" + f((n >> 16) & 255) + f((n >> 8) & 255) + f(n & 255);
}

// Devuelve el contenido interno del <svg> como string (se inyecta con dangerouslySetInnerHTML).
export function garmentMarkup(p, back, uid) {
  const body = SHAPES[p.type];
  const dark = darker(p.color);
  const line = "rgba(0,0,0,.18)";
  let extras = "";

  if (p.stripes)
    for (let y = 34; y < 178; y += 14)
      extras += `<rect x="0" y="${y}" width="120" height="6" fill="${p.stripes}"/>`;

  if (!back) {
    if (p.type === "polo")   extras += `<path d="M52 12 L60 34 L68 12" fill="none" stroke="${line}" stroke-width="2"/><circle cx="60" cy="42" r="1.6" fill="${dark}"/><circle cx="60" cy="52" r="1.6" fill="${dark}"/>`;
    if (p.type === "henley") extras += `<line x1="60" y1="16" x2="60" y2="64" stroke="${line}" stroke-width="2"/>` + [26, 40, 54].map((y) => `<circle cx="60" cy="${y}" r="1.8" fill="${dark}"/>`).join("");
    if (p.type === "cardi")  extras += `<line x1="60" y1="18" x2="60" y2="184" stroke="${line}" stroke-width="2"/>` + [40, 76, 112, 148].map((y) => `<circle cx="60" cy="${y}" r="2" fill="${dark}"/>`).join("");
    if (p.type === "shirt")  extras += `<path d="M44 8 L60 30 L76 8" fill="#fff" fill-opacity=".35" stroke="${line}" stroke-width="1.5"/><line x1="60" y1="30" x2="60" y2="182" stroke="${line}" stroke-width="1.5"/>`;
    if (p.type === "hoodie") extras += `<path d="M44 12 Q60 38 76 12" fill="none" stroke="${line}" stroke-width="2"/><rect x="38" y="120" width="44" height="28" rx="4" fill="none" stroke="${line}" stroke-width="2"/>`;
    if (p.type === "crew" || p.type === "tee") extras += `<path d="M44 9 Q60 27 76 9" fill="none" stroke="${line}" stroke-width="3"/>`;
  } else {
    extras += p.type === "hoodie"
      ? `<path d="M40 10 Q60 -4 80 10 Q60 30 40 10Z" fill="${dark}" opacity=".5"/>`
      : `<path d="M44 9 Q60 14 76 9" fill="none" stroke="${line}" stroke-width="3"/>`;
  }

  if (p.print)
    extras += `<text x="60" y="${back ? 70 : 76}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${back ? 15 : 17}" fill="#e9e9e9" letter-spacing=".5">${p.print}</text>`;

  const cuffs = p.type === "tee" || p.type === "polo" ? "" :
    `<rect x="6" y="148" width="18" height="6" fill="${dark}" opacity=".35"/><rect x="96" y="148" width="18" height="6" fill="${dark}" opacity=".35"/>`;

  // El texto del dorso va espejado dentro del grupo para que se lea bien tras el giro 3D.
  return `
    <defs>
      <clipPath id="c${uid}${back ? "b" : "f"}"><path d="${body}"/></clipPath>
      <linearGradient id="g${uid}${back ? "b" : "f"}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
    </defs>
    <g transform="${p.wide ? "translate(-6 0) scale(1.1 1)" : ""}">
      <path d="${body}" fill="${p.color}"/>
      <g clip-path="url(#c${uid}${back ? "b" : "f"})">${extras}${cuffs}</g>
      <path d="${body}" fill="url(#g${uid}${back ? "b" : "f"})"/>
      <path d="${body}" fill="none" stroke="${line}" stroke-width="1"/>
    </g>`;
}

export const HANGER_MARKUP = `
  <path d="M60 2 C60 2 70 2 70 10 C70 16 62 17 60 22" fill="none" stroke="#7d848a" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M60 22 L12 40 Q8 42 12 43 L108 43 Q112 42 108 40 Z" fill="#c9a77a" stroke="#a88659" stroke-width="1"/>`;
