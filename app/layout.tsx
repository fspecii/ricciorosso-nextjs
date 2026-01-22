import type { Metadata } from "next";
import "./globals.css";
import Layout from "@/components/Layout";
import { StickyCallButton } from "@/components/StickyCallButton";

export const metadata: Metadata = {
  title: "RiccioRosso Soc. Coop. Soc. - Assistenza Domiciliare",
  description: "Il vostro partner di fiducia per servizi di assistenza qualificati a domicilio e in struttura a Perugia e comuni limitrofi. Professionalità, compassione e supporto personalizzato.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className="bg-brand-cream text-brand-gray antialiased selection:bg-brand-red selection:text-white">
        <Layout>{children}</Layout>
        <StickyCallButton />
      </body>
    </html>
  );
}
