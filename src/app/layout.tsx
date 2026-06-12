import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/src/lib/utils";
import { hankenGrotesk, sourceSans3 } from "@/src/assets/font";


export const metadata: Metadata = {
  title: { default: "Posgrado", template: "%s | Posgrado" },
  description: "Portal de Posgrado - Programas de maestría, doctorado y especialidades.",
  openGraph: {
    title: "Posgrado",
    description: "Portal de Posgrado - Programas de maestría, doctorado y especialidades.",
    siteName: "Posgrado",
    locale: "es_PE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={cn("h-full antialiased", "font-sans", hankenGrotesk.variable, sourceSans3.variable)}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
