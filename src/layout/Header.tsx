"use client";

import React, { useState, useEffect } from "react";
import { Flex, Box, Image, useMediaQuery, Heading } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { AiOutlineMenu } from "react-icons/ai";
import { scroller } from "react-scroll";
import MenuDrawer from "./MenuDrawer";
import AboutNavGrid from "@/store/common/AboutNavGrid";
import BusinessNavGrid from "@/store/common/BusinessNavGrid";
import SustainabilityNavGrid from "@/store/common/SustainabilityNavGrid";
import { headers } from "@/store/common/constants";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import CareersNavGrid from "@/store/common/CareersNavGrid";
import { Suspense } from "react";

const Header = () => {
  const router = useRouter();
  // @ts-ignore
  const [isMobile] = useMediaQuery("(max-width: 1200px)");
  const [hoverIndex, setHoverIndex] = useState<any>(null);
  const [scroll, setScroll] = useState(false);
  const searchParams = useSearchParams();
  const [hash, setHash] = useState<string | null>(null);
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const openDrawer = () => setIsOpen(true);
  const closeDrawer = () => setIsOpen(false);
  const [headerOffset, setHeaderOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setHash(window.location.hash);
    }
  }, [pathname, searchParams]);

  useEffect(() => {
    if (hash) {
      const sectionId = hash.replace("#", "");
      scrollToSection(sectionId);
    }
  }, [hash]);

  // const headerEl = document.getElementById("header");
  // const headerOffset = headerEl
  //   ? headerEl.offsetHeight + headerEl.offsetTop
  //   : 0;

  useEffect(() => {
    const headerEl = document.getElementById("header");
    if (headerEl) {
      setHeaderOffset(headerEl.offsetHeight + headerEl.offsetTop);
    }
  }, []);

  const scrollToSection = (sectionId: any, retryCount = 5) => {
    const element = document.getElementById(sectionId);

    if (element) {
      scroller.scrollTo(sectionId, {
        duration: 800,
        delay: 0,
        smooth: "easeInOutQuart",
        offset: -headerOffset,
      });
    } else if (retryCount > 0) {
      setTimeout(() => scrollToSection(sectionId, retryCount - 1), 500);
    } else {
      console.warn(`Element with ID ${sectionId} not found.`);
    }
  };

  const handleNavigation = (dat: any, subItem: any) => {
    const targetId = subItem.path.toLowerCase();

    const pageRoutes = {
      "about us": "/about-us",
      businesses: "/businesses",
      sustainability: "/sustainability",
      careers: "/careers",
    };

    type PageKey = keyof typeof pageRoutes;

    const pageRoute = pageRoutes[dat.name.toLowerCase() as PageKey];

    if (pageRoute) {
      router.push(`${pageRoute}#${targetId}`);
      setTimeout(() => scrollToSection(targetId), 200);
    } else {
      router.push(`#${targetId}`);
      setTimeout(() => scrollToSection(targetId), 200);
    }

    setHoverIndex(null);
  };

  return (
    <Flex
      id="header"
      zIndex={666}
      pos="fixed"
      transition=".3s ease-in-out"
      top="35px"
      w="full"
      left="0"
    >
      <Suspense fallback={null}>
        <MenuDrawer isOpen={isOpen} onClose={closeDrawer} />
      </Suspense>
      <Flex
        justifyContent="center"
        align="center"
        w={isMobile ? "100%" : "1350px"}
        gapX={{ base: "0px", md: "px" }}
        mx="auto"
      >
        {/* invincible nav logo */}
        <Box
          w="full"
          px={{ base: "10px", md: "10px", xl: "2px" }}
          display={isMobile ? "block" : "none"}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ x: [-50, 0], opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Box w={{ base: "100%", md: "100%" }}>
              <Image
                onClick={() => router.push("/")}
                mt={isMobile ? "0" : "5px"}
                cursor="pointer"
                src="/images/statics/logo.png"
                w={{ base: "full", md: "240px" }}
                h="30px"
              />
            </Box>
          </motion.div>
        </Box>

        {/*  nav menu items */}
        <Flex
          flexDir="column"
          bg="rgba(104, 123, 141, 0.8)"
          display={isMobile ? "none" : "flex"}
          w={scroll ? "auto" : "100%"}
          borderRadius="35px"
          // onMouseEnter={() => scroll && setScroll(false)}
          onMouseLeave={() => {
            setHoverIndex(null);
            if (window.scrollY > 20) setScroll(true);
          }}
        >
          {/* coloum 1 */}
          <Flex
            align="center"
            gapX={{ base: "0px", md: "5px" }}
            px={{ base: "0px", md: "50px" }}
            py={{ base: "0px", md: "10px" }}
            mr={{ base: "0px", md: "70px" }}
          >
            {/* logo image */}
            <Box
              display={scroll ? "none" : "block"}
              w="full"
              px={{ base: "10px", md: "10px", xl: "2px" }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [-50, 0], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <Box w={{ base: "100%", md: "100%" }}>
                  <Image
                    onClick={() => router.push("/")}
                    mt={isMobile ? "0" : "5px"}
                    cursor="pointer"
                    src="/images/statics/logo.png"
                    w={{ base: "full", md: "240px" }}
                    h="35px"
                  />
                </Box>
              </motion.div>
            </Box>

            <Flex align="center" justifyContent="space-between">
              <Box display={scroll ? "block" : "none"} pr="50px">
                <Image
                  onClick={() => router.push("/")}
                  mt={isMobile ? "0" : "5px"}
                  cursor="pointer"
                  src="/images/statics/translogo.png"
                  w={{ base: "30px", md: "30px" }}
                  h="30px"
                />
              </Box>
              {headers.map((dat, i) => (
                <Box
                  key={i}
                  pos="relative"
                  cursor="pointer"
                  onMouseEnter={() => setHoverIndex(i)}
                  fontSize={{ base: "", md: "10px" }}
                >
                  <Link href={dat?.path}>
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{
                        x: i < 3 ? [-50, 0] : [50, 0],
                        opacity: 1,
                      }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                    >
                      <Flex align="center" pos="relative" zIndex={99} w="full">
                        <Heading
                          lineHeight="14px"
                          fontSize="16px"
                          textWrap="nowrap"
                          px={4.5}
                          py={2}
                          fontWeight={700}
                          color={pathname === dat?.path ? "#fff" : "#010725"}
                          _hover={{ color: "#fff" }}
                          w="fit-content"
                        >
                          {dat.name}
                        </Heading>
                      </Flex>
                    </motion.div>
                  </Link>
                </Box>
              ))}
            </Flex>
          </Flex>

          {/* column 2 submenu section */}
          {hoverIndex !== null && (
            <>
              {headers[hoverIndex]?.name === "About Us" && (
                <AboutNavGrid
                  onNavigate={handleNavigation}
                  width={scroll ? "200px" : "350px"}
                  height={scroll ? "250px" : "208px"}
                />
              )}

              {headers[hoverIndex]?.name === "Businesses" && (
                <BusinessNavGrid
                  onNavigate={handleNavigation}
                  width={scroll ? "200px" : "350px"}
                  height={scroll ? "250px" : "208px"}
                />
              )}

              {headers[hoverIndex]?.name === "Sustainability" && (
                <SustainabilityNavGrid
                  onNavigate={handleNavigation}
                  width={scroll ? "350px" : "350px"}
                  height={scroll ? "250px" : "208px"}
                />
              )}

              {headers[hoverIndex]?.name === "Careers" && (
                <CareersNavGrid
                  onNavigate={handleNavigation}
                  width={scroll ? "350px" : "350px"}
                  height={scroll ? "250px" : "208px"}
                />
              )}
            </>
          )}
        </Flex>

        {/* menuicon */}
        <Flex
          justifyContent="flex-end"
          display={isMobile ? "flex" : "none"}
          w="100%"
          px={{ base: "10px", md: "10px", xl: "2px" }}
        >
          <AiOutlineMenu color="#fff" size={30} onClick={openDrawer} />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default Header;
