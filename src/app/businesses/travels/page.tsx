import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Travel, Tourism & Hospitality Services | Transalliance Holdings",
  description:
    "Transalliance Holdings’s Fazo Travel & Hospitality Services Limited offers personalized travel, corporate travel management, and luxury hospitality solutions tailored for seamless and unforgettable experiences.",
  robots: "index, follow",
  alternates: {
    canonical: "https://transalliance.ng/businesses/travels",
  },
  openGraph: {
    type: "website",
    url: "https://transalliance.ng/businesses/travels",
    title:
      "Travel, Tourism & Hospitality Services | Transalliance Holdings – Bespoke Travel Solutions",
    description:
      "Fazo Travel & Hospitality Services delivers seamless, personalized travel experiences and corporate travel management with luxury and tailored hospitality services.",
    images: [
      {
        url: "https://transalliance.ng/images/statics/logo.png",
        alt: "Transalliance Holdings Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "https://transalliance.ng/businesses/travels",
    title:
      "Travel, Tourism & Hospitality Services | Transalliance Holdings – Bespoke Travel Solutions",
    description:
      "Experience seamless and customized travel and hospitality services with Fazo Travel & Hospitality Services Limited, a member of Transalliance Holdings.",
    images: ["https://transalliance.ng/images/statics/logo.png"],
  },
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      name: "Fazo Travel & Hospitality Services Limited",
      parentOrganization: {
        "@type": "Organization",
        name: "Transalliance Holdings",
        url: "https://transalliance.ng",
      },
      url: "https://transalliance.ng/businesses/travels",
      description:
        "Providing personalized travel, corporate travel management, and luxury hospitality services across Africa and beyond.",
      areaServed: "Africa",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+234 805 505 8367",
        email: "info@transalliancegroup.com",
        availableLanguage: "English",
      },
    }),
  },
};

const page = () => {
  return (
    <>
      {/* Google Analytics */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-4YJRDPYNMG"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'G-4YJRDPYNMG');
                `}
      </Script>
      <Home />;
    </>
  );
};

export default page;
