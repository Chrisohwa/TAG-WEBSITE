import { Box } from "@chakra-ui/react";
import React from "react";
import Hero from "./Hero";
import VisionSection from "./VisionSection";
import Possibility from "./Possibility";
import Impact from "./Impact";
import Opportunity from "./Opportunity";
import Partner from "./Partner";
import Contact from "./Contact";

const index = () => {
  return (
    <Box bgGradient="linear(to-b,#889db2,#e0e0e0)">
      <Hero />
      <VisionSection />
      <Possibility />
      <Impact />
      <Opportunity />
      <Partner />
      <Contact />
    </Box>
  );
};

export default index;
