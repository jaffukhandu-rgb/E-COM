export type ProductId = "olive-oil" | "butter-flavour" | "natural" | "rice-bran";
export interface Product {
  readonly id: ProductId;
  readonly name: string;
  readonly image: string;
  readonly demoPriceInr: number;
  readonly stock: number;
  readonly tint: string;
  readonly accent: string;
}
