"use client";

import { useCart } from "@/lib/store/useCart";

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem, onOpen } = useCart();

  const handleAdd = () => {
    addItem(product);
    onOpen();
  };

  return (
    <button 
      onClick={handleAdd}
      className="btn btn-blue w-full py-4 text-lg font-bold rounded-2xl active:scale-95 transition-all"
    >
      Añadir al Carrito
    </button>
  );
}

