import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/barlow-semi-condensed/latin-600.css";
import "@fontsource/barlow-semi-condensed/latin-700.css";
import "@fontsource-variable/open-sans";
import { Footer, Header } from "@/components/SiteChrome";
import { company, origin, unitAddress, units } from "@/data/site";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "Abhinitee India | Die Casting Tooling", template: "%s | Abhinitee India" },
  description: "Abhinitee India designs and manufactures high-pressure, low-pressure and gravity die casting dies in Chakan, Pune.",
  openGraph: { siteName: company.name, locale: "en_IN" },
  icons: { icon: "/media/brand-emblem.webp" },
};

const companySchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: origin,
  logo: `${origin}/media/brand-emblem.webp`,
  email: company.marketingEmail,
  telephone: company.phone.map((phone) => phone.href.slice(4)),
  location: units.map((unit) => ({ "@type": "Place", name: unit.name, address: unitAddress(unit.plot) })),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(companySchema).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
