import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "Perchero interactivo",
  description: "Un perchero que puedes tocar, en la misma página. Ropa con precios en bolivianos y pedidos por WhatsApp.",
  openGraph: { locale: "es_BO", title: "Perchero interactivo" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-BO" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}
