import {
  Box,
  Heading,
  Text,
  Badge,
  HStack,
  VStack,
  Grid,
  useBreakpointValue,
} from "@chakra-ui/react";

const ITEMS = [
  {
    title: "Frontend WordPress Developer",
    company: "American Software",
    period: "2024 — Present",
    desc:
      "Build and customize responsive WordPress themes. Translate Figma to fast, accessible websites with Core Web Vitals & SEO in mind.",
  },
  {
    title: "Full-Stack Developer",
    company: "Route",
    period: "2023 — 2024",
    desc:
      "React/Next.js & Tailwind on the frontend; Node.js/Express + MongoDB on the backend. Dashboards, APIs and CI/CD pipelines.",
  },
  {
    title: "Coding Instructor",
    company: "iSchool",
    period: "2022 — 2023",
    desc:
      "Taught Scratch, HTML, CSS, and JavaScript. Designed practical projects and mentored students.",
  },
];

function Card({ title, company, period, desc }) {
  return (
    <Box
      bg="rgba(13,16,44,.65)"
      border="1px solid rgba(72,187,255,.30)"
      boxShadow="0 0 0 1px rgba(27,189,255,.12) inset"
      borderRadius="16px"
      p={{ base: 4, md: 5 }}
      transition="transform .25s ease"
      _hover={{ transform: "translateY(-2px)" }}
    >
      <HStack spacing={3} mb={2} wrap="wrap">
        <Badge
          bgGradient="linear(to-r, #D946EF, #A8309B)"
          color="white"
          fontWeight="bold"
          borderRadius="10px"
          px={2.5}
          py={0.5}
        >
          {period}
        </Badge>
        <Text color="cyan.200" fontWeight="semibold">
          {company}
        </Text>
      </HStack>
      <Heading as="h3" fontSize={{ base: "lg", md: "xl" }} color="white" mb={2}>
        {title}
      </Heading>
      <Text color="gray.300" lineHeight="tall">{desc}</Text>
    </Box>
  );
}

export default function ExperienceSection() {
  const isMobile = useBreakpointValue({ base: true, md: false });

  return (
    <Box id="experience" bg="#0B0C2A" py={{ base: 16, md: 24 }} px={{ base: 4, md: 6 }}>
      <Box maxW="1100px" mx="auto" position="relative">
        {/* خط مركزي ثابت للدسكتوب */}
        <Box
          display={{ base: "none", md: "block" }}
          position="absolute"
          left="50%"
          top="0"
          transform="translateX(-50%)"
          w="6px"
          h="100%"
          bg="linear-gradient(180deg, #D946EF, #A8309B, #1BBDFF)"
          borderRadius="full"
          opacity={0.35}
        />

        <Heading
          textAlign="center"
          fontSize={{ base: "2xl", md: "3xl" }}
          mb={{ base: 10, md: 14 }}
          bgGradient="linear(to-r, #D946EF, #A8309B, #1BBDFF)"
          bgClip="text"
          letterSpacing="wide"
        >
          My Experience
        </Heading>

        <VStack spacing={{ base: 8, md: 10 }} align="stretch">
          {ITEMS.map((item, i) => {
            const leftSide = i % 2 === 0; // تناوب
            return (
              <Box key={i} position="relative">
                {/* نقطة الصف على الخط */}
                <Box
                  display={{ base: "none", md: "block" }}
                  position="absolute"
                  left="50%"
                  top="50%"
                  transform="translate(-50%, -50%)"
                  w="16px"
                  h="16px"
                  bg="white"
                  borderRadius="full"
                  boxShadow="0 0 0 6px rgba(27,189,255,.20), 0 0 18px rgba(217,70,239,.55)"
                />

                {/* Grid: موبايل عمود واحد / ديسكتوب عمودين */}
                <Grid
                  templateColumns={isMobile ? "1fr" : "1fr 1fr"}
                  gap={{ base: 4, md: 8 }}
                  alignItems="center"
                  // ارتفاع كفاية عشان النقطة تتوسط الصف
                  minH={{ base: "auto", md: "160px" }}
                >
                  {/* يسار أو يمين حسب الترتيب */}
                  {!isMobile && leftSide ? <Card {...item} /> : <Box />}
                  {isMobile ? <Card {...item} /> : !leftSide ? <Card {...item} /> : <Box />}
                </Grid>
              </Box>
            );
          })}
        </VStack>
      </Box>
    </Box>
  );
}
