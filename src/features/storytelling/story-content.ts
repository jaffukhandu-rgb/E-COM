import type { ProductId } from "@/domain/product";

interface StoryContent {
  description: string;
  background: string;
  glow: string;
  light: string;
}

export const stories: Record<ProductId, StoryContent> = {
  "olive-oil": {
    description: "A Mediterranean touch for blistered tomatoes, golden potatoes and warm, crusty bread.",
    background: "#141d10",
    glow: "#7c7939",
    light: "#f4d88d",
  },
  "butter-flavour": {
    description: "A hint of butter flavour for Sunday pancakes, warm toast and freshly popped corn.",
    background: "#35190f",
    glow: "#b06128",
    light: "#ffda98",
  },
  natural: {
    description: "Keep the focus on the ingredients, from delicate crêpes to a simple vegetable sauté.",
    background: "#132936",
    glow: "#537989",
    light: "#c9e9f5",
  },
  "rice-bran": {
    description: "Pair with crisp stir-fried greens, garlic noodles or a pan of savoury fried rice.",
    background: "#291d16",
    glow: "#95643c",
    light: "#f2cea0",
  },
};
