import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Sustainability | Shaping Africa’s Future Businesses",
  description:
    "Explore Transalliance Holdings’s sustainability strategy through E.A.R.T.H: Environmental stewardship, Accountable governance, Resilient communities, Technology for good, and Heritage protection.",
  robots: "index, follow",
  alternates: {
    canonical: "https://transalliance.ng/sustainability",
  },
  openGraph: {
    type: "website",
    url: "https://transalliance.ng/sustainability",
    title:
      "Sustainability | Transalliance Holdings – Driving Impact Through E.A.R.T.H. Pillars",
    description:
      "Our E.A.R.T.H. framework guides Transalliance’s sustainable practices across mining, technology, community building, and environmental preservation.",
    images: [
      {
        url: "https://transalliance.ng/images/statics/logo.png",
        width: 1200,
        height: 630,
        alt: "Transalliance Sustainability",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    // url: "https://transalliancegroup.com/sustainability",
    title:
      "Sustainability | Transalliance Holdings – Driving Impact Through E.A.R.T.H. Pillars",
    description:
      "Learn how Transalliance aligns with global SDGs through environmental care, ethical governance, innovation, and cultural heritage preservation.",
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
      <Script id="ld-json-sustainability" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Transalliance Holdings",
          url: "https://transalliance.ng",
          logo: "https://transalliance.ng/images/logo.png",
          description:
            "Transalliance Holdings implements a sustainability strategy centered on E.A.R.T.H. — Environmental stewardship, Accountable governance, Resilient communities, Technology for good, and Heritage protection.",
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://transalliance.ng/sustainability",
          },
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
