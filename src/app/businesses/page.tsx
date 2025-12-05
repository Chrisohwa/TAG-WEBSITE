import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Our Businesses | Driving Africa’s Future & Sustainability",
  description:
    "Explore Transalliance Holdings subsidiaries innovating in fintech, currency services, hospitality, and ethical mining across Africa.",
  robots: "index, follow",
  alternates: {
    canonical: "https://transalliance.ng/businesses",
  },
  openGraph: {
    type: "website",
    url: "https://transalliance.ng/businesses",
    title:
      "Our Businesses | Transalliance Holdings – Powering Growth Through Strategic Subsidiaries",
    description:
      "From fintech to mining, discover the subsidiaries of Transalliance Holdings shaping Africa’s economic future through innovation and impact.",
    images: [
      {
        url: "https://transalliance.ng/images/statics/logo.png",
        width: 1200,
        height: 630,
        alt: "Transalliance Holdings Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Our Businesses | Transalliance Holdings – Powering Growth Through Strategic Subsidiaries",
    description:
      "Learn how Transalliance’s subsidiaries like AlliancePay, Mondu, and Transalliance Minerals are transforming key sectors across Africa.",
    images: ["https://transalliance.ng/images/statics/logo.png"],
  },
  icons: {
    icon: [
      { url: "/images/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/images/favicon-180.png",
  },
};

const page = () => {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <Script id="ld-json-business" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Transalliance Holdings",
          url: "https://transalliance.ng",
          logo: "https://transalliance.ng/images/logo.png",
          description:
            "Transalliance Holdings is a multi-sector African enterprise, operating through strategic subsidiaries in fintech, mining, hospitality, and currency services.",
          subOrganization: [
            {
              "@type": "Organization",
              name: "AlliancePay",
              description:
                "A secure payment facilitation platform serving businesses across Africa.",
            },
            {
              "@type": "Organization",
              name: "Mondu Inc.",
              description:
                "A cross-border payment technology platform accelerating digital commerce.",
            },
            {
              "@type": "Organization",
              name: "Transalliance Minerals",
              description:
                "A mining subsidiary focused on ethical mineral exploration and production in Africa.",
            },
            {
              "@type": "Organization",
              name: "Fazo Travel & Hospitality Services",
              description:
                "Licensed provider of travel, tourism, and hospitality experiences across the continent.",
            },
          ],
        })}
      </Script>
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
