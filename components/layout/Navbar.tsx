import Link from "next/link";
import CartButton from "./CartButton";


export default function Navbar() {
  return (
    <header className="glass-header">
      <div className="w-full max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/" className="logo">
            Kordata
          </Link>

          <nav className="hidden md:block">
            <ul className="flex gap-8 items-center">
              <li>
                <Link href="/teclados" className="nav-link text-lg">
                  Teclados
                </Link>
              </li>
              <li>
                <Link href="/mouses" className="nav-link text-lg">
                  Mouses
                </Link>
              </li>
              <li>
                <Link href="/gadgets" className="nav-link text-lg">
                  Gadgets
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-6">
          <CartButton />
          <div className="h-6 w-px bg-gray-200 hidden sm:block mx-2" />
          <div className="flex gap-2 sm:gap-4">
            <Link href="/login" className="btn btn-white text-base px-6 sm:px-8 py-3 text-center">
              Entrar
            </Link>
            <Link href="/register" className="btn btn-blue text-base px-6 sm:px-8 py-3 text-center">
              Registrarse
            </Link>
          </div>

        </div>

      </div>
    </header>
  );
}
