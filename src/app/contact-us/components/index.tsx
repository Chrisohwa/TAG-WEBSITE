"use client";

import { Box } from "@chakra-ui/react";
import React from "react";
import Hero from "./Hero";
import ContactInfo from "./ContactInfo";
import MessageForm from "./MessageForm";
import FindUs from "./FindUs";

const index = () => {
  return (
    <Box>
      <Hero />
      <ContactInfo />
      <MessageForm />
      <FindUs />
    </Box>
  );
};

export default index;
