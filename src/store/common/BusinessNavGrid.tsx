import {
  Box,
  Flex,
  Center,
  Heading,
  Text,
  Button,
  Image,
  useMediaQuery,
} from "@chakra-ui/react";
import React from "react";
import { TbMessageDown } from "react-icons/tb";
import { headers } from "./constants";
import { useRouter } from "next/navigation";

const NavCard = ({
  icon,
  name,
  details,
  onClick,
  imageVariant,
  width,
  height,
}: any) => {
  const router = useRouter();
  // @ts-ignore
  const [croped] = useMediaQuery("(max-width: 1024px)");

  if (imageVariant) {
    return (
      <Flex
        flexDir="column"
        onClick={onClick}
        w={croped ? "300px" : "380px"}
        h="100%"
        p="20px"
      >
        <Center
          fontSize="28px"
          bg="#DBEAFE"
          w="40px"
          h="40px"
          borderRadius="full"
          p="8px"
          mb={2}
        >
          <TbMessageDown size="20px" color="#2563EB" />
        </Center>

        <Heading fontSize="16.5px" fontWeight={700} color="#001A32">
          Get in Touch
        </Heading>

        <Text
          fontSize="9px"
          fontWeight={400}
          lineHeight="9.6px"
          color="#003B73"
          mb="12px"
        >
          We'd love to hear from you. Whether you have questions about our
          services, career opportunities, or partnership possibilities, our team
          is here to help.
        </Text>

        <Button
          bg="#003B73"
          borderRadius="4.2px"
          w="90.7px"
          h="20.3px"
          fontWeight={700}
          fontSize="7.52px"
          lineHeight="10.6px"
          color="#fff"
          mb="10px"
          onClick={() => router.push("/contact-us#contact-form")}
        >
          Send Us a Message
        </Button>

        <Image
          src="/images/career/grid6opt.jpg"
          w="full"
          h="full"
          objectFit="cover"
          objectPosition="top"
        />
      </Flex>
    );
  }

  return (
    <Flex
      flexDir="column"
      onClick={onClick}
      w={width}
      h={height}
      p="20px"
      bg="#fff"
      borderRadius="9px"
      boxShadow="md"
      cursor="pointer"
      _hover={{
        transform: "scale(1.05)",
        bg: "#abaeb2ff",
      }}
      transition="0.3s"
    >
      <Center
        fontSize="28px"
        bg="#DBEAFE"
        w="40px"
        h="40px"
        borderRadius="full"
        p="8px"
        mb={2}
      >
        {icon}
      </Center>

      <Heading fontSize="16px" fontWeight={700} color="#001A32">
        {name}
      </Heading>

      <Text
        fontSize="13.73px"
        fontWeight={500}
        lineHeight="20px"
        color="#263238"
        mb="12px"
      >
        {details}
      </Text>

      <Text
        mt="auto"
        fontSize="9px"
        fontWeight="600"
        color="#004A90"
        lineHeight="14.5px"
      >
        Explore Service
      </Text>
    </Flex>
  );
};

const BusinessNavGrid = ({ onNavigate, width, height }: any) => {
  const businesses = headers[1]; // Businesses section
  const sub = businesses?.sub ?? []; // default empty array if undefined

  return (
    <Flex
      w="full"
      px="20px"
      py="40px"
      align="stretch"
      justify="center"
      gap="15px"
    >
      <Flex flex="1" flexDir="column" gap="15px">
        <Flex gap="15px" justify="center">
          {sub.slice(0, 2).map((item: any, idx) => (
            <NavCard
              key={idx}
              name={item.name}
              icon={item.icon}
              details={item.details}
              onClick={() => onNavigate(businesses, item)}
              width={width}
              height={height}
            />
          ))}
        </Flex>

        <Flex gap="15px" justify="center">
          {sub.slice(2, 4).map((item: any, idx) => (
            <NavCard
              key={idx + 2}
              name={item.name}
              icon={item.icon}
              details={item.details}
              onClick={() => onNavigate(businesses, item)}
              width={width}
              height={height}
            />
          ))}
        </Flex>
      </Flex>

      {/* right column */}
      <Flex
        flex="1"
        justify="center"
        bg="#fff"
        borderRadius="9px"
        _hover={{
          transform: "scale(1.05)",
          bg: "#abaeb2ff",
        }}
        transition="0.3s"
        boxShadow="md"
        cursor="pointer"
      >
        <NavCard imageVariant />
      </Flex>
    </Flex>
  );
};

export default BusinessNavGrid;
