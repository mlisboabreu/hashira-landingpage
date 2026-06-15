import type { Metadata } from "next";
import { Inter, Noto_Serif_JP } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-noto-serif-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HASHIRA — O pilar que sustenta o seu negócio",
  description:
    "Sistema de gestão para chaveiros, eletricistas, encanadores e prestadores de serviço. Organize clientes, orçamentos e serviços em um só lugar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${notoSerifJP.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
