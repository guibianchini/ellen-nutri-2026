import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { config } from "@/lib/config";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-199GHBNBS7";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = config.urls.site.replace(/\/$/, "");
const SITE_NAME = "Ellen Pessoa Nutricionista";
const SITE_TITLE = config.seo.titulo;
const SITE_DESCRIPTION = config.seo.descricao;
const THEME_COLOR = "#5d4037";
const OG_IMAGE = "/images/hero/ellen-pessoa-hero.webp";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: THEME_COLOR,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "nutricionista Palmas",
    "nutricionista emagrecimento",
    "nutrição para corredores",
    "performance na corrida",
    "nutricionista esportiva",
    "nutricionista online",
    "emagrecimento saudável",
  ],
  authors: [{ name: "Ellen Pessoa" }],
  creator: "Ellen Pessoa",
  publisher: SITE_NAME,
  alternates: { canonical: SITE_URL },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
    locale: "pt_BR",
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        url: "/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        url: "/favicon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    shortcut: "/favicon.ico",
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        url: "/apple-touch-icon-167x167.png",
        sizes: "167x167",
        type: "image/png",
      },
      {
        url: "/apple-touch-icon-152x152.png",
        sizes: "152x152",
        type: "image/png",
      },
      {
        url: "/apple-touch-icon-120x120.png",
        sizes: "120x120",
        type: "image/png",
      },
    ],
  },
  other: {
    "geo.region": "BR-TO",
    "geo.placename": "Palmas, Tocantins",
    "geo.position": "-10.2491;-48.3243",
    ICBM: "-10.2491, -48.3243",
    "msapplication-TileColor": THEME_COLOR,
    "msapplication-TileImage": "/mstile-150x150.png",
    "msapplication-config": "/browserconfig.xml",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "HealthAndBeautyBusiness"],
      "@id": `${SITE_URL}/#business`,
      name: "Ellen Pessoa Nutricionista",
      url: SITE_URL,
      telephone: "+5563999437922",
      email: "ellenp.nutri@gmail.com",
      image: `${SITE_URL}/images/hero/ellen-pessoa-hero.webp`,
      logo: `${SITE_URL}/images/logo/ellenpessoa-nutri.svg`,
      description:
        "Nutricionista especializada em emagrecimento e nutrição esportiva. Planejamento individualizado com acompanhamento próximo. Atendimento presencial em Palmas/TO e online.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Palmas",
        addressRegion: "TO",
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -10.2491,
        longitude: -48.3243,
      },
      areaServed: [
        {
          "@type": "City",
          name: "Palmas",
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "Tocantins",
          },
        },
        { "@type": "Country", name: "Brasil" },
      ],
      priceRange: "$$",
      currenciesAccepted: "BRL",
      paymentAccepted: "PIX, Cartão de Crédito",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços de Nutrição",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Acompanhamento Nutricional para Emagrecimento",
              description:
                "Planejamento alimentar individualizado para emagrecimento saudável e sustentável com acompanhamento próximo.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Nutrição para Corredores",
              description:
                "Estratégias nutricionais para melhora de rendimento, recuperação e saúde em corredores.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Nutrição Esportiva e Hipertrofia",
              description:
                "Estratégias nutricionais para hipertrofia muscular e performance esportiva.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Nutrição Clínica e Saúde",
              description:
                "Plano alimentar para controle de doenças como diabetes, hipertensão, dislipidemias e resistência à insulina.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Melhora de Hábitos Alimentares",
              description:
                "Educação alimentar e construção de hábitos para uma relação equilibrada com a comida.",
            },
          },
        ],
      },
      review: [
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Luara O." },
          reviewBody:
            "Consultar com a Ellen foi libertador. Ela me ajudou muito a quebrar vários padrões de crenças e medos que eu tinha em relação à alimentação. Com muita técnica e paciência ela conseguiu refletir a minha realidade na minha dieta. Hoje consigo comer bem, sem tanto medo, alcançar meus objetivos e ainda dar conta da minha rotina.",
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Andreia F." },
          reviewBody:
            "Ser paciente da Ellen foi uma das melhores decisões que tomei. Com um acompanhamento baseado na escuta e na personalização, tudo se tornou mais possível e equilibrado. O atendimento é humano, acolhedor e pensado de acordo com a minha realidade.",
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Lourranny P." },
          reviewBody:
            "Sempre soube que uma alimentação saudável era importante para a saúde, mas foi somente com o acompanhamento da Ellen que aprendi o quanto a alimentação impacta em tudo na minha vida. Aos pouquinhos, foi realmente uma mudança de vida!",
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5",
        reviewCount: "3",
        bestRating: "5",
      },
      sameAs: ["https://www.instagram.com/ellenpessoa.nutri"],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#ellen`,
      name: "Ellen Pessoa",
      jobTitle: "Nutricionista",
      description:
        "Nutricionista especializada em emagrecimento, nutrição esportiva e obesidade. CRN1 23095. Atendimento em Palmas/TO e online.",
      url: SITE_URL,
      image: `${SITE_URL}/images/hero/ellen-pessoa-hero.webp`,
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Universidade Federal do Tocantins",
          alternateName: "UFT",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Universidade de São Paulo",
          alternateName: "USP",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Universidade Estadual do Norte Fluminense",
          alternateName: "UENF",
        },
      ],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Registro Profissional",
        name: "CRN1 23095",
        recognizedBy: {
          "@type": "Organization",
          name: "Conselho Federal de Nutricionistas",
        },
      },
      worksFor: { "@id": `${SITE_URL}/#business` },
      sameAs: ["https://www.instagram.com/ellenpessoa.nutri"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Ellen Pessoa Nutricionista",
      description:
        "Nutricionista especializada em emagrecimento e nutrição esportiva em Palmas/TO",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero/ellen-pessoa-hero.webp"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
