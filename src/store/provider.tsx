"use client";
import React, { ReactNode } from "react";
import { customTheme } from "@/styles/theme";
import { ChakraProvider } from "@chakra-ui/react";
import { QueryClient, QueryClientProvider } from "react-query";

interface PropsWithChildren {
  children?: ReactNode;
}

const Provider = ({ children }: PropsWithChildren) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchInterval: 600_000,
        retry: 0,
        refetchOnReconnect: true,
      },
    },
  });

  return (
    <ChakraProvider value={customTheme}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </ChakraProvider>
  );
};

export default Provider;
