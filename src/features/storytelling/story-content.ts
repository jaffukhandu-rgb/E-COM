import type { ProductId } from "@/domain/product";

interface StoryContent {
  headline: string;
  description: string;
  ingredient: string;
  background: string;
  glow: string;
  light: string;
  motif: "olive" | "butter" | "petal" | "grain";
}

export const stories: Record<ProductId,StoryContent> = {
  "olive-oil": {headline:"A little Mediterranean magic.",description:"Meet the olive oil cooking spray. A simple finishing touch for the meals you love.",ingredient:"OLIVE OIL",background:"#192719",glow:"#637944",light:"#e5edc9",motif:"olive"},
  "butter-flavour": {headline:"Bring flavour to life.",description:"Discover butter flavour cooking spray, inspired by the comforting taste of your favourites.",ingredient:"BUTTER FLAVOUR",background:"#54231e",glow:"#a85734",light:"#ffe1ac",motif:"butter"},
  "natural": {headline:"Make everyday cooking yours.",description:"Explore our Natural cooking spray for your everyday kitchen routine.",ingredient:"NATURAL",background:"#163047",glow:"#427fa1",light:"#d4eaff",motif:"petal"},
  "rice-bran": {headline:"A fresh take on the familiar.",description:"Discover Rice Bran Oil cooking spray, another way to bring variety to your kitchen.",ingredient:"RICE BRAN OIL",background:"#3a291d",glow:"#927044",light:"#f5e4bb",motif:"grain"}
};
