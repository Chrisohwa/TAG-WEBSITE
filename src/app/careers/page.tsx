import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Careers | Build Africa’s Future with Us",
  description:
    "Join Transalliance Holdings and become part of a dynamic team driving innovation across fintech, mining, hospitality, and currency services.",
  robots: "index, follow",
  alternates: {
    canonical: "https://transalliance.ng/careers",
  },
  openGraph: {
    type: "website",
    url: "https://transalliance.ng/careers",
    title: "Careers | Transalliance Holdings – Build the Future with Us",
    description:
      "Discover life at Transalliance Holdings. Work on high-impact projects across industries, grow your career, and contribute to Africa’s economic transformation.",
    images: [
      {
        url: "https://transalliance.ng/images/og-careers.jpg",
        width: 1200,
        height: 630,
        alt: "Transalliance Careers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    // url: "https://transalliance.ng/careers",
    title: "Careers | Transalliance Holdings – Build the Future with Us",
    description:
      "From innovation and integrity to growth and purpose, explore what makes Transalliance Holdings an extraordinary place to work.",
    images: ["https://transalliance.ng/images/logo.png"],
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
      <Script id="ld-json-careers" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Transalliance Holdings",
          url: "https://transalliancegroup.com",
          logo: "https://transalliancegroup.com/images/logo.png",
          description:
            "Transalliance Holdings is an innovation-driven African enterprise offering careers across fintech, currency services, mining, and hospitality. Join a diverse team shaping the future.",
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://transalliancegroup.com/careers",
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
