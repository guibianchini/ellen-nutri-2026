import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const BASE_URL = "https://ellenpessoanutri.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title:
    "Ellen Pessoa | Nutricionista Palmas - Emagrecimento e Performance na Corrida",
  description:
    "Nutricionista especializada em emagrecimento e nutrição esportiva. Planejamento individualizado com acompanhamento próximo. Atendimento presencial em Palmas/TO e online.",
  keywords:
    "nutricionista palmas, nutricionista emagrecimento, nutrição para corredores, performance na corrida, nutricionista esportiva, nutricionista online, emagrecimento saudável",
  authors: [{ name: "Ellen Pessoa" }],
  alternates: { canonical: BASE_URL },
  openGraph: {
    type: "website",
    url: BASE_URL,
    title:
      "Ellen Pessoa | Nutricionista Palmas - Emagrecimento e Performance na Corrida",
    description:
      "Nutricionista especializada em emagrecimento e nutrição esportiva. Planejamento individualizado com acompanhamento próximo. Atendimento presencial em Palmas/TO e online.",
    images: [
      {
        url: `${BASE_URL}/images/hero/ellen-pessoa-hero.jpg`,
        width: 1200,
        height: 630,
        alt: "Ellen Pessoa Nutricionista",
      },
    ],
    locale: "pt_BR",
    siteName: "Ellen Pessoa Nutricionista",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Ellen Pessoa | Nutricionista Palmas - Emagrecimento e Performance na Corrida",
    description:
      "Nutricionista especializada em emagrecimento e nutrição esportiva. Planejamento individualizado com acompanhamento próximo. Atendimento presencial em Palmas/TO e online.",
    images: [`${BASE_URL}/images/hero/ellen-pessoa-hero.jpg`],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      {
        url: "/images/icons/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/images/icons/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: "/images/icons/apple-touch-icon.png",
  },
  other: {
    "geo.region": "BR-TO",
    "geo.placename": "Palmas, Tocantins",
    "geo.position": "-10.2491;-48.3243",
    ICBM: "-10.2491, -48.3243",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "HealthAndBeautyBusiness"],
      "@id": `${BASE_URL}/#business`,
      name: "Ellen Pessoa Nutricionista",
      url: BASE_URL,
      telephone: "+5563999437922",
      email: "ellenp.nutri@gmail.com",
      image: `${BASE_URL}/images/hero/ellen-pessoa-hero.jpg`,
      logo: `${BASE_URL}/images/logo/ellenpessoa-nutri.svg`,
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
      "@id": `${BASE_URL}/#ellen`,
      name: "Ellen Pessoa",
      jobTitle: "Nutricionista",
      description:
        "Nutricionista especializada em emagrecimento, nutrição esportiva e obesidade. CRN1 23095. Atendimento em Palmas/TO e online.",
      url: BASE_URL,
      image: `${BASE_URL}/images/hero/ellen-pessoa-hero.jpg`,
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
      worksFor: { "@id": `${BASE_URL}/#business` },
      sameAs: ["https://www.instagram.com/ellenpessoa.nutri"],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Ellen Pessoa Nutricionista",
      description:
        "Nutricionista especializada em emagrecimento e nutrição esportiva em Palmas/TO",
      publisher: { "@id": `${BASE_URL}/#business` },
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
        <meta name="theme-color" content="#5d4037" />
        <link
          rel="preload"
          as="image"
          href="/images/hero/ellen-pessoa-hero.jpg"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
