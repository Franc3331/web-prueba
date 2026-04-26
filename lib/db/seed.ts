import * as dotenv from "dotenv";
dotenv.config();

import { db } from "./index";

import { products } from "./schema";

const sampleProducts = [
  {
    id: "kb-1",
    name: "Kordata Ghost 65",
    price: "159.00",
    description: "65% Mechanical Keyboard with Optical Switches",
    image: "/keyboard.png",
    category: "Teclados",
    stock: 50
  },
  {
    id: "m-1",
    name: "Kordata Swift Pro",
    price: "89.00",
    description: "Ultra-lightweight Wireless Gaming Mouse with 26K DPI",
    image: "/mouse.png",
    category: "Mouses",
    stock: 100
  },
  {
    id: "g-1",
    name: "DeskPad Ultra",
    price: "45.00",
    description: "Premium Minimalist Desk Mat - 900x400mm",
    image: "/gadget.png",
    category: "Gadgets",
    stock: 200
  }
];

async function seed() {
  console.log("Seeding products...");
  for (const product of sampleProducts) {
    await db.insert(products).values(product).onConflictDoUpdate({
      target: products.id,
      set: product
    });
  }
  console.log("Seeding complete!");
}

seed().catch(console.error);
