import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "About Us | Transalliance Holdings",
  description:
    "Discover Transalliance Holdings's mission, vision and leadership. Innovating across fintech, mining, and hospitality to empower African communities.",
  robots: "index, follow",
  alternates: {
    canonical: "https://transalliance.ng/about-us",
  },
  openGraph: {
    type: "website",
    url: "https://transalliance.ng/about-us",
    title:
      "About Us | Transalliance Holdings – Empowering Africa’s Future with Innovation & Integrity",
    description:
      "Meet the team driving innovation in Africa’s fintech, mining, hospitality, and financial services industries.",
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
      "About Us | Transalliance Holdings – Empowering Africa’s Future with Innovation & Integrity",
    description:
      "Driven by values, powered by innovation. Explore the leadership and story behind Transalliance Holdings.",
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
      <Script id="ld-json" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Transalliance Holdings",
          url: "https://transalliance.ng",
          logo: "https://transalliance.ng/images/logo.png",
          description:
            "Transalliance Holdings is a multi-sector African enterprise driving innovation in fintech, mining, hospitality, and more.",
          founder: {
            "@type": "Person",
            name: "Kamsi Okafor",
            jobTitle: "Founder & CEO",
          },
          foundingDate: "2017",
          address: {
            "@type": "PostalAddress",
            streetAddress: "200c Muri Okunola Street, Victoria Island",
            addressLocality: "Lagos",
            addressCountry: "Nigeria",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+2348055058367",
            contactType: "Customer Service",
            email: "info@transalliancegroup.com",
            areaServed: "Africa",
            availableLanguage: "English",
          },
          employee: [
            {
              "@type": "Person",
              name: "Kamsi Okafor",
              jobTitle: "Founder & CEO",
            },
            {
              "@type": "Person",
              name: "Anthony Nwosu",
              jobTitle: "Chief Treasury & Operations Officer",
            },
            {
              "@type": "Person",
              name: "Lovelyn Mark",
              jobTitle: "Chief Legal, Compliance & Admin Officer",
            },
            {
              "@type": "Person",
              name: "Olufemi Adedipe",
              jobTitle: "Chief Financial Officer",
            },
            {
              "@type": "Person",
              name: "Olufemi Ojo-Omoniyi",
              jobTitle: "Chief Risk & Internal Control Officer",
            },
            {
              "@type": "Person",
              name: "Afam Obodozie",
              jobTitle:
                "Chief Strategy, Research & Business Intelligence Officer",
            },
            {
              "@type": "Person",
              name: "Mayowa Igunbor",
              jobTitle: "Chief People & Communications Officer",
            },
            {
              "@type": "Person",
              name: "Anselm Fowel",
              jobTitle: "Chief Technology & Innovation Officer",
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
