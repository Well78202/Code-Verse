// Chakra v2
import { extendTheme } from "@chakra-ui/react";

export const theme = extendTheme({
  config: {
    initialColorMode: "light",
    useSystemColorMode: false,
  },
  fonts: {
    heading: "'Cairo', sans-serif",
    body: "'Cairo', sans-serif",
  },
  colors: {
    brand: {
      50:  "#EFF8FF",
      100: "#D1E9FF",
      200: "#B2DDFF",
      300: "#84CAFF",
      400: "#53B1FD",
      500: "#2E90FA",
      600: "#1570EF",
      700: "#175CD3",
      800: "#1849A9",
      900: "#102A56",
    },
    gray: {
      25:  "#FCFCFD",
      50:  "#F9FAFB",
      100: "#F2F4F7",
      200: "#EAECF0",
      300: "#D0D5DD",
      400: "#98A2B3",
      500: "#667085",
      600: "#475467",
      700: "#344054",
      800: "#1D2939",
      900: "#101828",
    },
  },
  radii: {
    xl: "16px",
    "2xl": "24px",
  },
  sizes: {
    container: "1200px",
  },
  space: {
    sectionY: "72px",
  },
});
