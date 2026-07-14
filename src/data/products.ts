import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import look1 from "@/assets/look-1.jpg";
import look2 from "@/assets/look-2.jpg";
import look3 from "@/assets/look-3.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  category: "beauty" | "couture" | "accessories";
  image: string;
  hoverImage: string;
  tag?: string;
};

export const products: Product[] = [
  { id: "p1", name: "Aurora Velvet Lipstick", price: 145, category: "beauty", image: product1, hoverImage: product2, tag: "New" },
  { id: "p2", name: "Nocturne Blush Compact", price: 220, category: "beauty", image: product2, hoverImage: product1 },
  { id: "p3", name: "Éclat Silk Foulard", price: 680, category: "accessories", image: product3, hoverImage: product5 },
  { id: "p4", name: "Celeste Stiletto 105mm", price: 1450, category: "accessories", image: product4, hoverImage: product6, tag: "Editorial" },
  { id: "p5", name: "Rosalind Leather Tote", price: 2890, category: "accessories", image: product5, hoverImage: product3 },
  { id: "p6", name: "Constellation Ring Suite", price: 4200, category: "accessories", image: product6, hoverImage: product4, tag: "Fine Jewelry" },
  { id: "p7", name: "Ruby Petal Slip Gown", price: 3450, category: "couture", image: look1, hoverImage: look2 },
  { id: "p8", name: "Golden Reverie Gown", price: 5980, category: "couture", image: look2, hoverImage: look1, tag: "Signature" },
  { id: "p9", name: "Onyx Ceremonial Cape", price: 4120, category: "couture", image: look3, hoverImage: look1 },
];
