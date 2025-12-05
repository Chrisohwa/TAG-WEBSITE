"use client";
import React, { useState, useRef } from "react";
import {
  Box,
  Button,
  Grid,
  GridItem,
  Text,
  Container,
  VStack,
  Flex,
  Heading,
  Badge,
  Icon,
  SimpleGrid,
} from "@chakra-ui/react";
import Fields from "@/store/common/Fields";
import { Formik, Form } from "formik";
import { toaster } from "@/store/ui/toaster";
import { formatPostedDate } from "@/store/common/constants";
import { MdOutlineLocationOn } from "react-icons/md";
import Upload from "@/store/common/Upload";
import { convertToBase64, getAssetType } from "@/store/common/constants";
import { useSendCvMessage } from "../../../services/query";

// opportunities data

const opportunities: any[] = [
  // {
  //   id: 1,
  //   title: "Senior Site Reliability, Gitops Engineer",
  //   postedDate: new Date("2024-10-01"),
  //   workType: "100% Remote Work",
  //   employmentType: "Full-Time",
  //   classification: "Employee",
  //   location: "Work from Anywhere",
  //   description:
  //     "As a Senior Site Reliability / Gitops Engineer, you'll drive automation and Gitops, architect services, automate software operations, maintain infrastructure, troubleshoot, mentor, and communicate effectively. You'll work with a global team and be pas...",
  // },
  // {
  //   id: 2,
  //   title: "DevOps Platform Engineer",
  //   postedDate: new Date("2025-11-09"),
  //   workType: "Hybrid",
  //   employmentType: "Full-Time",
  //   classification: "Employee",
  //   location: "San Francisco, CA",
  //   description:
  //     "We're seeking a DevOps Platform Engineer to build and maintain our cloud infrastructure, implement CI/CD pipelines, optimize system performance, and collaborate with development teams. You'll work with Kubernetes, AWS, and modern DevOps tools to ensure reliability and scalability...",
  // },
];

const jobOpportunityValues = {
  name: "",
  bio: "",
  email: "",
  subject: "",
};

