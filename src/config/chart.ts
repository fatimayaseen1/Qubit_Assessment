/**
 * Chart colours. Validated with the dataviz palette checker (light surface):
 * lightness band, chroma floor, CVD separation (ΔE 10.2) and normal-vision
 * floor (ΔE 17.1) all pass. `previous` is under 3:1 contrast, so the revenue
 * chart always ships a legend and a table view.
 */
export const chartColors = {
  current: "#d64d69", // blush-500 — this period / primary series
  previous: "#c98a2e", // deep gold — comparison period
  grid: "#efe6ef", // plum-100 hairline
  axis: "#7f517c", // plum-500 tick text (5.9:1 on cream)
  muted: "#dcc9db", // plum-200 — sparkline de-emphasis
  surface: "#fffdfb", // ivory card surface (marker rings)
} as const;
