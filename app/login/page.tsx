"use client";

import { useState } from "react";
import { signIn } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await signIn.email({
        email,
        password,
        callbackURL: "/"
      });
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-[480px] bg-gray-50 rounded-[3rem] p-12 shadow-2xl border border-gray-100 animate-fade-in">
        <div className="text-center mb-12">
          <Link href="/" className="text-4xl font-black text-gray-900 mb-4 block hover:opacity-80 transition">
            Kordata
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bienvenido de nuevo</h1>
          <p className="text-lg text-gray-500">Ingresa tus credenciales para continuar</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-4">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-8 py-4 bg-white rounded-2xl border-2 border-gray-100 focus:border-blue-600 focus:outline-none transition-all text-lg"
              placeholder="tu@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-4">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-8 py-4 bg-white rounded-2xl border-2 border-gray-100 focus:border-blue-600 focus:outline-none transition-all text-lg"
              placeholder="••••••••"
              required
            />
          </div>

          {error && <p className="text-red-500 text-center font-semibold">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full btn btn-blue py-5 text-xl font-bold rounded-2xl shadow-xl shadow-blue-200 disabled:opacity-50"
          >
            {loading ? "Iniciando..." : "Iniciar Sesión"}
          </button>
        </form>

        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-gray-50 text-gray-500 font-bold uppercase tracking-widest">O continúa con</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => signIn.social({ provider: "google" })}
            className="flex items-center justify-center gap-3 px-6 py-4 bg-white border-2 border-gray-100 rounded-2xl hover:border-gray-200 transition-all shadow-sm"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            <span className="font-bold text-gray-700">Google</span>
          </button>
          <button 
            onClick={() => signIn.social({ provider: "apple" })}
            className="flex items-center justify-center gap-3 px-6 py-4 bg-white border-2 border-gray-100 rounded-2xl hover:border-gray-200 transition-all shadow-sm"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05 1.61-3.21 1.61-1.15 0-1.55-.69-2.85-.69-1.3 0-1.76.67-2.85.67-1.07 0-2.01-.58-2.98-1.56C3.15 18.3 2 15.35 2 12.39c0-2.45 1.02-4.14 2.27-5.06.94-.71 2.06-1.1 3.2-1.1 1.13 0 1.94.46 2.83.46.88 0 1.54-.46 2.83-.46 1.01 0 2.02.32 2.85.91.54.38 1 1.16 1.41 1.9-.99.55-2.05 1.13-2.05 2.53 0 1.62 1.34 2.37 2.36 2.8-.24.73-.65 1.48-1.15 2.01zM12.03 5.3c-.04-1.74 1.35-3.3 3.03-3.3.06 1.76-1.39 3.46-3.03 3.3z"/></svg>
            <span className="font-bold text-gray-700">Apple</span>
          </button>
        </div>


        <div className="mt-12 text-center">
          <p className="text-lg text-gray-500">
            ¿No tienes una cuenta?{" "}
            <Link href="/register" className="text-blue-600 font-bold hover:underline">
              Regístrate aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
