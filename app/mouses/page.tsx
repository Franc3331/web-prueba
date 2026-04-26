import Link from "next/link";
import AddToCartButton from "@/components/product/AddToCartButton";
import { getProductsByCollection } from "@/lib/shopify/products";

export default async function MousesPage() {
  const products = await getProductsByCollection("mouses");


  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-16">
          <div className="flex items-center gap-4 text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">
            <Link href="/" className="hover:opacity-70 transition">Inicio</Link>
            <span>/</span>
            <span>Mouses</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6">Mouses</h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-3xl leading-relaxed">
            Precisión quirúrgica en cada movimiento. Nuestra selección de mouses está optimizada para el máximo rendimiento competitivo.
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {products.map((product) => (
            <div key={product.id} className="group flex flex-col bg-gray-50 rounded-[3rem] overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img src={product.image || "/mouse.png"} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                {product.stock && product.stock < 10 && (
                  <span className="absolute top-6 left-6 px-4 py-1.5 bg-red-500/90 backdrop-blur-md rounded-full text-sm font-bold text-white shadow-sm">
                    Stock Bajo
                  </span>
                )}
              </div>
              <div className="p-10 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-3xl font-bold text-gray-900">{product.name}</h3>
                  <span className="text-2xl font-black text-blue-600">${Number(product.price).toFixed(2)}</span>
                </div>
                <p className="text-lg text-gray-500 mb-8 flex-grow leading-relaxed">
                  {product.description}
                </p>
                <AddToCartButton product={{...product, price: Number(product.price), image: product.image || "/mouse.png"}} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
