"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { ref, set } from "firebase/database";
import { auth, database } from "../firebase/config";

export default function Cadastro() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const handleCadastro = async () => {
    if (!nome || !email || !senha || !confirmarSenha || !cpf || !telefone) {
      setErro("Preencha todos os campos!");
      return;
    }

    if (senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem!");
      return;
    }

    try {
      setErro("");
      setCarregando(true);

      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
      const user = userCredential.user;

      await updateProfile(user, { displayName: nome });

      await set(ref(database, "usuarios/" + user.uid), {
        nome,
        email,
        cpf,
        telefone,
      });

      alert("Cadastro realizado com sucesso!");
      router.push("/login");

    } catch (error: any) {
      console.log(error);
      if (error.code === "auth/email-already-in-use") {
        setErro("Este e-mail já está em uso.");
      } else {
        setErro("Erro ao cadastrar.");
      }
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 p-4">

      <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-2xl p-10 rounded-3xl w-full max-w-lg text-white transition-all">

        <h1 className="text-3xl font-bold text-center mb-6 tracking-wide">
          Criar conta
        </h1>

        <p className="text-center text-blue-100 mb-6">
          Preencha seus dados para continuar
        </p>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Nome completo"
            className="w-full bg-white/20 text-white placeholder-blue-200 border border-white/30 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/60"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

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

          <input
            type="password"
            placeholder="Confirmar senha"
            className="w-full bg-white/20 text-white placeholder-blue-200 border border-white/30 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/60"
            value={confirmarSenha}
            onChange={(e) => setConfirmarSenha(e.target.value)}
          />

          <input
            type="number"
            placeholder="CPF"
            className="w-full bg-white/20 text-white placeholder-blue-200 border border-white/30 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/60"
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
          />

          <input
            type="number"
            placeholder="Telefone"
            className="w-full bg-white/20 text-white placeholder-blue-200 border border-white/30 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/60"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />
        </div>

        {erro && <p className="text-red-300 text-sm text-center mt-4">{erro}</p>}

        <button
          onClick={handleCadastro}
          disabled={carregando}
          className="w-full mt-6 py-3 rounded-xl bg-white text-blue-700 font-semibold shadow-lg hover:bg-blue-50 transition active:scale-95"
        >
          {carregando ? "Cadastrando..." : "Cadastrar"}
        </button>

        <p className="text-center text-blue-100 mt-4 text-sm">
          Já tem conta?
          <button
            onClick={() => router.push("/login")}
            className="ml-1 underline font-semibold hover:text-white"
          >
            Fazer login
          </button>
        </p>
      </div>
    </div>
  );
}
