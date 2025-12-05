"use client";

import "@/styles/custom.css";
import { Box, Flex, Image, useMediaQuery } from "@chakra-ui/react";
import Header from "@/layout/Header";
import Footer from "@/layout/Footer";
import Provider from "@/store/provider";
import ScriptLoader from "@/utils/ScriptLoader";
import { Suspense } from "react";
import { Toaster } from "@/store/ui/toaster";

// Import Google Font using next/font
import { Bricolage_Grotesque } from "next/font/google";

// Import Gellix locally instead of loading from CDN
import localFont from "next/font/local";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["200", "400", "600", "800"],
  display: "swap",
});

const gellix = localFont({
  src: [
    {
      path: "../styles/fonts/Gellix-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../styles/fonts/Gellix-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1350px)");

  return (
    <html lang="en" className={`${bricolage.className} ${gellix.className}`}>
      <head>
        <meta charSet="UTF-8" />
        <link rel="icon" href="%PUBLIC_URL%/favicon.ico" />
        <link
          rel="icon"
          type="image/png"
          href="%PUBLIC_URL%/images/favicon.png"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Transalliance Holdings" />
        <meta name="robots" content="index, follow" />
        <link rel="apple-touch-icon" href="%PUBLIC_URL%/logo192.png" />
        <link rel="manifest" href="%PUBLIC_URL%/manifest.json" />
        <title>Transalliance Holdings</title>
      </head>

      <body>
        <Provider>
          <Flex
            flexDir="column"
            minH="100vh"
            w="full"
            color="#010725"
            bg="#fff"
          >
            <Image
              src="/images/landing/main.png"
              position="fixed"
              top="0"
              left="0"
              w="100%"
              objectFit="unset"
              h={{ base: "100vh", lg: "100vh" }}
              zIndex="1"
            />
            <Suspense fallback={null}>
              <Header />
            </Suspense>
            <Flex
              justifyContent="center"
              align="center"
              w="full"
              overflow="hidden"
              pos="relative"
              zIndex={2}
              px={isMobile ? "20px" : "unset"}
            >
              <Box
                mt="0px"
                pb={{ base: "50px", lg: "0px" }}
                w={{ base: "full", md: "full", lg: "1250px" }}
                px="20px"
                minH="100vh"
              >
                {children}
                <Toaster />
                <ScriptLoader />
              </Box>
            </Flex>
            <Box mt="auto">
              <Footer />
            </Box>
          </Flex>
        </Provider>
      </body>
    </html>
  );
}
