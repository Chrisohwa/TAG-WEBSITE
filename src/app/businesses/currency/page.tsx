import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Currency Services | Transalliance Holdings – Optimizing Global Trade",
  description:
    "Transalliance Holdings offers expert currency services to optimize cash flow, manage currency risks, and support cross-border trade. Partner with Transalliance Capital for bespoke international financial solutions.",
  robots: "index, follow",
  alternates: {
    canonical: "https://transalliance.ng/businesses/currency",
  },
  openGraph: {
    type: "website",
    url: "https://transalliance.ng/businesses/currency",
    title: "Currency Services | Transalliance Holdings – Optimizing Global Trade",
    description:
      "Navigate global trade complexities with Transalliance’s currency exchange, liquidity management, and FX transaction expertise. Trusted by businesses worldwide.",
    images: [
      {
        url: "https://transalliance.ng/images/statics/logo.png",
        alt: "Transalliance Holdings Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "https://transalliance.ng/businesses/currency",
    title: "Currency Services | Transalliance Holdings – Optimizing Global Trade",
    description:
      "Secure and efficient currency services for international trade by Transalliance Capital Limited. Supporting businesses with tailored FX solutions.",
    images: ["https://transalliance.ng/images/statics/logo.png"],
  },
  other: {
    // JSON-LD Schema
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FinancialService",
      name: "Transalliance Capital Limited",
      parentOrganization: {
        "@type": "Organization",
        name: "Transalliance Holdings",
        url: "https://transalliance.ng",
      },
      url: "https://transalliance.ng/businesses/currency",
      description:
        "Expert currency exchange, liquidity management, and FX transaction services supporting global trade and compliance with international regulations.",
      serviceType: "Currency Exchange and Financial Solutions",
      areaServed: "Africa, Global",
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
