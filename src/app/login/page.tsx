"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const handleLogin = async () => {
    if (!email || !senha) {
      setErro("Preencha todos os campos!");
      return;
    }

    try {
      setErro("");
      setCarregando(true);
      await signInWithEmailAndPassword(auth, email, senha);
      router.push("/painel");
    } catch (error: any) {
      console.error(error);
      if (error.code === "auth/invalid-credential") {
        setErro("E-mail ou senha incorretos.");
      } else {
        setErro("Erro ao tentar fazer login.");
      }
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 p-4">

      <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-2xl p-10 rounded-3xl w-full max-w-md text-white transition-all">

        <h1 className="text-3xl font-bold text-center mb-6 tracking-wide">
          Bem-vindo(a)!
        </h1>

        <p className="text-center text-blue-100 mb-6">
          Acesse sua conta para continuar
        </p>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="E-mail"
            className="w-full bg-white/20 text-white placeholder-blue-200 border border-white/30 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/60"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Senha"
            className="w-full bg-white/20 text-white placeholder-blue-200 border border-white/30 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/60"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>

        {erro && <p className="text-red-300 text-sm mt-3 text-center">{erro}</p>}

        <button
          onClick={handleLogin}
          disabled={carregando}
          className="w-full mt-6 py-3 rounded-xl bg-white text-blue-700 font-semibold shadow-lg hover:bg-blue-50 transition active:scale-95"
        >
          {carregando ? "Entrando..." : "Entrar"}
        </button>

        <p className="text-center text-blue-100 mt-4 text-sm">
          Não tem conta?
          <button
            onClick={() => router.push("/cadastro")}
            className="ml-1 underline font-semibold hover:text-white"
          >
            Cadastre-se
          </button>
        </p>
      </div>
    </div>
  );
}
