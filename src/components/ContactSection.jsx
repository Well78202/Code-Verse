// ContactSection.jsx — ألوان البراند + أيقونات السوشيال بألوانها الحقيقية + WhatsApp + Facebook
import {
  Box, Heading, Text, HStack, VStack, Input, Textarea, Button, SimpleGrid,
  Icon, Link as ChakraLink, FormControl, FormLabel, InputGroup, InputLeftElement, Divider,
} from "@chakra-ui/react";
import { FiMail, FiPhone, FiGithub, FiSend, FiUser, FiMessageCircle, FiLinkedin } from "react-icons/fi";
import { FaWhatsapp, FaFacebook } from "react-icons/fa";

const BRAND_GRADIENT = "linear(to-r, #D946EF, #A8309B, #1BBDFF)";
const ACCENT = "#1BBDFF";

const Panel = ({ children }) => (
  <Box
    borderRadius="16px"
    p={{ base: 5, md: 6 }}
    bg="rgba(13,16,44,0.72)"
    border="1px solid rgba(27,189,255,0.22)"
    boxShadow="0 0 0 1px rgba(27,189,255,0.08) inset"
  >
    {children}
  </Box>
);

const SocialIcon = ({ href, icon, label, color }) => (
  <ChakraLink href={href} isExternal>
    <HStack
      spacing={2}
      px={3.5}
      py={2}
      borderRadius="full"
      border={`1px solid ${color}60`}
      _hover={{ bg: `${color}15`, transform: "translateY(-2px)" }}
      transition="all .2s ease"
    >
      <Icon as={icon} color={color} />
      <Text fontSize="sm" color="white">{label}</Text>
    </HStack>
  </ChakraLink>
);

export default function ContactSection() {
  return (
    <Box id="contact" as="section" py={{ base: 16, md: 24 }} px={{ base: 4, md: 6 }} bg="#0B0C2A">
      <Box maxW="1100px" mx="auto">
        {/* العنوان */}
        <VStack spacing={2} mb={{ base: 10, md: 14 }}>
          <Heading
            textAlign="center"
            fontSize={{ base: "2xl", md: "3xl" }}
            bgGradient={BRAND_GRADIENT}
            bgClip="text"
            letterSpacing="wide"
          >
            Let’s Work Together
          </Heading>
          <Text color="gray.400" textAlign="center" maxW="700px">
            Tell me about your project — I usually reply the same day.
          </Text>
        </VStack>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 8, md: 10 }}>
          {/* العمود الأيسر: معلومات التواصل */}
          <Panel>
            <VStack align="start" spacing={6}>
              <Box>
                <Text fontWeight="bold" fontSize="xl" bgGradient={BRAND_GRADIENT} bgClip="text" mb={3}>
                  Contact me
                </Text>

                <VStack align="start" spacing={4}>
                  <HStack spacing={3}>
                    <Box p={2} borderRadius="12px" bg="rgba(255,255,255,0.06)" border="1px solid rgba(255,255,255,0.08)">
                      <Icon as={FiMail} color={ACCENT} />
                    </Box>
                    <VStack spacing={0} align="start">
                      <Text color="white" fontWeight="semibold">Email</Text>
                      <ChakraLink href="mailto:ahmed.walid78202@gmail.com" color="gray.300" _hover={{ color: ACCENT }}>
                        ahmed.walid78202@gmail.com
                      </ChakraLink>
                    </VStack>
                  </HStack>

                  <HStack spacing={3}>
                    <Box p={2} borderRadius="12px" bg="rgba(255,255,255,0.06)" border="1px solid rgba(255,255,255,0.08)">
                      <Icon as={FiPhone} color={ACCENT} />
                    </Box>
                    <VStack spacing={0} align="start">
                      <Text color="white" fontWeight="semibold">Phone</Text>
                      <ChakraLink href="tel:01149152363" color="gray.300" _hover={{ color: ACCENT }}>
                        01149152363
                      </ChakraLink>
                    </VStack>
                  </HStack>
                </VStack>
              </Box>

              <Divider borderColor="rgba(255,255,255,0.08)" />

              <Box>
                <Text fontWeight="bold" color="white" mb={3}>
                  Also reachable via:
                </Text>
                <HStack spacing={3} wrap="wrap">
                  <SocialIcon href="https://wa.me/201149152363" icon={FaWhatsapp} label="WhatsApp" color="#25D366" />
                  <SocialIcon href="https://www.facebook.com/share/1BTmFnzkb2/" icon={FaFacebook} label="Facebook" color="#1877F2" />
                  <SocialIcon href="https://github.com/Well78202" icon={FiGithub} label="GitHub" color="#999999" />
                  <SocialIcon href="https://linkedin.com/in/ahmed-walid-a611b9242/" icon={FiLinkedin} label="LinkedIn" color="#0A66C2" />
                </HStack>
              </Box>
            </VStack>
          </Panel>

          {/* العمود الأيمن: الفورم */}
          <Panel>
            <VStack as="form" spacing={5} align="stretch">
              <FormControl isRequired>
                <FormLabel color="gray.300">Name</FormLabel>
                <InputGroup>
                  <InputLeftElement pointerEvents="none">
                    <Icon as={FiUser} color="gray.400" />
                  </InputLeftElement>
                  <Input
                    placeholder="Your full name"
                    bg="rgba(255,255,255,0.04)"
                    border="1px solid rgba(255,255,255,0.08)"
                    _focus={{ borderColor: ACCENT, boxShadow: `0 0 0 3px ${ACCENT}40`, bg: "rgba(255,255,255,0.06)" }}
                  />
                </InputGroup>
              </FormControl>

              <FormControl isRequired>
                <FormLabel color="gray.300">Email</FormLabel>
                <InputGroup>
                  <InputLeftElement pointerEvents="none">
                    <Icon as={FiMail} color="gray.400" />
                  </InputLeftElement>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    bg="rgba(255,255,255,0.04)"
                    border="1px solid rgba(255,255,255,0.08)"
                    _focus={{ borderColor: ACCENT, boxShadow: `0 0 0 3px ${ACCENT}40`, bg: "rgba(255,255,255,0.06)" }}
                  />
                </InputGroup>
              </FormControl>

<FormControl isRequired>
  <FormLabel color="gray.300">Message</FormLabel>
  <Box position="relative">
    {/* الأيقونة */}
    <Icon
      as={FiMessageCircle}
      color="gray.400"
      position="absolute"
      top="14px"
      left="14px"
      boxSize={5}
      pointerEvents="none"
    />
    <Textarea
      pl="40px"
      rows={5}
      placeholder="Tell me briefly about your project…"
      bg="rgba(255,255,255,0.04)"
      border="1px solid rgba(255,255,255,0.08)"
      _focus={{
        borderColor: ACCENT,
        boxShadow: `0 0 0 3px ${ACCENT}40`,
        bg: "rgba(255,255,255,0.06)",
      }}
    />
  </Box>
</FormControl>


              <Button
                alignSelf="flex-end"
                rightIcon={<FiSend />}
                bgGradient={BRAND_GRADIENT}
                color="white"
                _hover={{ filter: "brightness(1.07)", transform: "translateY(-1px)" }}
              >
                Send
              </Button>
            </VStack>
          </Panel>
        </SimpleGrid>
      </Box>
    </Box>
  );
}
