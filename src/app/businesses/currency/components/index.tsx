"use client";

import React from "react";
import { Box, Flex, Image, Container, Text, Heading } from "@chakra-ui/react";
import Back from "@/store/common/Back";
import { motion } from "framer-motion";
import Link from "next/link";

const index = () => {
  return (
    <>
      <Flex
        justifyContent="center"
        h={{ base: "50vh", md: "70vh", xl: "100vh" }}
        color="#fff"
        pos="relative"
        className="full_width"
        px="20px"
      >
        <Image
          w="100%"
          h="full"
          src="/images/services/currencyimageopt.jpg"
          pos="absolute"
          right="0"
          zIndex={0}
        />
        <Box
          position="absolute"
          top={0}
          left={0}
          width="100%"
          height="100%"
          bg="rgba(0, 0, 0, 0.4)"
          zIndex={1}
        />

        <Container maxW="1350px" px={{ base: "10px", md: "15px", xl: "0px" }}>
          <Flex w="100%" h="full" direction="column" justify="Flex-end">
            <Box mb="6%" zIndex={3}>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ x: [60, 0], opacity: 1 }}
                transition={{ duration: 1.1 }}
              >
                <Heading
                  color="#ffffff"
                  fontWeight="bold"
                  fontSize={{ base: "3xl", xl: "4xl" }}
                  mb="20px"
                >
                  FX Advisory & Support
                </Heading>
                <Back />
              </motion.div>
            </Box>
          </Flex>
        </Container>
      </Flex>

      <Flex
        className="full_width"
        justify="center"
        bgGradient="to-t"
        gradientFrom="#fff 80%"
        gradientTo="#7b94ab"
      >
        <Container maxW="1350px" px={{ base: "10px", md: "15px", xl: "0px" }}>
          <Flex
            w="100%"
            flexDir="column"
            p={{ base: "5px", md: "", xl: "" }}
            mt={{ base: "40px", md: "40px", xl: "40px" }}
            gap={{ base: "40px", md: "", xl: "60px" }}
          >
            <Box
              fontSize={{ base: "20px", md: "22px", xl: "33px" }}
              color="#001A32"
              fontWeight={500}
              lineHeight="120%"
            >
              <Text
                textAlign={{ base: "justify", md: "center", xl: "center" }}
                mb={{ base: "20px", md: "", xl: "30px" }}
              >
                At Transalliance Holdings, we enable businesses navigate the
                complexities of global trade with seamless currency exchange,
                liquidity management, and cross-border trade solutions. Our
                currency services are designed to optimize cash flow, mitigate
                currency risks, and ensure compliance with international
                financial regulations. Whether foreign currency inflows,
                structured FX transactions, or offshore trade payments, we
                provide the expertise and infrastructure to facilitate smooth
                and secure transactions.
              </Text>
              <Text textAlign={{ base: "justify", md: "center", xl: "center" }}>
                For businesses seeking reliable financial solutions, our member
                company, Transalliance Capital Limited (TransCap), offers
                bespoke services to support international trade, investment, and
                treasury operations. With a focus on efficiency, compliance, and
                strategic financial management, Transalliance Capital is your
                trusted partner in navigating the global financial landscape.
              </Text>
            </Box>
            <Flex align="center" justify="flex-start" pb="60px">
              <Link
                href="https://transalliancecapital.ng/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Box>
                  <Image src="/images/services/transcaplogo.png" />
                </Box>
              </Link>
            </Flex>
          </Flex>
        </Container>
      </Flex>
    </>
  );
};

export default index;
