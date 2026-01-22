import type { Metadata } from "next";
import "./globals.css";
import Layout from "@/components/Layout";
import { StickyCallButton } from "@/components/StickyCallButton";
import { StructuredData } from "@/components/StructuredData";

export const metadata: Metadata = {
  metadataBase: new URL('https://nextjs-app-drab-nine.vercel.app'),
  title: {
    default: "RiccioRosso - Assistenza Domiciliare Qualificata Perugia | Cooperativa Sociale",
    template: "%s | RiccioRosso Cooperativa Sociale"
  },
  description: "RiccioRosso Soc. Coop. Soc. offre assistenza domiciliare qualificata a Perugia e provincia. Operatori sanitari professionali, fisioterapia, supporto ospedaliero. Chiama 0758507617.",
  keywords: ["assistenza domiciliare Perugia", "assistenza anziani Corciano", "badante qualificata", "fisioterapia domiciliare", "OSS Perugia", "infermieri a domicilio", "cooperativa sociale Perugia", "assistenza ospedaliera"],
  authors: [{ name: "RiccioRosso Soc. Coop. Soc." }],
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://nextjs-app-drab-nine.vercel.app",
    siteName: "RiccioRosso Cooperativa Sociale",
    title: "RiccioRosso - Assistenza Domiciliare Qualificata Perugia",
    description: "Assistenza domiciliare professionale, fisioterapia, supporto ospedaliero a Perugia e comuni limitrofi. Operatori qualificati e affidabili.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RiccioRosso - Assistenza Domiciliare Perugia",
    description: "Assistenza domiciliare qualificata a Perugia. Professionalità e umanità al servizio delle famiglie.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <head>
        <StructuredData />
      </head>
      <body className="bg-brand-cream text-brand-gray antialiased selection:bg-brand-red selection:text-white">
        <Layout>{children}</Layout>
        <StickyCallButton />
      </body>
    </html>
  );
}
