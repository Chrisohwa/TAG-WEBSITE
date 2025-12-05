import React from "react";
import Home from "./components";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Contact Us | Building Africa’s Future",
  description:
    "Contact Transalliance Holdings for inquiries on services, careers, partnerships, or general questions. Reach us via phone, email, or visit our Lagos office.",
  robots: "index, follow",
  alternates: {
    canonical: "https://transalliance.ng/contact-us",
  },
  openGraph: {
    type: "website",
    url: "https://transalliance.ng/contact-us",
    title: "Contact Us | Transalliance Holdings – Get in Touch",
    description:
      "We’re here to help. Contact Transalliance Holdings via phone, email, or visit our Lagos office during business hours.",
    images: [
      {
        url: "https://transalliance.ng/images/statics/logo.png",
        width: 1200,
        height: 630,
        alt: "Transalliance contact-us",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    // url: "https://transalliancegroup.com/contact-us",
    title: "Contact Us | Transalliance Holdings – Get in Touch",
    description:
      "Contact Transalliance Holdings for support, partnerships, or career inquiries. Office located in Victoria Island, Lagos.",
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
          "@type": "ContactPage",
          url: "https://transalliance.ng/contact-us",
          mainEntity: {
            "@type": "Organization",
            name: "Transalliance Holdings",
            telephone: "+234 805 505 8367",
            email: "info@transalliancegroup.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "200c Muri Okunola, Victoria Island",
              addressLocality: "Lagos",
              addressCountry: "NG",
            },
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer service",
              telephone: "+234 805 505 8367",
              email: "info@transalliancegroup.com",
              availableLanguage: ["English"],
              hoursAvailable: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                ],
                opens: "09:00",
                closes: "17:00",
              },
            },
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
