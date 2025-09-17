import {
  Box,
  SimpleGrid,
  VStack,
  Icon,
  Text,
  Heading,
} from "@chakra-ui/react";
import { useInView } from "react-intersection-observer";
import { FaFigma, FaCode, FaWordpress } from "react-icons/fa";
import { MdSpeed } from "react-icons/md";

const BRAND_GRADIENT = "linear(to-r, #D946EF, #A8309B, #1BBDFF)";

const features = [
  {
    icon: FaFigma,
    title: "Custom & Modern design",
    desc: "Building unique, responsive, and user-friendly interfaces that fit any brand identity.",
  },
  {
    icon: FaCode,
    title: "Frontend Excellence",
    desc: "Clean, optimized, and scalable code with the latest frontend technologies.",
  },
  {
    icon: FaWordpress,
    title: "WordPress Expert",
    desc: "Creating and customizing WordPress websites with powerful themes & plugins.",
  },
  {
    icon: MdSpeed,
    title: "Performance & SEO Ready",
    desc: "Fast-loading, secure, and SEO-optimized websites to boost online visibility.",
  },
];

function FeatureCard({ icon, title, desc, delay = 0 }) {
  return (
    <Box
      role="article"
      p={{ base: 5, md: 6 }}
      bg="rgba(13,16,44,0.6)"
      border="1px solid rgba(72,187,255,0.35)"
      borderRadius="16px"
      boxShadow="0 0 0 1px rgba(27,189,255,0.12) inset"
      transition="transform .25s ease, box-shadow .25s ease, border-color .25s ease"
      _hover={{
        transform: "translateY(-4px)",
        borderColor: "rgba(27,189,255,0.55)",
        boxShadow: "0 8px 28px rgba(0,0,0,.35)",
      }}
      style={{
        willChange: "transform",
        transform: `translateY(${delay ? "6px" : "0"})`,
      }}
    >
      <VStack spacing={3} textAlign="center">
        {/* أيقونة داخل قرص */}
        <Box
          w="60px"
          h="60px"
          borderRadius="full"
          display="grid"
          placeItems="center"
          bg="rgba(255,255,255,0.04)"
          border="1px solid rgba(255,255,255,0.08)"
          mb={1}
        >
          <Icon as={icon} boxSize={7} color="cyan.300" />
        </Box>

        <Heading
          fontSize={{ base: "lg", md: "xl" }}
          color="white"
          fontWeight="semibold"
          lineHeight="short"
        >
          {title}
        </Heading>

        <Text color="gray.300" fontSize={{ base: "sm", md: "md" }}>
          {desc}
        </Text>
      </VStack>
    </Box>
  );
}

export default function CardsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <Box
      as="section"
      bg="#0B0C2A"
      py={{ base: 16, md: 24 }}
      px={{ base: 4, md: 6 }}
      ref={ref}
    >
      <Box maxW="900px" mx="auto" mb={{ base: 8, md: 10 }} textAlign="center">
        <Heading
          as="h2"
          fontSize={{ base: "xl", md: "2xl" }}
          bgGradient={BRAND_GRADIENT}
          bgClip="text"
          letterSpacing="wider"
          mb={3}
        >
          What I Bring
        </Heading>
        <Box
          h="2px"
          w="80px"
          mx="auto"
          bgGradient={BRAND_GRADIENT}
          borderRadius="full"
          opacity={0.7}
        />
      </Box>

      <SimpleGrid
        columns={{ base: 1, md: 2 }}
        spacing={{ base: 6, md: 8 }}
        maxW="900px"
        mx="auto"
      >
        {features.map((f, i) => (
          <Box
            key={i}
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateY(10px)",
              transition: "opacity .5s ease, transform .5s ease",
              transitionDelay: `${i * 80}ms`,
            }}
          >
            <FeatureCard {...f} delay={i} />
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}
