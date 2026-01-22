import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chi Siamo - La Nostra Storia e Missione",
  description: "RiccioRosso Soc. Coop. Soc. a Corciano (PG): assistenza qualificata e seria per anziani e famiglie. Via Antonio Gramsci 121, 06073 Corciano. Tel. 0758507617.",
  keywords: ["cooperativa sociale Perugia", "RiccioRosso Corciano", "assistenza anziani Perugia", "chi siamo", "cooperativa assistenza", "storia RiccioRosso"],
  openGraph: {
    title: "Chi Siamo | RiccioRosso Cooperativa Sociale",
    description: "Scopri la storia di RiccioRosso: professionalità, sicurezza e umanità al servizio degli anziani e delle loro famiglie a Perugia.",
    url: "https://nextjs-app-drab-nine.vercel.app/chi-siamo",
  },
};

export default function ChiSiamoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
