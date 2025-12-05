import React from "react";
import Hero from "./Hero";
import EarthPillars from "./EarthPillars";
import Strategy from "./Strategy";
import Stories from "./Stories";
import { Box } from "@chakra-ui/react";

const index = () => {
  return (
    <Box>
      <Hero />
      <EarthPillars />
      <Strategy />
      <Stories />
    </Box>
  );
};

export default index;
