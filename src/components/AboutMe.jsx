// AboutMe.jsx — نسخة محسّنة ومتناسقة مع ألوان البراند
import {
  Box,
  Heading,
  Text,
  Container,
  VStack,
  HStack,
  Icon,
  SimpleGrid,
  Tag,
  Divider,
} from "@chakra-ui/react";
import { FiZap, FiTarget, FiAward } from "react-icons/fi";

const BRAND_GRADIENT = "linear(to-r, #D946EF, #A8309B, #1BBDFF)";

export default function AboutMe() {
  return (
    <Box
      id="about"
      as="section"
      bg="#0B0C2A"
      py={{ base: 16, md: 24 }}
      px={{ base: 4, md: 6 }}
      scrollMarginTop={{ base: "72px", md: "88px" }}
    >
      <Container maxW="6xl">
        <Box
          border="1px solid rgba(72,187,255,0.35)"
          boxShadow="0 0 0 1px rgba(27,189,255,0.12) inset"
          bg="rgba(13,16,44,0.6)"
          borderRadius="18px"
          px={{ base: 5, md: 8 }}
          py={{ base: 6, md: 10 }}
        >
          {/* العنوان */}
          <VStack spacing={3} align="center" mb={{ base: 8, md: 10 }}>
            <Heading
              as="h2"
              fontSize={{ base: "2xl", md: "3xl" }}
              bgGradient={BRAND_GRADIENT}
              bgClip="text"
              letterSpacing="wide"
              textAlign="center"
            >
              My Journey
            </Heading>
            <Box h="2px" w="80px" bgGradient={BRAND_GRADIENT} borderRadius="full" opacity={0.7} />
          </VStack>

          {/* المحتوى: عمودين من md */}
          <SimpleGrid columns={{ base: 1, md: 5 }} gap={{ base: 6, md: 8 }} alignItems="start">
            {/* النص الأساسي */}
            <VStack align="start" spacing={4} gridColumn={{ base: "auto", md: "span 3" }}>
              <Text color="gray.300" fontSize={{ base: "lg", md: "xl" }} lineHeight="tall">
                My journey began with a passion for coding and bringing creative ideas to life on the web.
                Over time, that passion turned into a commitment to building{" "}
                <Text as="span" fontWeight="semibold" bgGradient={BRAND_GRADIENT} bgClip="text">
                  modern, responsive, and user-friendly
                </Text>{" "}
                websites. I specialize in{" "}
                <Text as="span" fontWeight="semibold" color="cyan.300">
                  frontend development
                </Text>
                , crafting experiences that are fast, accessible, and optimized for performance.
              </Text>

              <Text color="gray.300" fontSize={{ base: "lg", md: "xl" }} lineHeight="tall">
                I turn complex problems into simple, elegant solutions using clean code and the latest
                technologies. Beyond coding, I’m always exploring frameworks, studying user behavior,
                and pushing what web experiences can do.
              </Text>

              {/* شِبّات قصيرة للهوية */}
              <HStack spacing={2} pt={1} wrap="wrap">
                <Tag bg="rgba(255,255,255,0.06)" border="1px solid rgba(255,255,255,0.08)" color="white" borderRadius="10px">
                  Frontend Dev
                </Tag>
                <Tag bg="rgba(255,255,255,0.06)" border="1px solid rgba(255,255,255,0.08)" color="white" borderRadius="10px">
                  WordPress Expert
                </Tag>
                <Tag bg="rgba(255,255,255,0.06)" border="1px solid rgba(255,255,255,0.08)" color="white" borderRadius="10px">
                  Performance & SEO
                </Tag>
              </HStack>
            </VStack>

            {/* عمود جانبي: Quick facts */}
            <VStack
              spacing={4}
              align="stretch"
              gridColumn={{ base: "auto", md: "span 2" }}
              border="1px solid rgba(72,187,255,0.25)"
              borderRadius="14px"
              p={{ base: 4, md: 5 }}
              bg="rgba(255,255,255,0.03)"
            >
              <Text fontWeight="semibold" color="white">
                Quick facts
              </Text>
              <Divider borderColor="rgba(255,255,255,0.08)" />

              <HStack spacing={3} align="flex-start">
                <Icon as={FiZap} color="cyan.300" boxSize={5} mt={1} />
                <Text color="gray.300">
                  <Text as="span" color="white" fontWeight="semibold">3+ years</Text> building interfaces and
                  optimizing Core Web Vitals.
                </Text>
              </HStack>

              <HStack spacing={3} align="flex-start">
                <Icon as={FiTarget} color="cyan.300" boxSize={5} mt={1} />
                <Text color="gray.300">
                  Focused on <Text as="span" color="white" fontWeight="semibold">performance, accessibility,</Text> and clean DX.
                </Text>
              </HStack>

              <HStack spacing={3} align="flex-start">
                <Icon as={FiAward} color="cyan.300" boxSize={5} mt={1} />
                <Text color="gray.300">
                  Delivered <Text as="span" color="white" fontWeight="semibold">30+ projects</Text> for startups and SMEs.
                </Text>
              </HStack>
            </VStack>
          </SimpleGrid>
        </Box>
      </Container>
    </Box>
  );
}
