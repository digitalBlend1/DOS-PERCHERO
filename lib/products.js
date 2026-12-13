// Precios en bolivianos (Bs). Catálogo: edita nombres, precios, colores y descripciones aquí.
// Si existe /public/prendas/<id>.webp (o .png) se muestra la foto; si no, la silueta SVG.
export const PRODUCTS = [
  { id: "01", name: "Polera pesada · Hueso",      price: 335, type: "tee",    color: "#e8dfcf", desc: "Algodón pesado de corte recto, color hueso." },
  { id: "02", name: "Polera estampada · Logo",    price: 360, type: "tee",    color: "#111111", print: "LOGO", desc: "Polera negra con el logotipo impreso al frente y en la espalda." },
  { id: "03", name: "Camisa Oxford · Celeste",    price: 515, type: "shirt",  color: "#a9cdf2", desc: "Camisa Oxford de manga larga en celeste lavado." },
  { id: "04", name: "Cárdigan tejido · Oliva",    price: 670, type: "cardi",  color: "#7c7a43", desc: "Cárdigan de punto grueso con botones, verde oliva." },
  { id: "05", name: "Canguro · Gris",             price: 615, type: "hoodie", color: "#a5a8ab", desc: "Canguro con capucha y bolsillo frontal, gris jaspeado." },
  { id: "06", name: "Buzo cuello redondo · Lila", price: 545, type: "crew",   color: "#b69be0", desc: "Buzo de cuello redondo, interior afelpado, lila." },
  { id: "07", name: "Polo piqué · Verde bosque",  price: 430, type: "polo",   color: "#1f5a2d", desc: "Polo piqué verde bosque con bordado color hueso en el pecho." },
  { id: "08", name: "Henley · Ladrillo",          price: 390, type: "henley", color: "#c4553a", desc: "Henley de manga larga con tapeta de botones, ladrillo." },
  { id: "09", name: "Manga larga marinera",       price: 405, type: "crew",   color: "#f2f2f2", stripes: "#1b1b1b", desc: "Camiseta de manga larga a rayas estilo marinero." },
  { id: "10", name: "Polera oversize · Mostaza",  price: 360, type: "tee",    color: "#e8a521", wide: true, desc: "Polera oversize de caída amplia, color mostaza." },
];

// Lookbook: pon las fotos en /public/lookbook/look-1.jpg ... look-4.jpg
export const LOOKS = [
  { src: "/lookbook/look-1.jpg", alt: "Persona con polera blanca", ratio: "2/3" },
  { src: "/lookbook/look-2.jpg", alt: "Camisa colgada en una percha", ratio: "2/3" },
  { src: "/lookbook/look-3.jpg", alt: "Persona con canguro", ratio: "2/3" },
  { src: "/lookbook/look-4.jpg", alt: "Chaqueta de cuero", ratio: "3/4" },
];
