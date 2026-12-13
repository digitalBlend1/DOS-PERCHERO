"use client";

import * as React from "react";
import { PerspectiveRailHero } from "@/components/ui/product-rail-gallery-variant-1";
import type { PerspectiveRailItem } from "@/components/ui/product-rail-gallery-variant-1";

const ITEMS: PerspectiveRailItem[] = [
  {
    id: "cardigan-olive",
    name: "Cárdigan de punto",
    note: "Oliva",
    price: "Bs 670",
    description: "Cárdigan grueso de lana color oliva, con botones de madera y puños acanalados.",
    details: ["Lana de cordero","Botones de madera","Cuello en V"],
    image: "https://cdn.21st.dev/assets/mirror/58/581b13c5ca241c653dc94d2c8048c92a60f022cfbaaf153261076d3a6655827e.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/d9/d9178d906d37268565cf10af3431aee543aacfc73610f7fa7b0fa4758c498cb3.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/de/dee1c529600e0460413f1a9b07a29bedb7ea7dc96181fce5d9d6501231e6e45d.webp",
  },
  {
    id: "aran-snow",
    name: "Tejido Aran trenzado",
    note: "Crudo",
    price: "Bs 1030",
    description: "Lana gruesa sin teñir, con trenzas en el cuerpo y en las dos mangas.",
    details: ["Lana sin teñir","Punto trenzado","Corte holgado"],
    image: "https://cdn.21st.dev/assets/mirror/9f/9f737380aa085441dd10653b091a055d4259f213c49c71cb015ee046d75def85.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/4d/4d72b24df8219cc4d74c1be58e7507b590134d00930673c50b3e6b79d6c19713.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/e1/e1eba1bc301ce321c32e490ef6d12cd59835790b482c18395ffe662993d1fff4.webp",
  },
  {
    id: "henley-brick",
    name: "Henley flameado",
    note: "Ladrillo",
    price: "Bs 390",
    description: "Henley color ladrillo desteñido con tapeta de tres botones, con aspecto usado desde el primer día.",
    details: ["Algodón flameado","Tres botones","Manga larga"],
    image: "https://cdn.21st.dev/assets/mirror/84/84aa4b0e21ed11fcbc083647a607b94ee3a6c21cb66c114cfb1dad0792c15499.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/01/01c299df56a29afca8dad4a64858bd506667338bfbd0435118e6c3698c7881b3.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/9c/9ca38eeb156aae7d199d3c1ffb7947e395f77d1f094eea006c1b5fbb22352b4e.webp",
  },
  {
    id: "breton",
    name: "Marinera de manga larga",
    note: "Tinta y hueso",
    price: "Bs 405",
    description: "Clásica rayada marinera en tinta y hueso, con cuello barco.",
    details: ["220 g/m²","Cuello barco","Manga larga"],
    image: "https://cdn.21st.dev/assets/mirror/09/096002a95aba7de9c197de4cb5c78cbbe17c1677b19c547cc20c6dbef47a899c.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/74/74408a7dbb4f4fc6761ebb8d6ed93187248cddf75e1c2e70d38d04dfdd328776.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/ed/eda3afca537071a80d7d82b3f0d1055b56f1f3263c20772224bae6660bf4072c.webp",
  },
  {
    id: "hoodie-heather",
    name: "Polerón Maestiq",
    note: "Gris jaspeado",
    price: "Bs 610",
    description: "Polerón de felpa gris jaspeado con el logotipo de Maestiq en el pecho.",
    details: ["Felpa de 400 g/m²","Bolsillo canguro","Estampado en el pecho"],
    image: "https://cdn.21st.dev/assets/mirror/51/51750ba098dd622df46695bca781b3f0ec336a36b93b070e638cc04455def6d6.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/e7/e75c4ac8fb7f14caae756338a31f81f1437bb312b78e0d7d906e9f956e7968fa.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/a2/a2eb2463d52146c341ede6bb9f6067e917a23eb29b7b1d1d4c40ac084a01c7ce.webp",
  },
  {
    id: "polo-forest",
    name: "Polo piqué",
    note: "Verde bosque",
    price: "Bs 430",
    description: "Polo piqué verde bosque con bordado CCgather en color hueso en el pecho.",
    details: ["Punto piqué","Tapeta de dos botones","Bordado"],
    image: "https://cdn.21st.dev/assets/mirror/19/19fe43cb681195ae227e3164088d86a07a1b6e33cc54c6e35637374736a16894.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/e0/e095182b1a7f04e600c5662aa871b4c055c294b152586817d84e312c22f744cf.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/00/005a8e10be234bc40917f3153208b8196ba1610c53c987e39942da1f4a7cd808.webp",
  },
  {
    id: "tartan-flannel",
    name: "Camisa de franela escocesa",
    note: "Verde inglés",
    price: "Bs 585",
    description: "Franela de algodón cepillado con cuadros escoceses rojos y verde pino, y una fina cuadrícula dorada.",
    details: ["Franela cepillada","Bolsillo en el pecho","Botones de cuerno"],
    image: "https://cdn.21st.dev/assets/mirror/76/7647e0578012c1fedcf751c4856f8480f8630be06cb0ad53bc3115e3b9c38c11.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/31/31189326c8034c26aa67e94c97eadab3819e01b4934c7c824e0270e5e67205ed.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/af/af7e593e16261b16f7f58c04556631939da3b3d336e807d0c2675efdb614c007.webp",
  },
  {
    id: "cc-graphic",
    name: "Polera gráfica CCgather",
    note: "Negro",
    price: "Bs 360",
    description: "Polera negra con el logotipo CCgather estampado al frente y en la espalda.",
    details: ["240 g/m²","Corte regular","Serigrafía"],
    image: "https://cdn.21st.dev/assets/mirror/d7/d769f183472d0fd98a7aff2a643593748cd36ef9da1497d9bf6f0d87d1025a9b.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/fe/fec6f7e96b198cc5b9aad333ca2c4c10968a746d87f6dc11d9c118607b509058.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/b3/b3b6984ea94b8b8cd19fb15387e89dca457ac0f947115c2a54a33217e4fb4571.webp",
  },
  {
    id: "bone-tee",
    name: "Polera gruesa",
    note: "Hueso",
    price: "Bs 335",
    description: "Algodón orgánico de 240 g/m² con bordado DHxWHY tono sobre tono en el pecho.",
    details: ["240 g/m²","Corte regular","Bordado tono sobre tono"],
    image: "https://cdn.21st.dev/assets/mirror/14/1485bf44725b18fcdba71bfae54d67d648ab3bff4b24215a042c0cc4c895a2e6.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/69/69937e656430ae33d950303e0d53051273e5b02189750ef1e7429ec4bbf95e20.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/83/838468c32f16b4acba62e4601276737411156052444712ff2534fefe994a7bed.webp",
  },
  {
    id: "fair-isle",
    name: "Suéter Fair Isle",
    note: "Arándano",
    price: "Bs 890",
    description: "Suéter de lana de cordero con canesú nórdico de copos de nieve tejidos en marfil y verde pino.",
    details: ["Lana de cordero","Canesú nórdico","Puños acanalados"],
    image: "https://cdn.21st.dev/assets/mirror/3f/3f547467cb730cb50f49e3e58dc331113dd57db9dff118224e57358beb277c14.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/19/194fbbf941ec164bb62bd5f8722a879263a572224729b5068ed72f4fb3c4f7c2.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/5e/5eab31a5d96ec7c4061c290e8c74759c2901ebee301e00f6de1e2ad46bc971c7.webp",
  },
];

