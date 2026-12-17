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
    breakpoints: { sm: "640px" },
    tokens: {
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
    semanticTokens: {
      // Every text colour passes 4.5:1 on its background in both modes.
      colors: {
        bg: { value: { base: "#f3f2ee", _dark: "#161614" } },
        ink: { value: { base: "#1a1a18", _dark: "#ecebe6" } },
        body: { value: { base: "#33322f", _dark: "#cfcec8" } },
        muted: { value: { base: "#5e5d58", _dark: "#9a9992" } },
        rule: { value: { base: "#d8d7d1", _dark: "#34332f" } },
      },
      spacing: {
        hero: { value: "clamp(40px, 8vw, 96px)" },
        section: { value: "clamp(64px, 9vw, 96px)" },
        end: { value: "clamp(80px, 11vw, 128px)" },
      },
    },
    textStyles,
  },
  conditions: { extend: { dark: '[data-theme="dark"] &' } },
  globalCss: {
    html: {
      colorScheme: "light",
      textSizeAdjust: "100%",
      _dark: { colorScheme: "dark" },
      "@media (prefers-reduced-motion: no-preference)": { scrollBehavior: "smooth" },
    },
    "h1, h2, h3": { textWrap: "balance" },
    p: { textWrap: "pretty" },
    "section[id]": { scrollMarginTop: "24px" },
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
