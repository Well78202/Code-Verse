// SkillsSection.jsx — Skills & Tools محسّن
import {
  Box,
  Heading,
  HStack,
  Icon,
  Text,
  VStack,
  SimpleGrid,
  Tag,
  useToken,
} from "@chakra-ui/react";
import { useInView } from "react-intersection-observer";
import {
  FiCode,
  FiTrendingUp,
  FiTool,
  FiPenTool,
} from "react-icons/fi";
import {
  SiWordpress,
  SiReact,
  SiNextdotjs,
  SiChakraui,
  SiTailwindcss,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiGit,
  SiGithub,
  SiFigma,
} from "react-icons/si";

export default function SkillsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const [cyan400] = useToken("colors", ["cyan.400"]);

  const skills = [
    { icon: FiCode,       label: "Frontend Development",       level: 100 },
    { icon: FiTrendingUp, label: "Performance & Optimization", level: 90  },
    { icon: SiWordpress,  label: "WordPress Expert",           level: 95  },
    { icon: FiTool,       label: "Tools & Workflow",           level: 100 },
    { icon: FiPenTool,    label: "Web Design",                 level: 80  },
  ];

  const tools = [
    { icon: SiReact,       label: "React" },
    { icon: SiNextdotjs,   label: "Next.js" },
    { icon: SiChakraui,    label: "Chakra UI" },
    { icon: SiTailwindcss, label: "Tailwind" },
    { icon: SiTypescript,  label: "TypeScript" },
    { icon: SiJavascript,  label: "JavaScript" },
    { icon: SiHtml5,       label: "HTML5" },
    { icon: SiCss3,        label: "CSS3" },
    { icon: SiGit,         label: "Git" },
    { icon: SiGithub,      label: "GitHub" },
    { icon: SiFigma,       label: "Figma" },
    { icon: SiWordpress,   label: "WordPress" },
  ];

  return (
    <Box
      id="skills"
      as="section"
      ref={ref}
      bg="#0B0C2A"
      py={{ base: 16, md: 24 }}
      px={{ base: 4, md: 6 }}
      scrollMarginTop={{ base: "72px", md: "88px" }}
    >
      <Box
        maxW="1000px"
        mx="auto"
        border="1px solid rgba(72,187,255,0.35)"
        borderRadius="18px"
        p={{ base: 6, md: 8 }}
        bg="rgba(13,16,44,0.6)"
        boxShadow="0 0 0 1px rgba(27,189,255,0.12) inset"
      >
        <Heading
          as="h2"
          fontSize={{ base: "xl", md: "2xl" }}
          mb={{ base: 6, md: 8 }}
          bgGradient="linear(to-r, #D946EF, #A8309B, #1BBDFF)"
          bgClip="text"
          letterSpacing="wider"
        >
          Skills &amp; Tools
        </Heading>

        {/* Skills (Progress) */}
        <VStack spacing={{ base: 5, md: 6 }} align="stretch" mb={{ base: 8, md: 10 }}>
          {skills.map((skill, idx) => (
            <Box
              key={idx}
              style={{
                transition: "transform .5s ease, opacity .5s ease",
                transitionDelay: `${idx * 70}ms`,
                transform: inView ? "none" : "translateY(10px)",
                opacity: inView ? 1 : 0,
              }}
            >
              <HStack justify="space-between" align="center" mb={2}>
                <HStack spacing={3}>
                  <Icon as={skill.icon} boxSize={5} color={cyan400} />
                  <Text color="white" fontWeight="semibold">{skill.label}</Text>
                </HStack>
                <Text color="white" fontWeight="semibold">{skill.level}%</Text>
              </HStack>

              {/* Divider */}
              <Box
                h="2px"
                bg="linear-gradient(90deg, rgba(217,70,239,.9), rgba(168,48,155,.9), rgba(27,189,255,.9))"
                opacity={0.6}
                mb={2}
              />

              {/* Progress Bar */}
              <Box
                h="10px"
                borderRadius="999px"
                bg="rgba(255,255,255,0.08)"
                overflow="hidden"
                position="relative"
              >
                <Box
                  h="100%"
                  w={inView ? `${skill.level}%` : "0%"}
                  transition="width 1.1s cubic-bezier(.2,.8,.2,1)"
                  bg="linear-gradient(90deg, #D946EF, #A8309B, #1BBDFF)"
                />
              </Box>
            </Box>
          ))}
        </VStack>

        {/* Tools (Badges Grid) */}
        <Heading
          as="h3"
          fontSize={{ base: "md", md: "lg" }}
          color="white"
          mb={4}
          opacity={0.9}
        >
          Tools I Use
        </Heading>

        <SimpleGrid
          columns={{ base: 2, sm: 3, md: 4 }}
          spacing={3}
        >
          {tools.map((t, i) => (
            <Tag
              key={i}
              size="lg"
              variant="subtle"
              bg="rgba(255,255,255,0.06)"
              color="white"
              border="1px solid rgba(255,255,255,0.08)"
              borderRadius="12px"
              py={2}
              px={3}
              display="flex"
              alignItems="center"
              gap={2}
              style={{
                transition: "transform .25s ease, background .25s ease",
                transform: inView ? "none" : "translateY(6px)",
                opacity: inView ? 1 : 0.95,
                transitionDelay: `${200 + i * 40}ms`,
              }}
              _hover={{
                transform: "translateY(-2px)",
                bg: "rgba(27,189,255,0.08)",
                borderColor: "rgba(27,189,255,0.35)",
              }}
            >
              <Icon as={t.icon} />
              <Text fontSize="sm">{t.label}</Text>
            </Tag>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}
