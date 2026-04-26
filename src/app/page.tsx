"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-700 via-blue-800 to-blue-900 text-white">
      
      {/* LOGO */}
      <img
        src="matilos.jpg"
        alt="Logo"
        className="w-40 h-40 rounded-full shadow-xl mb-8 border-4 border-white/20"
      />

      {/* TEXTO PRINCIPAL */}
      <div className="text-center px-6 max-w-xl">
        <h1 className="text-5xl font-extrabold mb-4 drop-shadow-md">
          Matilos Condomínio
        </h1>

        <p className="text-lg mb-10 text-gray-300 leading-relaxed">
          Gerencie entradas, saídas e registros de forma prática, rápida e segura.
          Seu condomínio na palma da mão. 🏡✨
        </p>

        {/* BOTÕES */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
          
          {/* BOTÃO LOGIN */}
          <button
            onClick={() => router.push("/login")}
            className="bg-white text-blue-700 font-semibold py-3 px-10 rounded-full shadow-lg hover:bg-gray-200 transition-transform hover:scale-105"
          >
            Entrar
          </button>

          {/* BOTÃO CADASTRO */}
          <button
            onClick={() => router.push("/cadastro")}
            className="bg-blue-500 border border-white font-semibold py-3 px-10 rounded-full shadow-lg hover:bg-blue-600 transition-transform hover:scale-105"
          >
            Criar Conta
          </button>
        </div>
      </div>
    </div>
  );
}
