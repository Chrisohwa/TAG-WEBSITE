import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Financial Technology Solutions | Secure & Scalable FinTech",
  description:
    "Transalliance Holdings offers innovative financial technology solutions through AlliancePay and Mondu, enabling secure, efficient, and scalable payment and cross-border transaction services for businesses in emerging markets.",
  robots: "index, follow",
  alternates: {
    canonical: "https://transalliance.ng/businesses/fintech",
  },
  openGraph: {
    type: "website",
    url: "https://transalliance.ng/businesses/fintech",
    title:
      "Financial Technology Solutions | Transalliance Holdings – Secure & Scalable FinTech",
    description:
      "Empowering businesses with secure payment facilitation and cross-border financial technology through AlliancePay and Mondu, leaders in emerging market fintech innovation.",
    images: [
      {
        url: "https://transalliance.ng/images/statics/logo.png",
        alt: "Transalliance Holdings Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "https://transalliance.ng/businesses/fintech",
    title:
      "Financial Technology Solutions | Transalliance Holdings – Secure & Scalable FinTech",
    description:
      "Explore secure and innovative fintech solutions with Transalliance Holdings’s AlliancePay and Mondu, streamlining payments and cross-border transactions.",
    images: ["https://transalliance.ng/images/statics/logo.png"],
  },
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FinancialService",
      name: "AlliancePay & Mondu",
      parentOrganization: {
        "@type": "Organization",
        name: "Transalliance Holdings",
        url: "https://transalliance.ng",
      },
      url: "https://transalliance.ng/businesses/fintech",
      description:
        "Secure and scalable financial technology solutions for payments, cross-border transactions, and financial innovation across emerging markets.",
      serviceType: "Financial Technology Solutions",
      areaServed: ["Africa", "Global"],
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
