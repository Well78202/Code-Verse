// Header.jsx
import {
  Box,
  Flex,
  Image,
  HStack,
  Text,
  IconButton,
  Button,
  Drawer,
  DrawerBody,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
  VStack,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import { Link as ScrollLink, scroller } from "react-scroll";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import logoImg from "/public/assets/logo.png";

export default function Header() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { label: "About me", to: "about" },
    { label: "Skills & Tools", to: "skills" },
    { label: "Experience", to: "experience" },
    { label: "Projects", to: "projects" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const NavItem = ({ item }) => (
    <ScrollLink
      to={item.to}
      smooth
      duration={500}
      offset={-80}
      spy
      onSetActive={() => setActive(item.to)}
      style={{ cursor: "pointer" }}
    >
      <Text
        position="relative"
        fontWeight="medium"
        _hover={{ color: "cyan.300" }}
        color={active === item.to ? "cyan.300" : "white"}
        transition="color .2s ease"
        _after={{
          content: '""',
          position: "absolute",
          left: 0,
          bottom: -6,
          height: "2px",
          width: active === item.to ? "100%" : "0%",
          bg: "cyan.300",
          transition: "width .25s ease",
        }}
        _focusVisible={{ outline: "2px solid", outlineColor: "cyan.400", outlineOffset: "2px" }}
      >
        {item.label}
      </Text>
    </ScrollLink>
  );

  return (
    <Box
      as="nav"
      position="fixed"
      top="0"
      left="0"
      w="100%"
      color="white"
      px={{ base: 4, md: 6 }}
      py={3}
      zIndex={50}
      bg="#0B0C2A"
      sx={{
        backdropFilter: scrolled ? "saturate(140%) blur(8px)" : "none",
        WebkitBackdropFilter: scrolled ? "saturate(140%) blur(8px)" : "none",
      }}
      boxShadow={scrolled ? "sm" : "none"}
      borderBottom={scrolled ? "1px solid rgba(255,255,255,0.06)" : "none"}
    >
      <Flex maxW="1080px" mx="auto" justify="space-between" align="center" gap={4}>
        {/* Logo */}
        <ScrollLink to="hero" smooth duration={500} offset={-80}>
          <Image
            src={logoImg}
            alt="Logo"
            boxSize="56px"
            borderRadius="full"
            cursor="pointer"
            draggable={false}
            loading="eager"
          />
        </ScrollLink>

        {/* Desktop Nav */}
        <HStack spacing={8} fontSize="lg" display={{ base: "none", md: "flex" }} align="center">
          {links.map((l) => (
            <NavItem key={l.to} item={l} />
          ))}

          <Button
            aria-label="Contact"
            onClick={() => scroller.scrollTo("contact", { smooth: true, duration: 500, offset: -80 })}
            bgGradient="linear(to-r, #D946EF, #A8309B, #1BBDFF)"
            _hover={{ filter: "brightness(1.07)" }}
            _active={{ transform: "translateY(1px)" }}
            color="white"
            borderRadius="full"
            px={5}
            py={2}
          >
            Contact
          </Button>
        </HStack>

        {/* Mobile Menu Button */}
        <IconButton
          aria-label="Open Menu"
          icon={<HamburgerIcon />}
          variant="ghost"
          color="white"
          display={{ base: "inline-flex", md: "none" }}
          onClick={onOpen}
        />
      </Flex>

      {/* Mobile Drawer */}
      <Drawer placement="right" onClose={onClose} isOpen={isOpen}>
        <DrawerOverlay />
        <DrawerContent bg="#0B0C2A" color="white">
          <DrawerCloseButton />
          <DrawerBody>
            <VStack spacing={6} mt={12} fontSize="xl" align="stretch">
              {links.map((l) => (
                <ScrollLink
                  key={l.to}
                  to={l.to}
                  smooth
                  duration={500}
                  offset={-80}
                  onClick={onClose}
                  spy
                  onSetActive={() => setActive(l.to)}
                  style={{ cursor: "pointer" }}
                >
                  <Text
                    px={1}
                    _hover={{ color: "cyan.300" }}
                    color={active === l.to ? "cyan.300" : "white"}
                    _focusVisible={{ outline: "2px solid", outlineColor: "cyan.400", outlineOffset: "2px" }}
                  >
                    {l.label}
                  </Text>
                </ScrollLink>
              ))}

              {/* زر واتساب */}
              <Button
                as={ChakraLink}
                href="https://wa.me/201149152363"
                isExternal
                w="full"
                mt={2}
                leftIcon={<FaWhatsapp />}
                bgGradient="linear(to-r, #25D366, #128C7E)"
                color="white"
                _hover={{ filter: "brightness(1.07)" }}
                onClick={onClose}
              >
                WhatsApp
              </Button>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}
