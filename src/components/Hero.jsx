import {
  Box,
  Flex,
  Image,
  Heading,
  Text,
  Button,
  Stack,
  Container,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { FiDownload } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import heroImg from "/public/assets/hero.jpeg";

export default function Hero() {
  return (
    <Box
      id="hero"
      as="section"
      bg="#0B0C2A"
      color="white"
      minH="100vh"
      display="flex"
      alignItems="center"
      pt="100px" // يبعد تحت الهيدر
    >
      <Container maxW="6xl" px={8}>
        <Flex
          direction={{ base: "column", md: "row" }}
          align="center"
          justify="space-between"
          gap={{ base: 12, md: 20 }}
        >
          {/* Left: text */}
          <Box flex="1" textAlign={{ base: "center", md: "left" }}>
            <Heading
              as="h1"
              fontSize={{ base: "3xl", md: "5xl" }}
              fontWeight="bold"
              lineHeight="shorter"
            >
              Hello, I’m{" "}
              <Text as="span" color="purple.400">
                Ahmed Walid
              </Text>
            </Heading>

            <Heading
              as="h2"
              fontSize={{ base: "2xl", md: "3xl" }}
              fontWeight="semibold"
              bgGradient="linear(to-r, #D946EF, #A8309B, #1BBDFF)"
              bgClip="text"
              mt={3}
            >
              WordPress Expert
            </Heading>

            <Text color="gray.300" mt={6} fontSize="lg" maxW="lg">
              I’m a passionate Frontend Developer dedicated to building interactive
              and responsive web experiences. I bring designs to life with precision,
              ensuring both beauty and functionality in every project.
            </Text>

            {/* Buttons */}
            <Stack
              direction={{ base: "column", sm: "row" }}
              spacing={4}
              mt={8}
              justify={{ base: "center", md: "flex-start" }}
            >
              {/* Download CV */}
              <Button
                as={ChakraLink}
                href="https://drive.google.com/file/d/1AiNS8EQ_J_ts0hBW3COALzkg2gQFAxbk/view?usp=drive_link"  
                isExternal
                leftIcon={<FiDownload />}
                size="lg"
                px={8}
                bgGradient="linear(to-r, #D946EF, #A8309B, #1BBDFF)"
                color="white"
                _hover={{ filter: "brightness(1.07)", transform: "translateY(-1px)" }}
                transition="all 0.25s"
                aria-label="Download CV"
              >
                Download CV
              </Button>

              {/* WhatsApp */}
              <Button
                as={ChakraLink}
                href="https://wa.me/201149152363"
                isExternal
                leftIcon={<FaWhatsapp />}
                size="lg"
                px={8}
                bgGradient="linear(to-r, #25D366, #128C7E)"
                color="white"
                _hover={{ filter: "brightness(1.07)", transform: "translateY(-1px)" }}
                transition="all 0.25s"
                aria-label="Contact via WhatsApp"
              >
                WhatsApp
              </Button>
            </Stack>
          </Box>

          {/* Right: image */}
          <Box flex="1" display="flex" justifyContent="center">
            <Image
              src={heroImg}
              alt="Ahmed Walid"
              borderRadius="full"
              objectFit="cover"
              w={{ base: "260px", md: "380px" }}
              h={{ base: "320px", md: "500px" }}
              boxShadow="2xl"
              _hover={{ transform: "scale(1.02)" }}
              transition="all 0.4s"
              draggable={false}
            />
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}
