import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Ethical Mining & Minerals Production | Transalliance Holdings – Sustainable Mining in Nigeria",
  description:
    "Transalliance Holdings leads ethical mining and minerals production in Nigeria, focusing on sustainability, environmental conservation, and community empowerment through Transalliance Minerals Limited.",
  robots: "index, follow",
  alternates: {
    canonical: "https://transalliance.ng/businesses/ethical-mining",
  },
  openGraph: {
    type: "website",
    url: "https://transalliance.ng/businesses/ethical-mining",
    title:
      "Ethical Mining & Minerals Production | Transalliance Holdings – Sustainable Mining in Nigeria",
    description:
      "Committed to responsible mining, Transalliance Minerals delivers sustainable growth, safety, and community empowerment in Nigeria’s mineral production sector.",
    images: [
      {
        url: "https://transalliance.ng/images/statics/logo.png",
        alt: "Transalliance Holdings Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "https://transalliance.ng/businesses/ethical-mining",
    title:
      "Ethical Mining & Minerals Production | Transalliance Holdings – Sustainable Mining in Nigeria",
    description:
      "Transalliance Minerals leads responsible tin and gold mining with focus on safety, compliance, and sustainable value creation for local and global markets.",
    images: ["https://transalliance.ng/images/statics/logo.png"],
  },
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MiningBusiness",
      name: "Transalliance Minerals Limited",
      parentOrganization: {
        "@type": "Organization",
        name: "Transalliance Holdings",
        url: "https://transalliance.ng",
      },
      url: "https://transalliance.ng/businesses/ethical-mining",
      description:
        "Ethical and sustainable mining and minerals production specializing in tin and gold, with a commitment to environmental conservation and community development in Nigeria.",
      industry: "Mining",
      areaServed: "Nigeria",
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
