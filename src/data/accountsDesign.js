// Valores visuais da secção "Escolhe a conta que te serve".
// Origem: playground/imali-design-config.json (exportado do Laboratório de Design em 2026-11-18).

export const accountsSection = {
  bg: "#cce8b5",
  accent: "#a3ed35",
  heading: "#f8faf7",
  muted: "#ffffff",
  bloom1: "#42641f",
  bloom2: "#0d3324",
  bloom3: "#1c4e27",
  bloomOpacity: 0.68,
  blur: 44,
  grain: 0.09,
  title: "Escolhe a conta que te serve",
  subtitle: "Uma conta para o teu dia-a-dia. Outra para fazer crescer o teu negócio.",
};

// Linhas decorativas (viewBox 0 0 800 500).
export const STROKE_PATHS = {
  wave: "M-30 360 C130 190 230 520 430 330 S660 210 840 335",
  zigzag:
    "M-20 390 C120 360 100 240 210 270 C310 300 350 175 450 210 C560 260 580 115 690 160 S790 150 850 85",
};

export const accountsDesign = {
  pessoal: {
    photo: "/imali/conta-pessoal.webp",
    top: "#3e5541d9",
    bottom: "#628868",
    border: "#93b38a9a",
    overlay: 0.7,
    blur: 18,
    shine: 0.56,
    photoScale: 1.22,
    photoX: 9,
    photoY: -1,
    photoWidth: 71,
    contentWidth: 73,
    stroke: { path: "wave", color: "#adf348", width: 4, opacity: 0.35, x: -23, y: 78, scale: 1 },
  },
  business: {
    photo: "/imali/conta-business.webp",
    top: "#263c2fe8",
    bottom: "#2a4f3a",
    border: "#5a80547d",
    overlay: 0.63,
    blur: 6,
    shine: 0.25,
    photoScale: 1.16,
    photoX: 80,
    photoY: -2,
    photoWidth: 72,
    contentWidth: 61,
    stroke: { path: "zigzag", color: "#b0ef40", width: 4, opacity: 0.23, x: 12, y: 27, scale: 1 },
  },
};
