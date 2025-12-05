import React from "react";
import Hero from "./Hero";
import OurPhilosophy from "./OurPhilosophy";
import OurStory from "./OurStory";
import OurTeam from "./OurTeam";
import { Box } from "@chakra-ui/react";

const index = () => {
  return (
    <Box>
      <Hero />
      {/* <TestStory/> */}
      <OurPhilosophy />
      <OurStory />
      <OurTeam />
    </Box>
  );
};

export default index;
