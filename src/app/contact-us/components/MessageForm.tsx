"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Button,
  Grid,
  GridItem,
  Text,
  Container,
  VStack,
  Image,
  Flex,
  Heading,
} from "@chakra-ui/react";
import Fields from "@/store/common/Fields";
import { Formik, Form } from "formik";
import { messageSchema, messageValue1 } from "@/utils/validation";
import { useSendBookingMessage } from "../../../services/query";
import { toaster } from "@/store/ui/toaster";
import { FiTrash2 } from "react-icons/fi";
import Upload from "@/store/common/Upload";
import { convertToBase64, getAssetType } from "@/store/common/constants";

const MessageForm = () => {
  interface FileData {
    documentName: string;
    documentExtension: string | undefined;
    base64Content: string;
  }

  const [files, setFiles] = useState({
    attachmentFile: {},
  });
  //@ts-ignore
  const isDisabled = !files.attachmentFile?.base64Content;

  const handleUploadChange = async (e: any, { name }: any) => {
    const newFile = e.target.files[0];
    if (!newFile) return;

    try {
      const base64Content = await convertToBase64(newFile);
      const documentExtension = getAssetType(newFile);
      setFiles((prevFiles) => ({
        ...prevFiles,
        [name]: {
          documentName: newFile.name,
          documentExtension,
          base64Content,
        },
      }));
    } catch (error) {
      console.error("Error converting file to base64:", error);
    }
  };

  const attachmentFile = useRef(null);

  const handleRemove = (nameToRemove: string): void => {
    setFiles((prevFiles) => ({
      ...prevFiles,
      [nameToRemove]: {},
    }));
  };

  const resetFormRef = React.useRef<any>(null);

  const { mutate, isLoading } = useSendBookingMessage({
    onSuccess: (res: any) => {
      if (resetFormRef.current) {
        resetFormRef.current();
      }
      setFiles({
        attachmentFile: {},
      });
     
      toaster.create({
        title: "Completed!!🎉",
        type: "success",
        description:
          res?.message || "We've received your message and will respond soon.",
        duration: 5000,
        closable: true,
      });
    },

    onError: (err: any) => {
      toaster.create({
        title: err?.message,
        type: "error",
        duration: 5000,
        closable: true,
        description: err?.response?.data?.message,
      });
    },
  });
  const handleSubmit = (values: any, { resetForm }: any) => {
    const uploadedBy = values?.name || "system";
    const formattedValues = {
      ...values,
      //@ts-ignore
      attachmentFile: files.attachmentFile?.base64Content
        ? {
            //@ts-ignore
            documentName: files.attachmentFile.documentName,
            //@ts-ignore
            documentExtension: files.attachmentFile.documentExtension,
            //@ts-ignore
            base64Content: files.attachmentFile.base64Content,
            uploadedBy,
          }
        : null,
    };
    console.log("Form submitted", formattedValues);
    resetFormRef.current = resetForm;
    //@ts-ignore
    mutate(formattedValues, { resetForm });
  };

  return (
    <Box
      className="full_width"
      minH={{ base: "40vh", md: "60vh", xl: "100vh" }}
      pt={{ base: 10, md: 20, xl: "200px" }}
      pb={{ base: "", md: "", xl: "50px" }}
      mt={{ base: "", md: "", xl: "-200px" }}
    >
      <Container
        maxW="1350px"
        px={{ base: "10px", md: "15px", xl: "0px" }}
        id="send-us-a-message"
      >
        <VStack gap="64px">
          <Flex
            flexDir="column"
            justify="center"
            align="center"
            gap={4}
            id="contact-form"
          >
            <Heading
              fontWeight={700}
              fontSize={{ base: "28px", md: "32px", xl: "36px" }}
              lineHeight="40px"
              color="#111827"
            >
              Send Us a Message
            </Heading>
            <Text
              textAlign="center"
              fontWeight={400}
              fontSize="20px"
              lineHeight="28px"
              maxW={{ xl: "754px" }}
              color="#4B5563"
            >
              Fill out the form below and we'll get back to you as soon as
              possible.
            </Text>
          </Flex>

          <Box
            maxW="900px"
            w={{ base: "full", md: "100%", xl: "70%" }}
            mx="auto"
            p={{ base: 4, md: 8 }}
            bg="#fff"
            borderRadius="16px"
            boxShadow="md"
          >
            <Formik
              initialValues={messageValue1}
              validationSchema={messageSchema}
              onSubmit={handleSubmit}
              validateOnMount
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                setFieldValue,
                isSubmitting,
                isValid,
                dirty,
              }) => (
                <Form>
                  <Grid templateColumns={{ base: "1fr" }} gap={2}>
                    {/* Full Name */}
                    <GridItem colSpan={{ base: 1, md: 2 }}>
                      <Fields
                        title="Full Name"
                        placeholder="Enter your full name"
                        required
                        inputFeild
                        type="text"
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.name && errors.name}
                      />
                    </GridItem>

                    {/* Subject */}
                    <GridItem colSpan={{ base: 1, md: 2 }}>
                      <Fields
                        title="Subject"
                        placeholder=""
                        inputFeild
                        type="text"
                        name="subject"
                        value={values.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.subject && errors.subject}
                      />
                    </GridItem>

                    {/* Email Address */}
                    <GridItem colSpan={{ base: 1, md: 2 }}>
                      <Fields
                        title="Email Address"
                        placeholder="your.email@example.com"
                        required
                        inputFeild
                        type="email"
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.email && errors.email}
                      />
                    </GridItem>

                    {/* Message */}
                    <GridItem colSpan={{ base: 1, md: 2 }}>
                      <Fields
                        title="Message"
                        placeholder="Please describe your inquiry in detail..."
                        textarea
                        required
                        charLimit={500}
                        name="message"
                        value={values.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.message && errors.message}
                      />
                    </GridItem>

                    {/* attachment Upload */}
                    <GridItem colSpan={{ base: 1, md: 2 }}>
                      <Upload
                        height="60px"
                        label="Attachment"
                        id="attachmentFile"
                        ref={attachmentFile}
                        onClick={() => handleRemove("attachmentFile")}
                        onChange={(e) =>
                          handleUploadChange(e, {
                            name: "attachmentFile",
                          })
                        }
                        //@ts-ignore
                        name={files?.attachmentFile?.documentName}
                      />
                    </GridItem>
                  </Grid>

                  {/* Submit Button */}
                  <Box textAlign="center" mt={6}>
                    <Button
                      type="submit"
                      bg="#2563eb"
                      color="white"
                      w="183px"
                      h="52px"
                      px={8}
                      py={6}
                      borderRadius="8px"
                      _hover={{ bg: "#1d4ed8" }}
                      loading={isLoading}
                      loadingText="Sending..."
                      spinnerPlacement="end"
                      disabled={!isValid || !dirty}
                    >
                      Send Message
                    </Button>
                  </Box>
                </Form>
              )}
            </Formik>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
};

export default MessageForm;