// El demo original incrustaba la tipografía serif "Rail Serif" en base64 (woff2). Aquí se omite;
// la pila de abajo recurre a Bodoni Moda / Playfair Display / Georgia.
const DEMO_STYLE = `
.hgr-demo{--hgr-serif:"Rail Serif","Bodoni Moda","Playfair Display",Georgia,"Times New Roman",serif}
`;

export default function PerspectiveRailDemo({ autoplay = true }: { autoplay?: boolean }) {
  const [value, setValue] = React.useState(ITEMS[0]?.id ?? "");
  const [touring, setTouring] = React.useState(autoplay);

  React.useEffect(() => {
    setTouring(autoplay);
  }, [autoplay]);

  React.useEffect(() => {
    if (!touring) return;
    let timer = 0;
    const next = () => {
      setValue((current) => {
        const at = ITEMS.findIndex((item) => item.id === current);
        const following = ITEMS[(at + 1) % ITEMS.length];
        return following ? following.id : current;
      });
      timer = window.setTimeout(next, 3200);
    };
    timer = window.setTimeout(next, 4000);
    return () => window.clearTimeout(timer);
  }, [touring]);

  const stopTour = () => setTouring(false);

  return (
    <div className="hgr-demo w-full min-h-svh" onPointerDownCapture={stopTour} onKeyDownCapture={stopTour}>
      <style>{DEMO_STYLE}</style>
      <PerspectiveRailHero
        items={ITEMS}
        value={value}
        onValueChange={setValue}
        title="Esta temporada, en un solo perchero."
        description="Diez prendas colgadas en orden. Arrastra el perchero para acercarlas o elige la que quieras."
      />
    </div>
  );
}
