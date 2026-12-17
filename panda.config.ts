import { defineConfig, defineTextStyles } from "@pandacss/dev";

const textStyles = defineTextStyles({
  eyebrow: { value: { fontSize: "15px", lineHeight: "1.5" } },
  display: {
    value: {
      fontWeight: "500",
      fontSize: "clamp(48px, 7vw, 96px)",
      lineHeight: "0.98",
      letterSpacing: "-0.045em",
    },
  },
  lead: { value: { fontSize: "21px", lineHeight: "1.5" } },
  sectionTitle: {
    value: { fontWeight: "500", fontSize: "clamp(32px, 3.6vw, 48px)", letterSpacing: "-0.04em" },
  },
  partTitle: { value: { fontWeight: "500", fontSize: "28px", letterSpacing: "-0.03em" } },
  subTitle: { value: { fontWeight: "500", fontSize: "20px" } },
  text: { value: { fontSize: "17px", lineHeight: "1.55" } },
  row: { value: { fontSize: "16px", lineHeight: "1.5" } },
  note: { value: { fontSize: "15px", lineHeight: "1.55" } },
  small: { value: { fontSize: "14px", lineHeight: "1.5" } },
});

export default defineConfig({
  presets: ["@pandacss/preset-base"],
  preflight: true,
  include: ["./src/**/*.{ts,astro}"],
  outdir: "styled-system",
  theme: {
    tokens: {
      colors: {
        bg: { value: "#f3f2ee" },
        ink: { value: "#1a1a18" },
        body: { value: "#33322f" },
        muted: { value: "#5e5d58" },
        rule: { value: "#d8d7d1" },
      },
      fonts: {
        sans: { value: '"Helvetica Neue", Helvetica, var(--font-sans)' },
        mono: { value: "var(--font-mono)" },
      },
      sizes: {
        page: { value: "1120px" },
      },
      spacing: {
        gutter: { value: "clamp(20px, 4vw, 40px)" },
      },
    },
    textStyles,
  },
  globalCss: {
    html: { colorScheme: "light", textSizeAdjust: "100%" },
    body: { bg: "bg", color: "ink", fontFamily: "sans", WebkitFontSmoothing: "antialiased" },
    a: {
      textDecoration: "underline",
      textDecorationThickness: "1px",
      textUnderlineOffset: "4px",
      _hover: { color: "muted" },
      _focusVisible: { outline: "2px solid token(colors.ink)", outlineOffset: "4px" },
    },
    "code, pre": { fontFamily: "mono" },
    code: { fontSize: "0.88em" },
  },
  patterns: {
    extend: {
      page: {
        description: "The centred page column",
        transform(props) {
          return { maxW: "page", mx: "auto", px: "gutter", ...props };
        },
      },
    },
  },
});
