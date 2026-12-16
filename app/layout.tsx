import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Proposta Comercial · Privé Lounge · ATIVOS Tecnologia";
const description = "Proposta da ATIVOS Tecnologia para o Privé Lounge, com soluções de posicionamento digital, marketing e automação de vendas.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  icons: { icon: "/media/prive-lounge.webp" },
  openGraph: { title, description, locale: "pt_BR", type: "website" },
  other: { "page-type": "service", "site-kind": "other" },
};

export const viewport: Viewport = { themeColor: "#0a0a0a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" data-type="service">
      <body>{children}</body>
    </html>
  );
}
