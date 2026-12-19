import type { Metadata } from "next";
import "./globals.css";
import "./admin-sections.css";
import "./interactions.css";
import "./auth.css";
import "./admin-access.css";
import "./approval.css";
import "./trial-flow.css";
import "./site-header.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Nounous Kankpe | Une garde de confiance à Cotonou",
  description: "Des nounous de confiance, vérifiées, près de chez vous.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body><SiteHeader />{children}</body>
    </html>
  );
}
