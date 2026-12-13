import type { Product } from "@/domain/product";
export const catalog: readonly Product[] = [
  {id:"olive-oil",name:"Olive Oil",demoPriceInr:399,image:"/images/products/olive-oil.webp",tint:"#e5e9d5",accent:"#536b32"},
  {id:"butter-flavour",name:"Butter Flavour",demoPriceInr:349,image:"/images/products/butter-flavour.webp",tint:"#f8e1ce",accent:"#a83c2f"},
  {id:"natural",name:"Natural",demoPriceInr:299,image:"/images/products/natural.webp",tint:"#e1edf6",accent:"#275c8a"},
  {id:"rice-bran",name:"Rice Bran Oil",demoPriceInr:329,image:"/images/products/rice-bran.webp",tint:"#eee2d1",accent:"#65432e"}
];
