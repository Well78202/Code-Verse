// ProjectsSection.jsx
import {
  Box,
  SimpleGrid,
  AspectRatio,
  Image,
  Heading,
  Text,
  HStack,
  VStack,
  Button,
  Badge,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { useRef, useState } from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";

// ====== بيانات المشاريع ======
const PROJECTS = [
  {
    title: "Eagle Cast Iron",
    subtitle:
      "A website for an Egyptian factory specialized in manufacturing cast iron cookware.",
    video: "#", 
    poster: "/assets/eagle.jpg",    
    live: "https://eaglecastiron.com/",
    code: "https://eaglecastiron.com/",
    tags: ["WordPress", "Elementor", "WooCommerce","SEO"],
  },
  {
    title: "Fresh Cart",
    subtitle:
      "A modern e-commerce web app that provides a seamless user experience.",
    video: "/assets/FreshCart.mp4", 
    poster: "/assets/freshcart.png",    
    live: "https://myfresh-card.netlify.app/",
    code: "https://github.com/Well78202/Fresh-Cart-E-Commerce",
    tags: ["React", "Tailwind"],
  },
  {
    title: "Aqua Swimming",
    subtitle:
      "Swimming equipment website with high-quality, guaranteed equipment.",
    video: "#", 
    poster: "/assets/Aqua.jpeg",    
    live: "https://aqua-swimming.com/",
    code: "https://aqua-swimming.com/",
    tags: ["WordPress", "Elementor", "WooCommerce","SEO"],
  },
];

// ====== مكوّن الميديا: صورة ثابتة → فيديو عند Hover ======
function ProjectMedia({ p }) {
  const videoRef = useRef(null);
  const [canPlay, setCanPlay] = useState(!!p.video);
  const videoSrc = (p.video || "").trim();
  const poster = p.poster; // لو عندك img عادي استخدم p.poster || p.img

  const play = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    el.play?.().catch(() => {});
  };
  const pause = () => {
    const el = videoRef.current;
    if (!el) return;
    el.pause?.();
  };

  return (
    <Box
      position="relative"
      // نشغّل/نوقّف من الحاوية عشان يكون متوافق مع كل المتصفحات
      onMouseEnter={play}
      onMouseLeave={pause}
      onFocus={play}
      onBlur={pause}
    >
      <AspectRatio ratio={16 / 9}>
        <Box position="relative" w="100%" h="100%">
          {/* الصورة تظهر أولاً */}
          <Image
            src={poster}
            alt={p.title}
            objectFit="cover"
            w="100%"
            h="100%"
            display="block"
            draggable={false}
            loading="lazy"
          />

          {/* الفيديو فوق الصورة: مخفي (opacity 0) لحد ما نهوڤِر */}
          {canPlay && (
            <Box
              as="video"
              ref={videoRef}
              src={videoSrc}
              muted
              loop
              playsInline
              preload="metadata"
              poster={poster}
              title={`${p.title} preview`}
              aria-label={`${p.title} preview video`}
              onError={() => setCanPlay(false)}
              // تمركز وتراكب
              sx={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                border: "none",
                opacity: 0,
                transition: "opacity .25s ease",
                // لما أبو الكارت (role="group") يتحوّر: أظهر الفيديو
                _groupHover: { opacity: 1 },
              }}
            />
          )}
        </Box>
      </AspectRatio>

      {/* Overlay خفيف لتعزيز قراءة النص فوق الصورة/الفيديو */}
      <Box
        position="absolute"
        inset="0"
        bg="linear-gradient(180deg, rgba(11,12,42,0) 40%, rgba(11,12,42,.75) 100%)"
        pointerEvents="none"
      />
    </Box>
  );
}

// ====== كارت المشروع ======
function ProjectCard({ p }) {
  return (
    <Box
      role="group"
      bg="rgba(13,16,44,.65)"
      border="1px solid rgba(72, 187, 255, .35)"
      boxShadow="0 0 0 1px rgba(27,189,255,.12) inset"
      borderRadius="20px"
      overflow="hidden"
      transition="transform .25s ease, box-shadow .25s ease"
      _hover={{ transform: "translateY(-4px)", boxShadow: "0 10px 30px rgba(0,0,0,.35)" }}
    >
      <ProjectMedia p={p} />

      {/* العنوان + التاجات */}
      <VStack position="relative" align="start" spacing={1} p={4} pt={3}>
        <Heading fontSize={{ base: "lg", md: "xl" }} color="white">
          {p.title}
        </Heading>
        <HStack spacing={2} flexWrap="wrap">
          {p.tags?.slice(0, 3).map((t, i) => (
            <Badge
              key={i}
              colorScheme="cyan"
              variant="subtle"
              bg="rgba(0,255,255,.12)"
              color="cyan.200"
            >
              {t}
            </Badge>
          ))}
        </HStack>
      </VStack>

      {/* الوصف + الأزرار */}
      <VStack align="start" spacing={4} p={{ base: 4, md: 5 }} pt={2}>
        <Text color="gray.300">{p.subtitle}</Text>
        <HStack spacing={3}>
          <Button
            as={ChakraLink}
            href={p.live}
            isExternal
            leftIcon={<FiExternalLink />}
            size="sm"
            bgGradient="linear(to-r, #D946EF, #A8309B, #1BBDFF)"
            color="white"
            _hover={{ filter: "brightness(1.07)" }}
          >
            Live
          </Button>

          {p.code && p.code !== "#" && (
            <Button
              as={ChakraLink}
              href={p.code}
              isExternal
              leftIcon={<FiGithub />}
              size="sm"
              variant="outline"
              borderColor="cyan.400"
              color="cyan.300"
              _hover={{ bg: "rgba(0,255,255,.06)" }}
              rel="noopener noreferrer"
            >
              Code
            </Button>
          )}
        </HStack>
      </VStack>
    </Box>
  );
}

// ====== سكشن المشاريع ======
export default function ProjectsSection() {
  return (
    <Box id="projects" as="section" py={{ base: 16, md: 24 }} px={{ base: 4, md: 6 }} bg="#0B0C2A">
      <Box maxW="1100px" mx="auto">
        <Heading
          textAlign="center"
          mb={{ base: 8, md: 12 }}
          bgGradient="linear(to-r, #D946EF, #A8309B, #1BBDFF)"
          bgClip="text"
          letterSpacing="wide"
        >
          PROJECTS
        </Heading>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 6, md: 8 }}>
          {PROJECTS.map((p, i) => (
            <ProjectCard key={i} p={p} />
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}
