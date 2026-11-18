import localFont from "next/font/local";

// Font pairing locked by the Stitch design system (ai/research/design-system.md) —
// a warm, characterful serif headline face (evoking a reference guide / card catalog)
// paired with a clean geometric sans body, distinct from every other pairing in this batch.
export const bodyFont = localFont({
  src: [{ path: "./fonts/Karla-variable.woff2", weight: "200 800", style: "normal" }],
  variable: "--font-body",
  display: "swap",
});

export const headingFont = localFont({
  src: [
    { path: "./fonts/Fraunces-variable.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Fraunces-variable.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Fraunces-variable.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-heading",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

// Rolodex card name/company line (2026-11-11) — matches the handwritten-script
// typography on Josh's physical Rolodex reference photo.
export const scriptFont = localFont({
  src: [
    { path: "./fonts/Caveat-variable.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Caveat-variable.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Caveat-variable.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-script",
  display: "swap",
});
