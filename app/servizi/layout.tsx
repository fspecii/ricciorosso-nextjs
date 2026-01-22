import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Servizi di Assistenza Domiciliare e Sanitaria",
  description: "Servizi professionali di assistenza domiciliare, fisioterapia riabilitativa, supporto ospedaliero e assistenza in struttura a Perugia. Operatori qualificati OSS, infermieri e fisioterapisti.",
  keywords: ["assistenza domiciliare", "fisioterapia Perugia", "OSS qualificati", "supporto ospedaliero", "riabilitazione domiciliare", "infermieri a domicilio"],
  openGraph: {
    title: "Servizi di Assistenza Professionale | RiccioRosso",
    description: "Assistenza domiciliare qualificata, fisioterapia, supporto ospedaliero e servizi in struttura. Operatori professionali a Perugia e provincia.",
    url: "https://nextjs-app-drab-nine.vercel.app/servizi",
  },
};

export default function ServiziLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
