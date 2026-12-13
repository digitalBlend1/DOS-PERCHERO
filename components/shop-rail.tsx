"use client";

import ClothingRailHero from "@/components/ui/product-rail-gallery";
import { PRODUCTS } from "@/lib/products";
import { whatsappLink } from "@/lib/config";

// Mismo formato del demo: solo cambian el idioma (español) y la moneda (Bs).
export default function ShopRail({ autoplay = true }: { autoplay?: boolean }) {
  return (
    <div data-rail-demo className="flex min-h-svh w-full items-center justify-center bg-background text-foreground">
      <ClothingRailHero
        items={PRODUCTS}
        hanger="none"
        eyebrow="Nueva temporada · Diez prendas en el perchero"
        heading="Un perchero que puedes tocar, en la misma página."
        caption="Pasa el cursor por el perchero, desliza una percha o levanta una prenda para ver la espalda."
        labels={{ front: "Frente", back: "Espalda", close: "Cerrar", show: "Ver" }}
        autoplay={autoplay}
        action={
          <a
            href={whatsappLink("Hola, quiero hacer un pedido.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-sm outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
          >
            Pedir por WhatsApp
          </a>
        }
        detailAction={(item) => (
          <a
            href={whatsappLink(`Hola, me interesa: ${item.name} (${item.tag}). ¿Está disponible?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-sm outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
          >
            Pedir esta prenda por WhatsApp
          </a>
        )}
      />
    </div>
  );
}
