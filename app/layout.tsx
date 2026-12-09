import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import {
  Archivo,
  Space_Grotesk,
  Manrope,
  Fraunces,
  Figtree,
} from "next/font/google";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FreshnessGuard from "@/components/FreshnessGuard";
import CardInteractions from "@/components/CardInteractions";
import SiteChrome from "@/components/SiteChrome";
import { baseTheme, company, home, legal, siteUrl, telHref, themeStyle } from "@/lib/data";
import { clip } from "@/lib/seo";
import "./globals.css";

// Archivo en police variable avec l'axe de largeur : sert aussi aux
// titres en version élargie (« Archivo Expanded »).
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  preload: false,
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  preload: false,
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  preload: false,
});

// Police de l'identité : DejaVu Sans Condensed, pour les titres comme pour
// le texte courant.
const dejavu = localFont({
  variable: "--font-dejavu",
  src: [
    { path: "./fonts/dejavu-sans-condensed.woff2", weight: "400" },
    { path: "./fonts/dejavu-sans-condensed-bold.woff2", weight: "700" },
  ],
  display: "swap",
});


// Police géométrique des titres et du texte courant.
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const siteTitle =
  home.seoTitle || "Formation sécurité en entreprise Hauts-de-France | ENMA Formation";
const siteDescription = clip(
  home.seoDescription ||
    "Organisme certifié Qualiopi à Wingles : SST, habilitation électrique, CACES, incendie. Formations en intra, dans vos locaux, partout en Hauts-de-France.",
);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | ENMA Formation",
  },
  description: siteDescription,
  authors: [{ name: "ENMA Formation" }],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "ENMA Formation",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const [addressLine1, addressLine2] = company.address.split(", ");
const [postalCode, ...cityParts] = (addressLine2 ?? "").split(" ");

// Nom du site affiché par Google au-dessus de l'adresse (« ENMA Formation »
// au lieu de « enma-formation.com »).
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: company.name,
  alternateName: ["ENMA", "enma-formation.com"],
  url: `${siteUrl}/`,
};

// Organisme de formation ET entreprise locale : Google peut ainsi
// rattacher le site à l'adresse de Wingles et à sa zone d'intervention.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": `${siteUrl}/#organisation`,
  name: company.name,
  url: siteUrl,
  // Logo carré : format attendu par Google pour l'afficher dans les résultats.
  logo: `${siteUrl}/icon.png`,
  image: `${siteUrl}/opengraph-image`,
  description: company.description,
  telephone: telHref(company.phone).slice(4),
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: addressLine1,
    postalCode,
    addressLocality: cityParts.join(" "),
    addressRegion: "Hauts-de-France",
    addressCountry: "FR",
  },
  areaServed: ["Nord", "Pas-de-Calais", "Aisne", "Somme", "Oise"].map((name) => ({
    "@type": "AdministrativeArea",
    name,
  })),
  ...(legal.legalName ? { legalName: legal.legalName } : {}),
  ...(legal.siret ? { taxID: legal.siret } : {}),
  ...(legal.vat ? { vatID: legal.vat } : {}),
  identifier: {
    "@type": "PropertyValue",
    name: "Certification Qualiopi",
    value: legal.qualiopiCertificate,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${grotesk.variable} ${manrope.variable} ${fraunces.variable} ${figtree.variable} ${dejavu.variable} h-full antialiased`}
      style={themeStyle(baseTheme) as React.CSSProperties}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SiteChrome header={<Header />} footer={<Footer />}>
          {children}
        </SiteChrome>
        <CardInteractions />
        {/* Avant le premier affichage : les blocs animés déjà à l'écran
            sont marqués visibles, puis le masquage des autres est activé.
            Voir components/Reveal.tsx. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var h=innerHeight;document.querySelectorAll("[data-reveal]").forEach(function(e){if(e.getBoundingClientRect().top<h)e.setAttribute("data-shown","instant")});document.documentElement.classList.add("reveal-on")})();`,
          }}
        />
        <FreshnessGuard />
        <Analytics />
      </body>
    </html>
  );
}
