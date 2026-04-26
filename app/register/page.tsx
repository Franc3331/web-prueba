"use client";

import { useState } from "react";
import { signUp } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await signUp.email({
        email,
        password,
        name,
        callbackURL: "/"
      });
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Error al registrarse");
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Crea tu cuenta</h1>
          <p className="text-lg text-gray-500">Únete a la comunidad de Kordata</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-4">Nombre Completo</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-8 py-4 bg-white rounded-2xl border-2 border-gray-100 focus:border-blue-600 focus:outline-none transition-all text-lg"
              placeholder="Juan Pérez"
              required
            />
          </div>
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
            {loading ? "Registrando..." : "Crear Cuenta"}
          </button>
        </form>

        <div className="mt-12 text-center">
          <p className="text-lg text-gray-500">
            ¿Ya tienes una cuenta?{" "}
            <Link href="/login" className="text-blue-600 font-bold hover:underline">
              Inicia sesión aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