const JobOpportunity = () => {
  interface FileData {
    documentName: string;
    documentExtension: string | undefined;
    base64Content: string;
  }

  const [files, setFiles] = useState({
    cvFile: {},
  });
  //@ts-ignore
  const isDisabled = !files.cvFile?.base64Content;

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

  const cvFile = useRef(null);

  const resetFormRef = React.useRef<any>(null);

  const handleRemove = (nameToRemove: string): void => {
    setFiles((prevFiles) => ({
      ...prevFiles,
      [nameToRemove]: {},
    }));
  };

  const { mutate, isLoading } = useSendCvMessage({
    onSuccess: (res: any) => {
      if (resetFormRef.current) {
        resetFormRef.current();
      }
      setFiles({
        cvFile: {},
      });

      toaster.create({
        title: "Completed!!🎉",
        type: "success",
        description:
          res?.message || "We've received your cv and will respond soon.",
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

  const handleSubmit = async (values: any, { resetForm }: any) => {
    const uploadedBy = values?.name || "system";
    const formattedValues = {
      ...values,
      //@ts-ignore
      cvFile: files.cvFile?.base64Content
        ? {
            //@ts-ignore
            documentName: files.cvFile.documentName,
            //@ts-ignore
            documentExtension: files.cvFile.documentExtension,
            //@ts-ignore
            base64Content: files.cvFile.base64Content,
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
      pt={{ base: 10, md: 20, xl: "100px" }}
      pb={{ base: 10, md: 20, xl: "50px" }}
      id="opportunities"
    >
      <Container maxW="1350px" px={{ base: "10px", md: "15px", xl: "0px" }}>
        <VStack gap="48px">
          {/* Header */}
          <Flex
            flexDir="column"
            justify={{ base: "flex-start", md: "center", xl: "center" }}
            align={{ base: "flex-start", md: "center", xl: "center" }}
            gap={4}
          >
            <Heading
              fontWeight={700}
              fontSize={{ base: "28px", md: "32px", xl: "36px" }}
              lineHeight="40px"
              color="#111827"
              textAlign={{ base: "left", md: "center", xl: "center" }}
            >
              Job Opportunity
            </Heading>
            <Text
              textAlign={{ base: "left", md: "center", xl: "center" }}
              fontWeight={400}
              fontSize="18px"
              lineHeight="28px"
              maxW={{ xl: "650px" }}
              color="#4B5563"
            >
              We're always looking out for new talent. Please send your name, a
              short bio, and upload your CV.
            </Text>
          </Flex>

          {/* Opportunities list OR empty state */}
          {opportunities?.length === 0 ? (
            <Box
              maxW="full"
              mx="auto"
              p={4}
              borderWidth="1px"
              borderRadius="xl"
              boxShadow="lg"
              bg="gray.50"
            >
              <VStack gap={4}>
                <Text
                  fontSize="2xl"
                  fontWeight="bold"
                  color="gray.700"
                  textAlign="center"
                >
                  🚀 No Open Roles Right Now
                </Text>
                <Text fontSize="lg" color="gray.600" textAlign="center">
                  We&apos;re <b>not hiring</b> at the moment — stay tuned for{" "}
                  <b>future opportunities</b>.
                </Text>
              </VStack>
            </Box>
          ) : (
            <SimpleGrid
              columns={{ base: 1, md: 1 }}
              gap="15px"
              maxW="900px"
              w="full"
            >
              {opportunities?.map((opp) => (
                <Box
                  key={opp.id}
                  p={6}
                  borderWidth="1px"
                  borderRadius="12px"
                  borderColor="gray.200"
                  bg="white"
                  _hover={{ boxShadow: "md" }}
                  transition="box-shadow 0.2s"
                >
                  {/* Header with title and date */}
                  <Flex justify="space-between" align="start" mb={3}>
                    <Heading
                      fontSize="xl"
                      fontWeight="600"
                      color="gray.700"
                      flex="1"
                    >
                      {opp.title}
                    </Heading>
                    <Text
                      fontSize="sm"
                      color="gray.500"
                      whiteSpace="nowrap"
                      ml={4}
                    >
                      {formatPostedDate(opp.postedDate)}
                    </Text>
                  </Flex>

                  {/* Badges row */}
                  <Flex gap={2} mb={3} flexWrap="wrap">
                    {opp.workType && (
                      <Badge
                        px={3}
                        py={1}
                        borderRadius="md"
                        bg="gray.200"
                        color="gray.800"
                        fontWeight="500"
                        fontSize="sm"
                      >
                        {opp.workType}
                      </Badge>
                    )}
                    {opp.employmentType && (
                      <Badge
                        px={3}
                        py={1}
                        borderRadius="md"
                        bg="gray.200"
                        color="gray.800"
                        fontWeight="500"
                        fontSize="sm"
                      >
                        {opp.employmentType}
                      </Badge>
                    )}
                    {opp.classification && (
                      <Badge
                        px={3}
                        py={1}
                        borderRadius="md"
                        bg="gray.200"
                        color="gray.800"
                        fontWeight="500"
                        fontSize="sm"
                      >
                        {opp.classification}
                      </Badge>
                    )}
                  </Flex>

                  {/* Location */}
                  {opp.location && (
                    <Flex align="center" gap={2} mb={3}>
                      <Icon
                        as={MdOutlineLocationOn}
                        color="gray.500"
                        boxSize={4}
                      />
                      <Text fontSize="sm" color="gray.600">
                        {opp.location}
                      </Text>
                    </Flex>
                  )}

                  {/* Description */}
                  <Text fontSize="sm" color="gray.700" lineHeight="1.6">
                    {opp.description}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>
          )}

          {/* Show form only if opportunities exist */}
          {opportunities.length > 0 && (
            <Box
              maxW="900px"
              w="full"
              mx="auto"
              p={{ base: 4, md: 8 }}
              bg="#fff"
              borderRadius="16px"
              boxShadow="md"
            >
              <Formik
                initialValues={jobOpportunityValues}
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
                }) => (
                  <Form>
                    <Grid templateColumns="1fr" gap={6}>
                      {/* Subject */}
                      <GridItem>
                        <Fields
                          title="Subject"
                          placeholder="Enter the title of position applied "
                          inputFeild
                          type="text"
                          name="subject"
                          value={values.subject}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.subject && errors.subject}
                        />
                      </GridItem>

                      {/* Name */}
                      <GridItem>
                        <Fields
                          title="Name"
                          placeholder="Your company name"
                          inputFeild
                          type="text"
                          name="name"
                          value={values.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.name && errors.name}
                        />
                      </GridItem>

                      {/* Email */}

                      <GridItem>
                        <Fields
                          title="Email"
                          placeholder="Your email address"
                          inputFeild
                          type="text"
                          name="email"
                          value={values.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.email && errors.email}
                        />
                      </GridItem>

                      {/* Short Bio */}
                      <GridItem>
                        <Fields
                          title="Short Bio *"
                          placeholder="Please write a short bio about yourself"
                          textarea
                          required
                          charLimit={500}
                          name="bio"
                          value={values.bio}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.bio && errors.bio}
                        />
                      </GridItem>

                      {/* CV Upload */}
                      <GridItem>
                        <Upload
                          height="60px"
                          label="Attach CV"
                          id="cvFile"
                          ref={cvFile}
                          onClick={() => handleRemove("cvFile")}
                          onChange={(e) =>
                            handleUploadChange(e, {
                              name: "cvFile",
                            })
                          }
                          //@ts-ignore
                          name={files?.cvFile?.documentName}
                        />
                      </GridItem>
                    </Grid>

                    {/* Submit Button */}
                    <Box textAlign="center" mt={8}>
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
                      >
                        Upload CV
                      </Button>
                    </Box>
                  </Form>
                )}
              </Formik>
            </Box>
          )}
        </VStack>
      </Container>
    </Box>
  );
};

export default JobOpportunity;
