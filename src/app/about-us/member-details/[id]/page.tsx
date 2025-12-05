// @ts-nocheck

import React from "react";
import { Box, Container, Flex, Heading, Image, Text } from "@chakra-ui/react";
import { teamData } from "@/store/common/constants";
import { Metadata } from "next";
import Script from "next/script";
import { leadershipMetadata } from "@/store/common/constants";

// Flatten team data once
const allMembers = teamData.flatMap((group) => group.members);

// Generate static params for dynamic routes
export async function generateStaticParams(): Promise<{ id: string }[]> {
  return allMembers.map((member) => ({
    id: member.id.toString(),
  }));
}

// Helper function to get metadata by leader ID
function getLeaderMetadata(leaderId) {
  return leadershipMetadata[leaderId] || null;
}

// Helper function to generate meta tags for a leader
function generateMetaTags(leaderId) {
  const leader = getLeaderMetadata(leaderId);
  
  if (!leader) {
    console.error(`Leader with ID ${leaderId} not found`);
    return null;
  }

  return {
    title: `${leader.name} – ${leader.title} | Transalliance Group`,
    description: leader.description,
    canonical: leader.canonicalUrl,
    ogType: "profile",
    ogTitle: `${leader.name} – ${leader.title} | Transalliance Group`,
    ogDescription: leader.shortDescription,
    ogImage: leader.image,
    twitterCard: "summary_large_image",
    twitterTitle: `${leader.name} – ${leader.title} | Transalliance Group`,
    twitterDescription: leader.shortDescription,
    twitterImage: leader.image
  };
}


// Dynamic Metadata
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const member = allMembers.find((m) => m.id.toString() === params.id);

  if (!member) {
    return {
      title: "Member Not Found | Transalliance Holdings",
      description: "The requested team member does not exist.",
    };
  }

  // Get metadata from the centralized metadata object
  const memberMetadata = getLeaderMetadata(member.id);

  if (!memberMetadata) {
    // Fallback to basic member data if metadata not found
    return {
      title: `${member.name} – ${member.title} | Transalliance Holdings`,
      description: `Meet ${member.name}, ${member.title} at Transalliance Holdings. ${member.description}`,
      alternates: {
        canonical: `https://transalliance.ng/about-us/member-details/${member.id}`,
      },
      openGraph: {
        type: "profile",
        url: `https://transalliance.ng/about-us/member-details/${member.id}`,
        title: `${member.name} – ${member.title} | Transalliance Holdings`,
        description: member.description,
        images: [member.img],
      },
      twitter: {
        card: "summary_large_image",
        title: `${member.name} – ${member.title} | Transalliance Holdings`,
        description: member.description,
        images: [member.img],
      },
    };
  }

  // Use centralized metadata
  return {
    title: `${memberMetadata.name} – ${memberMetadata.title} | Transalliance Holdings`,
    description: memberMetadata.description,
    alternates: {
      canonical: memberMetadata.canonicalUrl.replace(
        "transalliancegroup.com",
        "transalliance.ng"
      ),
    },
    openGraph: {
      type: "profile",
      url: memberMetadata.canonicalUrl.replace(
        "transalliancegroup.com",
        "transalliance.ng"
      ),
      title: `${memberMetadata.name} – ${memberMetadata.title} | Transalliance Holdings`,
      description: memberMetadata.shortDescription,
      images: [memberMetadata.image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${memberMetadata.name} – ${memberMetadata.title} | Transalliance Holdings`,
      description: memberMetadata.shortDescription,
      images: [memberMetadata.image],
    },
  };
}

// Page Component
const MemberDetailsPage = ({ params }: PageProps) => {
  const member = allMembers.find((m) => m.id.toString() === params.id);

  if (!member) {
    return <div>Member not found</div>;
  }

  const memberMetadata = getLeaderMetadata(member.id);

  return (
    <>
      {/* JSON-LD Schema */}
      <Script id="member-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: member.name,
          jobTitle: member.title,
          worksFor: {
            "@type": "Organization",
            name: "Transalliance Holdings",
            url: "https://transalliance.ng",
          },
          url: `https://transalliance.ng/about-us/member-details/${member.id}`,
          image: member.img,
          description: memberMetadata?.description || member.description,
          ...(memberMetadata?.education && {
            alumniOf: memberMetadata.education.map((edu) => ({
              "@type": "EducationalOrganization",
              name: edu,
            })),
          }),
          ...(memberMetadata?.certifications && {
            hasCredential: memberMetadata.certifications,
          }),
          ...(memberMetadata?.socialLinks && {
            sameAs: Object.values(memberMetadata.socialLinks).filter(
              (link) => typeof link === "string"
            ),
          }),
        })}
      </Script>

      {/* Google Analytics */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-4YJRDPYNMG"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-4YJRDPYNMG');
        `}
      </Script>

      <Box className="full_width">
        <Container
          maxW="1350px"
          px={{ base: "10px", md: "15px", xl: "0px" }}
          py={10}
          mt={{ base: "60px", md: "", lg: "", xl: "80px" }}
        >
          <Box>
            <Flex
              direction={{ base: "column", md: "row" }}
              gap={{ base: 6, md: 12, xl: "45px" }}
              align={{ base: "center", md: "flex-start" }}
            >
              {/* Profile Image */}
              <Image
                src={member.img}
                alt={member.name}
                borderRadius="md"
                objectFit="cover"
                objectPosition="top"
                w={{ base: "100%", md: "300px", xl: "full" }}
                h={{ base: "auto", md: "350px", xl: "584px" }}
              />

              {/* Member Info */}
              <Box h={{ base: "auto", md: "350px", xl: "584px" }} w="100%">
                <Flex
                  flexDir="column"
                  justify="flex-end"
                  align="flex-end"
                  gap={3}
                  w={{ base: "100%", md: "300px", xl: "601px" }}
                  h={{ base: "auto", md: "350px", xl: "584px" }}
                >
                  <Box
                    color="#001A32"
                    w="100%"
                    mb={{ base: "20px", md: "", xl: "20px" }}
                  >
                    <Heading
                      fontSize={{ base: "24px", md: "32px", xl: "53px" }}
                      fontWeight={500}
                    >
                      {member.name}
                    </Heading>
                    <Text
                      fontWeight={500}
                      fontSize={{ base: "18px", md: "20px", xl: "38px" }}
                    >
                      {member.title}
                    </Text>
                  </Box>
                </Flex>
              </Box>
            </Flex>

            <Flex
              flexDir="column"
              gap={4}
              align="flex-start"
              mt={{ base: 0, md: 8, xl: 10 }}
            >
              <Text
                textAlign={{ base: "left", md: "justify" }}
                fontSize={{ base: "18px", md: "20px", xl: "22px" }}
                fontWeight={500}
                lineHeight="120%"
                color="#001A32"
                dangerouslySetInnerHTML={{ __html: member.description }}
              />
            </Flex>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default MemberDetailsPage;
