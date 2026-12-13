import fs from "node:fs";
import path from "node:path";
import Rail from "../components/Rail";
import Lookbook from "../components/Lookbook";
import { PRODUCTS, LOOKS } from "../lib/products";

const pub = (...p) => path.join(process.cwd(), "public", ...p);

export default function Page() {
  // Qué fotos existen realmente en /public (se evalúa al compilar, sin 404 en el navegador).
  const products = PRODUCTS.map((p) => {
    const ext = ["webp", "png", "jpg"].find((e) => fs.existsSync(pub("prendas", `${p.id}.${e}`)));
    return { ...p, photo: ext ? `/prendas/${p.id}.${ext}` : null };
  });
  const looks = LOOKS.map((l) => ({ ...l, exists: fs.existsSync(pub(l.src)) }));

  return (
    <main>
      <Rail products={products} />
      <Lookbook looks={looks} />
    </main>
  );
}
