import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Transalliance Holdings | Frontiering businesses innovations for the future",
  description:
    "Discover how Transalliance Holdings is shaping the future of businesses in Africa through sustainability, innovation, and partnerships. Contact us to learn more.",
  keywords:
    "Africa future businesses, sustainability in Africa, Transalliance, business innovation, contact Transalliance Holdings",
  authors: [{ name: "Transalliance Holdings" }],
  robots: "index, follow",
  alternates: {
    canonical: "https://transalliance.ng/",
  },
  openGraph: {
    type: "website",
    url: "https://transalliance.ng/",
    title:
      "Transalliance Holdings | Future of Businesses & Sustainability in Africa",
    description:
      "Empowering Africa’s businesses for the future through innovation, sustainability, and inclusive growth. Contact Transalliance Holdings today.",
    images: [
      {
        url: "https://transalliance.ng/images/statics/logo.png",
        alt: "Transalliance Holdings Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@transalliancegrp",
    title: "Transalliance Holdings | Future Businesses & Sustainability in Africa",
    description:
      "Building Africa’s future through sustainable businesses, innovation, and people-first solutions.",
    images: ["https://transalliancegroup.com/images/statics/logo.png"],
  },
  icons: {
    icon: [
      {
        url: "https://transalliance.ng/images/favicon-32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "https://transalliance.ng/images/favicon-16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple: {
      url: "https://transalliance.ng/images/favicon-180.png",
      sizes: "180x180",
    },
  },
};

const page = () => {
  return (
    <>
      <Home />;{/* Google Analytics */}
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
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Transalliance Holdings",
            url: "https://transalliance.ng",
            logo: "https://transalliance.ng/images/logo.png",
            description:
              "Transalliance is a multi-sector company engineering business innovations across Africa, focusing on fintech, mining, hospitality, and sustainable development.",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+2348055058367",
              contactType: "Customer Service",
              email: "info@transalliancegroup.com",
              areaServed: "Africa",
              availableLanguage: "English",
            },
            address: {
              "@type": "PostalAddress",
              streetAddress: "200c Muri Okunola Street, Victoria Island",
              addressLocality: "Lagos",
              addressCountry: "Nigeria",
            },
            sameAs: [
              "https://linkedin.com/company/transalliancegroup",
              "https://twitter.com/transalliancegroup",
              "https://facebook.com/transalliancegroup",
            ],
          }),
        }}
      />
    </>
  );
};

export default page;
