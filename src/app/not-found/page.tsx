import React from "react";
import Home from "./components";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "TAG",
  description: "Page not found",
};

const page = () => {
  return <Home />;
};

export default page;
