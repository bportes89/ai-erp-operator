import type { Metadata } from "next";
import LandingView from "./LandingView";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AIOperator — Do PDF ao ERP, sem digitação manual",
  description:
    "O AIOperator lê pedidos em PDF, valida os dados, trata exceções e executa no ERP com idempotência, auditoria e webhooks. Veja a demonstração de 5 minutos.",
  alternates: { canonical: "/landing" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/landing",
    siteName: "AIOperator",
    title: "AIOperator — Do PDF ao ERP, sem digitação manual",
    description:
      "Extração com IA, validação determinística, revisão de exceções e execução idempotente no ERP. Assista à demonstração.",
    images: [
      {
        url: "/video/og.jpg",
        width: 1200,
        height: 630,
        alt: "Dashboard do AIOperator com pedidos processados e executados no ERP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AIOperator — Do PDF ao ERP, sem digitação manual",
    description:
      "Extração com IA, validação determinística e execução idempotente no ERP. Assista à demonstração de 5 minutos.",
    images: ["/video/og.jpg"],
  },
};

export default function LandingPage() {
  return <LandingView />;
}
