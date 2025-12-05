import { Box } from "@chakra-ui/react";
import React from "react";
import Hero from "./Hero";
import Values from "./Values";
import OfficeLife from "./OfficeLife";
import Benefit from "./Benefit";
import SocialSection from "./SocialSection";
import JobOpportunity from "./JobOpportunity";

const index = () => {
  return (
    <Box>
      <Hero />
      <Values />
      <JobOpportunity />
      <OfficeLife />
      <Benefit />
      <SocialSection />
    </Box>
  );
};

export default index;
