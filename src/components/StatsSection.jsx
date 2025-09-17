import { Box, Flex, Text, usePrefersReducedMotion } from "@chakra-ui/react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const BRAND_GRADIENT = "linear(to-r, #D946EF, #A8309B, #1BBDFF)";

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });
  const prefersReducedMotion = usePrefersReducedMotion();

  const stats = [
    { value: 30, label: "Projects Complete", suffix: "+" },
    { value: 10, label: "Happy Clients", suffix: "+" },
    { value: 3,  label: "Years Experience", suffix: "+" },
  ];

  return (
    <Box as="section" ref={ref} bg="#0B0C2A" py={{ base: 14, md: 20 }} px={{ base: 4, md: 6 }}>
      <Box
        maxW="1000px"
        mx="auto"
        border="1px solid rgba(72,187,255,0.35)"
        boxShadow="0 0 0 1px rgba(27,189,255,0.12) inset"
        bg="rgba(13,16,44,0.6)"
        borderRadius="18px"
        px={{ base: 5, md: 8 }}
        py={{ base: 6, md: 8 }}
      >
        <Flex
          justify="space-between"
          align="stretch"
          gap={{ base: 8, md: 0 }}
          direction={{ base: "column", md: "row" }}
          textAlign="center"
          color="white"
        >
          {stats.map((stat, i) => (
            <Box
              key={i}
              flex="1"
              px={{ base: 0, md: 6 }}
              position="relative"
              // فواصل رفيعة بين العناصر على الدِسكتوب
              _after={{
                content: i < stats.length - 1 ? '""' : "none",
                position: "absolute",
                right: 0,
                top: "18%",
                bottom: "18%",
                width: "1px",
                bg: "linear-gradient(180deg, rgba(217,70,239,.6), rgba(168,48,155,.6), rgba(27,189,255,.6))",
                display: { base: "none", md: "block" },
                opacity: 0.5,
              }}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView || prefersReducedMotion ? "none" : "translateY(6px)",
                transition: "opacity .45s ease, transform .45s ease",
                transitionDelay: `${i * 80}ms`,
              }}
            >
              <Text
                fontSize={{ base: "3xl", md: "5xl" }}
                fontWeight="extrabold"
                lineHeight="1.05"
                bgGradient={BRAND_GRADIENT}
                bgClip="text"
                letterSpacing="-0.02em"
              >
                {inView && !prefersReducedMotion ? (
                  <>
                    <CountUp
                      end={stat.value}
                      duration={1.4}
                      separator=","
                    />
                    {stat.suffix ?? ""}
                  </>
                ) : (
                  <>
                    {stat.value}
                    {stat.suffix ?? ""}
                  </>
                )}
              </Text>

              <Text
                mt={2}
                fontSize={{ base: "sm", md: "md" }}
                fontWeight="semibold"
                textTransform="uppercase"
                letterSpacing="wider"
                color="gray.200"
              >
                {stat.label}
              </Text>
            </Box>
          ))}
        </Flex>
      </Box>
    </Box>
  );
}
