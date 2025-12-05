import React, { forwardRef } from "react";
import { Box, Flex, Text, IconButton, Image } from "@chakra-ui/react";
import { FaTrash } from "react-icons/fa";
import { FileUploader } from "react-drag-drop-files";
import { PiBarcode } from "react-icons/pi";
import { FiChevronRight } from "react-icons/fi";

interface UploadProps {
  onClick?: () => void;
  name?: string;
  id: string;
  onChange: (
    event: { target: { files: File[] } },
    meta: { name: string }
  ) => void;
  height?: string | number;
  label: string;
}

const Upload = forwardRef<HTMLDivElement, UploadProps>(
  ({ onClick, name, id, onChange, height, label }, ref) => {
    return (
      <Box ref={ref} cursor="pointer">
        <Text fontSize="14px" fontWeight="500">
          {label}
        </Text>
        <Flex
          borderRadius="6px"
          h={height}
          flexDir="column"
          align="center"
          justifyContent="center"
          p="10px"
          border="2px solid #edeeee"
        >
          {name ? (
            <Flex align="center" justify="space-between" w="full">
              <Text fontWeight={500} fontSize="14px" color="#1D2939">
                {name}
              </Text>
              <IconButton
                aria-label="Delete file"
                onClick={onClick}
                variant="ghost"
                colorScheme="red"
                size="sm"
              >
                <FaTrash size="14px" />
              </IconButton>
            </Flex>
          ) : (
            <FileUploader
              //@ts-ignore
              handleChange={(file: File) =>
                onChange({ target: { files: [file] } }, { name: id })
              }
              name={id}
            >
              <Flex
                align="center"
                justifyContent="center"
                w={{ base: "full", md: "400px" }}
                gap="15px"
                cursor="pointer"
                ml="-22px"
              >
                <Box
                  w="40px"
                  h="40px"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Image alt="upload" src="/images/career/upload-cloud.png" />
                </Box>
                <Box>
                  <Text fontSize="12px">Click or drop to upload</Text>
                </Box>
              </Flex>
            </FileUploader>
          )}
        </Flex>
      </Box>
    );
  }
);

Upload.displayName = "Upload";

export default Upload;
