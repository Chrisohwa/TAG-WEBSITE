"use client";

import {
  Toaster as ChakraToaster,
  Portal,
  Spinner,
  Stack,
  Toast,
  createToaster,
} from "@chakra-ui/react";

export const toaster = createToaster({
  placement: "top-end",
  pauseOnPageIdle: true,
  
});

export const Toaster = () => {
  return (
    <Portal>
      <ChakraToaster bg="#000" toaster={toaster} insetInline={{ mdDown: "4" }}>
        {(toast) => (
          <Toast.Root
            width={{ md: "sm" }}
            minH="70px"
            bg={
              toast.type === "success"
                ? "green.500"
                : toast.type === "error"
                  ? "red.500"
                  : toast.type === "warning"
                    ? "yellow.500"
                    : "blue.500"
            }
            borderRadius="md"
            boxShadow="lg"
            border="1px solid"
            borderColor="gray.200"
            borderLeftWidth="4px"
            borderLeftColor={
              toast.type === "success"
                ? "green.500"
                : toast.type === "error"
                  ? "red.500"
                  : toast.type === "warning"
                    ? "yellow.500"
                    : "blue.500"
            }
            p="4"
          >
            {toast.type === "loading" ? (
              <Spinner size="sm" color="blue.solid" />
            ) : (
              <Toast.Indicator />
            )}
            <Stack gap="1" flex="1" maxWidth="100%">
              {toast.title && <Toast.Title>{toast.title}</Toast.Title>}
              {toast.description && (
                <Toast.Description>{toast.description}</Toast.Description>
              )}
            </Stack>
            {toast.action && (
              <Toast.ActionTrigger>{toast.action.label}</Toast.ActionTrigger>
            )}
            {toast.closable && <Toast.CloseTrigger />}
          </Toast.Root>
        )}
      </ChakraToaster>
    </Portal>
  );
};
