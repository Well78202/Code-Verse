// Footer.jsx — يستخدم react-scroll زي الهيدر
import { Box, Text, HStack } from "@chakra-ui/react";
import { Link as ScrollLink } from "react-scroll";

const BRAND_GRADIENT = "linear(to-r, #D946EF, #A8309B, #1BBDFF)";
const OFFSET = -80;

export default function Footer() {
  const links = [
    { label: "Projects", to: "projects" },
    { label: "Skills & Tools", to: "skills" },
    { label: "Contact", to: "contact" },
  ];

  return (
    <Box
      as="footer"
      bg="#0B0C2A"
      color="gray.400"
      py={{ base: 8, md: 10 }}
      textAlign="center"
      borderTop="1px solid rgba(255,255,255,0.08)"
    >
      <HStack spacing={{ base: 6, md: 8 }} justify="center" mb={3} flexWrap="wrap">
        {links.map((l) => (
          <ScrollLink
            key={l.to}
            to={l.to}
            smooth
            duration={500}
            offset={OFFSET}
            style={{ cursor: "pointer" }}
          >
            <Box
              as="span"
              fontWeight="medium"
              transition="all .2s"
              _hover={{ bgGradient: BRAND_GRADIENT, bgClip: "text", color: "transparent" }}
            >
              {l.label}
            </Box>
          </ScrollLink>
        ))}
      </HStack>

      <Text fontSize="sm" color="gray.500">
        © {new Date().getFullYear()}{" "}
        <Box as="span" bgGradient={BRAND_GRADIENT} bgClip="text" fontWeight="semibold">
          Code Verse
        </Box>{" "}
        — All rights reserved.
      </Text>
    </Box>
  );
}
