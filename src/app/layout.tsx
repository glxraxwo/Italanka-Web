import type { Metadata } from "next";
import { AppProviders } from "@/context/AppProviders";
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Industrial Abrasive Engineering & B2B Portal`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "Italanka Abrasives",
    "Italanka",
    "industrial abrasives Sri Lanka",
    "abrasives Italy",
    "flap discs",
    "INOX cutting wheels",
    "grinding discs",
    "endless sanding belts",
    "zirconia abrasives",
    "ceramic abrasives",
    "B2B abrasives supplier",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Industrial Abrasive Engineering & B2B Portal`,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${SITE_NAME} | Industrial Abrasive Engineering & B2B Portal`,
    description: DEFAULT_DESCRIPTION,
    images: ["/icon.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: "ITALANKA ABRASIVES (PVT) LTD",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      email: "sales@italanka-abrasives.com",
      telephone: "+39 331 999 1293",
      address: [
        {
          "@type": "PostalAddress",
          streetAddress: "No 218/37, Walpita Batawala",
          addressLocality: "Padukka",
          addressCountry: "LK",
        },
        {
          "@type": "PostalAddress",
          streetAddress: "Via Caravaggio 31",
          addressLocality: "Lissone",
          addressRegion: "MB",
          postalCode: "20851",
          addressCountry: "IT",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/products?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Outfit:wght@400;600;700;800;900&display=swap"
        />
        {/* Apply the saved theme before paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("italanka_theme");if(t==="dark"){document.documentElement.classList.add("dark")}else{document.documentElement.classList.add("light")}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-canvas)] font-sans text-[var(--text-primary)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
