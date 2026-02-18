import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://findex.app"),
  title: "Findex — Monitoriza subvenciones del País Vasco para tus clientes",
  description:
    "Plataforma para asesorías que centraliza y monitoriza todas las subvenciones activas del País Vasco. Ahorra tiempo y no pierdas ninguna convocatoria.",
  keywords: [
    "subvenciones País Vasco",
    "ayudas Euskadi",
    "asesoría subvenciones",
    "monitorización subvenciones",
    "convocatorias País Vasco",
    "Gobierno Vasco ayudas",
    "gestión subvenciones",
    "Findex",
  ],
  authors: [{ name: "Findex" }],
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://findex.app",
    siteName: "Findex",
    title: "Findex — Monitoriza subvenciones del País Vasco para tus clientes",
    description:
      "Plataforma para asesorías que centraliza y monitoriza todas las subvenciones activas del País Vasco.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Findex - Monitorización de subvenciones",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Findex — Monitoriza subvenciones del País Vasco",
    description:
      "Plataforma para asesorías que centraliza y monitoriza todas las subvenciones activas del País Vasco.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
