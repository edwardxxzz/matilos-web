"use client";

import { auth } from "@/app/firebase/config";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi";
import { FaProjectDiagram, FaUser } from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { RiTeamFill } from "react-icons/ri";
import { useState, useEffect } from "react";

import Sobre from "../components/sobre/page";
import Dashboard from "../components/dashboard/page";
import SobreNos from "../components/sobreNos/page";

import { useAuthState } from "react-firebase-hooks/auth";
import { getDatabase, ref, get } from "firebase/database";

export default function Painel() {
  const router = useRouter();
  const [opcaoMenu, setOpcaoMenu] = useState("Sobre");

  const [user, loading] = useAuthState(auth);
  const [nome, setNome] = useState("");
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!loading) {
      const userSession = sessionStorage.getItem("user");

      if (!user && !userSession) {
        router.push("/");
      } else {
        setChecked(true);
        if (user) {
          const db = getDatabase();
          const perfilRef = ref(db, `usuarios/${user.uid}/perfil`);
          get(perfilRef).then((snapshot) => {
            if (snapshot.exists()) {
              const perfil = snapshot.val();
              setNome(perfil.nome + " " + perfil.sobrenome);
            }
          });
        }
      }
    }
  }, [user, loading, router]);

  if (!checked) return <p>Carregando...</p>;

  return (
    <main className="w-screen min-h-screen flex bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 text-white">

      {/* MENU LATERAL */}
      <aside className="w-[20%] min-h-screen px-6 py-10 flex flex-col bg-white/10 backdrop-blur-xl border-r border-white/20 shadow-lg">

        {/* LOGO */}
        <div className="flex justify-center mb-10">
          <img
            src="/matilos.jpg"
            alt="Logo"
            className="w-28 h-28 rounded-full shadow-xl border-4 border-white/20"
          />
        </div>

        {/* MENU */}
        <nav className="flex-1">
          <ul className="space-y-4 text-lg">

            <li
              onClick={() => setOpcaoMenu("Sobre")}
              className={`p-3 cursor-pointer flex items-center gap-3 rounded-xl transition 
                ${opcaoMenu === "Sobre" ? "bg-white/20 shadow-md" : "hover:bg-white/10"}`}
            >
              <FaProjectDiagram /> Sobre
            </li>

            <li
              onClick={() => setOpcaoMenu("Dashboard")}
              className={`p-3 cursor-pointer flex items-center gap-3 rounded-xl transition 
                ${opcaoMenu === "Dashboard" ? "bg-white/20 shadow-md" : "hover:bg-white/10"}`}
            >
              <MdDashboard /> Dashboard
            </li>

            <li
              onClick={() => setOpcaoMenu("SobreNos")}
              className={`p-3 cursor-pointer flex items-center gap-3 rounded-xl transition 
                ${opcaoMenu === "SobreNos" ? "bg-white/20 shadow-md" : "hover:bg-white/10"}`}
            >
              <RiTeamFill /> Quem Somos
            </li>
          </ul>
        </nav>

        {/* BOTÃO SAIR */}
        <button
          onClick={() => {
            signOut(auth);
            sessionStorage.removeItem("user");
            router.push("/");
          }}
          className="mt-10 flex items-center justify-center gap-3 bg-red-500 py-2 px-4 rounded-xl shadow-lg hover:bg-red-600 transition"
        >
          <FiLogOut /> Sair
        </button>
      </aside>

      {/* CONTEÚDO */}
      <section className="w-[80%] p-10">

        {/* TOPO */}
        <div className="w-full flex justify-end mb-8">
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl px-6 py-3 rounded-xl shadow-md border border-white/10">
            <span className="text-lg font-semibold">{nome}</span>
            <FaUser size={26} />
          </div>
        </div>

        {/* CAIXA DO CONTEÚDO */}
        <div  >
          {opcaoMenu === "Sobre" && <Sobre />}
          {opcaoMenu === "Dashboard" && <Dashboard />}
          {opcaoMenu === "SobreNos" && <SobreNos />}
        </div>
      </section>
    </main>
  );
}
