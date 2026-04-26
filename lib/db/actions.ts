"use server";

import { db } from "./index";
import { products } from "./schema";
import { eq } from "drizzle-orm";

export async function getProductsByCategory(category: string) {
  try {
    const results = await db.query.products.findMany({
      where: eq(products.category, category),
    });
    return results.map(p => ({ ...p, price: Number(p.price) }));

  } catch (error) {
    console.error(`Error fetching products for category ${category}:`, error);
    return [];
  }
}

export async function getAllProducts() {
  try {
    const results = await db.query.products.findMany();
    return results.map(p => ({ ...p, price: Number(p.price) }));

  } catch (error) {
    console.error("Error fetching all products:", error);
    return [];
  }
}
