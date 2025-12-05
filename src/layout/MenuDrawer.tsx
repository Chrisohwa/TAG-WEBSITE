import React, { useState, useEffect, useRef } from "react";
import { MdClose } from "react-icons/md";
import Drawer from "react-modern-drawer";
import "react-modern-drawer/dist/index.css";
import { Box, Flex, Text } from "@chakra-ui/react";
import { IoIosArrowDown } from "react-icons/io";
import { headers } from "@/store/common/constants";
import { scroller } from "react-scroll";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const MenuDrawer = ({ isOpen, onClose }: any) => {
  const [hoverIndex, setHoverIndex] = useState<any>(null);
  const drawerRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const toggleHoverIndex = (i: any) => {
    setHoverIndex((prev: any) => (prev === i ? null : i));
  };

  const handleNavigation = (dat: any, subItem: any) => {
    const targetPath = subItem.path.toLowerCase();

    const pageRoutes = {
      "about us": "/about-us",
      businesses: "/businesses",
      sustainability: "/sustainability",
      careers: "/careers",
    };

    type PageKey = keyof typeof pageRoutes;

    const key = dat.name.toLowerCase();
    const pageRoute = (
      key in pageRoutes ? pageRoutes[key as PageKey] : undefined
    ) as string | undefined;

    if (pageRoute) {
      if (window.location.pathname !== pageRoute) {
        // Use query or hash instead of `state`
        router.push(`${pageRoute}#${targetPath}`);
      } else {
        scrollToSection(targetPath);
      }
    } else {
      // Fallback navigation
      router.push(targetPath);
    }

    setHoverIndex(null);
    onClose(); // close drawer after navigating
  };

  const scrollToSection = (sectionId: any, retryCount = 5) => {
    const element = document.getElementById(sectionId);
    if (element) {
      scroller.scrollTo(sectionId, {
        duration: 800,
        smooth: "easeInOutQuart",
        offset: -80,
      });
    } else if (retryCount > 0) {
      setTimeout(() => scrollToSection(sectionId, retryCount - 1), 500);
    } else {
      console.warn(`Element with ID ${sectionId} not found.`);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Example: /about-us#team
      const hash = window.location.hash;
      if (hash) {
        const sectionId = hash.replace("#", "");
        scrollToSection(sectionId);
      }
    }
  }, [pathname, searchParams]);

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      // @ts-ignore
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        setHoverIndex(null);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <Drawer
      open={isOpen}
      onClose={onClose}
      direction="top"
      style={{ height: "100vh", background: "#fff", zIndex: 9999 }}
    >
      <Box mt="20px" px="15px" ref={drawerRef}>
        <Flex justifyContent="flex-end">
          <MdClose
            size="24px"
            onClick={onClose}
            style={{ cursor: "pointer" }}
          />
        </Flex>

        {headers.map((item, i) => (
          <Box key={i}>
            <Flex
              align="center"
              px="20px"
              gap="10px"
              py="19px"
              onClick={() => toggleHoverIndex(i)}
              style={{ cursor: "pointer" }}
            >
              <Text
                onClick={(e) => {
                  // if item has a direct path (no sub), navigate and close
                  if (item.path && !item.sub) {
                    e.stopPropagation();
                    router.push(item.path);
                    onClose();
                  }
                }}
                borderBottom={
                  pathname === item?.path ? "3px solid #010725" : ""
                }
              >
                {item.name}
              </Text>

              {item?.sub && <IoIosArrowDown />}
            </Flex>

            {item.sub && hoverIndex === i && (
              <Box p="10px">
                {item.sub.map((subItem, subIndex) => (
                  <Box
                    key={subIndex}
                    onClick={() => handleNavigation(item, subItem)}
                    p="15px"
                    fontWeight={600}
                    style={{ cursor: "pointer" }}
                  >
                    {subItem.name}
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </Drawer>
  );
};

export default MenuDrawer;
