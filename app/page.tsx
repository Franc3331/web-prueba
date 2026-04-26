import Link from "next/link";
import { getShopifyProducts } from "@/lib/shopify/products";

export default async function LandingPage() {
  const allProducts = await getShopifyProducts();


  return (
    <div className="relative overflow-hidden bg-white">
      {/* Background Hero Section */}
      <div className="relative h-[600px] md:h-[800px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero_tech.png" 
            alt="Premium Tech Gear" 
            className="w-full h-full object-cover opacity-95 blur-[0.5px] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/60 to-white" />
        </div>

        <section className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
          <span className="px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-bold tracking-wider uppercase mb-6 animate-fade-in">
            Nueva Colección 2026
          </span>
          <h2 className="text-5xl md:text-9xl font-black tracking-tight text-gray-900 mb-8 leading-[1.1]">
            Eleva tu <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">Setup</span>
          </h2>
          <p className="text-xl md:text-3xl text-gray-900 mb-12 leading-relaxed max-w-[900px] w-full text-center">
            Descubre periféricos de alta precisión y gadgets diseñados para potenciar tu productividad y rendimiento en el juego. 
            Calidad premium, estética impecable.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full">
            <Link href="/teclados" className="btn btn-blue w-full sm:w-auto px-12 py-5 text-xl font-bold shadow-xl shadow-blue-200 text-center">
              Ver Catálogo
            </Link>
            <button className="btn btn-outline w-full sm:w-auto px-12 py-5 text-xl font-bold rounded-full border-2 border-gray-200 bg-white/50 backdrop-blur-sm hover:border-blue-600 hover:text-blue-600 transition-all shadow-lg">
              Personalizar Teclado
            </button>
          </div>
        </section>
      </div>

      {/* Categories Grid */}
      <section className="py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20 flex flex-col items-center">
            <h3 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Categorías Destacadas</h3>
            <p className="text-xl md:text-3xl text-gray-500 max-w-4xl mx-auto leading-relaxed">
              Explora nuestra selección curada de herramientas tecnológicas de alto rendimiento.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {/* Keyboard Category */}
            <Link href="/teclados" className="group relative overflow-hidden rounded-[2.5rem] bg-gray-100 aspect-[4/5] cursor-pointer shadow-2xl">
              <img src="/keyboard.png" alt="Teclados" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-10 text-white">
                <h4 className="text-3xl md:text-4xl font-bold mb-3">Teclados</h4>
                <p className="text-xl text-white/80 mb-6">Mecánicos, Custom e Inalámbricos</p>
                <span className="text-lg font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                  Explorar <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </span>
              </div>
            </Link>

            {/* Mouse Category */}
            <Link href="/mouses" className="group relative overflow-hidden rounded-[2.5rem] bg-gray-100 aspect-[4/5] cursor-pointer shadow-2xl">
              <img src="/mouse.png" alt="Mouses" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-10 text-white">
                <h4 className="text-3xl md:text-4xl font-bold mb-3">Mouses</h4>
                <p className="text-xl text-white/80 mb-6">Alta Precisión y Ergonomía</p>
                <span className="text-lg font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                  Explorar <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </span>
              </div>
            </Link>

            {/* Gadgets Category */}
            <Link href="/gadgets" className="group relative overflow-hidden rounded-[2.5rem] bg-gray-100 aspect-[4/5] cursor-pointer shadow-2xl">
              <img src="/gadget.png" alt="Gadgets" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-10 text-white">
                <h4 className="text-3xl md:text-4xl font-bold mb-3">Gadgets</h4>
                <p className="text-xl text-white/80 mb-6">Accesorios para tu Escritorio</p>
                <span className="text-lg font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                  Explorar <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Kordata Section */}
      <section className="py-32 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="flex flex-col items-center text-center p-12 bg-white rounded-[3rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center mb-10">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
              </div>
              <h3 className="text-3xl font-bold mb-6 text-gray-900">Tecnología de Punta</h3>
              <p className="text-xl text-gray-600 leading-relaxed">Switches de última generación, sensores de alta fidelidad y materiales de grado aeroespacial.</p>
            </div>
            <div className="flex flex-col items-center text-center p-12 bg-white rounded-[3rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-3xl flex items-center justify-center mb-10">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 01.3-.7l7-7a1 1 0 011.4 0l7 7a1 1 0 01.3.7v10a1 1 0 01-1 1h-2a1 1 0 01-1-1v-4a1 1 0 00-1-1H9a1 1 0 00-1 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5z" /></svg>
              </div>
              <h3 className="text-3xl font-bold mb-6 text-gray-900">Diseño Ergonómico</h3>
              <p className="text-xl text-gray-600 leading-relaxed">Cada producto está pensado para reducir la fatiga y mejorar tu postura durante largas sesiones.</p>
            </div>
            <div className="flex flex-col items-center text-center p-12 bg-white rounded-[3rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center mb-10">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-3xl font-bold mb-6 text-gray-900">Envío Express</h3>
              <p className="text-xl text-gray-600 leading-relaxed">Recibe tus gadgets en tiempo récord con nuestro sistema de logística optimizado en todo el país.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
