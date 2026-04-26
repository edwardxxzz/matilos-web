"use client";

import { useEffect, useState } from "react";
import { ref, onValue, push, set } from "firebase/database";
import { database } from "../../firebase/config";

export default function Dashboard() {
  const [placaEntrada, setPlacaEntrada] = useState("");
  const [placaSaida, setPlacaSaida] = useState("");

  const [placasRegistradas, setPlacasRegistradas] = useState<any[]>([]);
  const [historico, setHistorico] = useState<any[]>([]);

  useEffect(() => {
    const usuariosRef = ref(database, "Tags/B378920D/proprietario");
    const visitantesRef = ref(database, "Visitantes/N/");
    const HistoricoRef = ref(database, "Historico/");

    // --- Usuários ---
    onValue(usuariosRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const listaUsuarios = Object.values(data)
          .map((item: any) => ({
            placa: item.placa?.toUpperCase() || "",
            tipo: "usuario",
          }))
          .filter((item) => item.placa.trim().length > 0);

        setPlacasRegistradas((prev) => {
          const somenteVisitantes = prev.filter((p) => p.tipo === "visitante");
          return [...listaUsuarios, ...somenteVisitantes];
        });
      }
    });

    // --- Visitantes ---
    onValue(visitantesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const listaVisitantes = Object.values(data)
          .map((item: any) => ({
            placa: item.placa?.toUpperCase() || "",
            tipo: "visitante",
          }))
          .filter((item) => item.placa.trim().length > 0);

        setPlacasRegistradas((prev) => {
          const somenteUsuarios = prev.filter((p) => p.tipo === "usuario");
          return [...somenteUsuarios, ...listaVisitantes];
        });
      }
    });

    // --- Histórico ---
    onValue(HistoricoRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const lista = Object.values(data).map((item: any) => ({
          placa: item.placa || "Não informado",
          data: item.data || new Date().toLocaleString("pt-BR"),
          tipo: item.tipo || "Acesso automático",
        }));
        setHistorico(lista);
      }
    });
  }, []);

  // Registrar entrada/saída
  const registrar = async (placa: string, movimento: "Entrada" | "Saída") => {
    if (!placa) return alert("Digite a placa!");

    const placaFormatada = placa.toUpperCase();
    const existe = placasRegistradas.some((p) => p.placa === placaFormatada);
    const dataAtual = new Date().toLocaleString("pt-BR");

    const HistoricoRef = ref(database, "Historico/");
    const novoRegistro = {
      placa: placaFormatada,
      data: dataAtual,
      tipo: existe
        ? `Acesso automático - ${movimento}`
        : `Acesso manual - ${movimento}`,
    };

    push(HistoricoRef, novoRegistro);

    if (movimento === "Entrada") {
      await set(ref(database, "Comandos/Entrada"), "1");
    } else {
      await set(ref(database, "Comandos/Saida"), "1");
    }

    alert(novoRegistro.tipo);
  };

  return (
    <div className="min-h-screen p-6 text-white">

      <h1 className="text-3xl font-bold mb-6 drop-shadow-lg">
        Dashboard de Acessos
      </h1>

      {/* Entrada e saída */}
      <section className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Entrada */}
        <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-white/20">
          <h2 className="text-xl font-semibold mb-3 drop-shadow">
            Registrar ENTRADA
          </h2>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Digite a placa"
              value={placaEntrada}
              onChange={(e) => setPlacaEntrada(e.target.value.toUpperCase())}
              className="flex-1 p-2 rounded-xl text-black bg-white shadow-inner focus:outline-none"
            />
            <button
              onClick={() => {
                registrar(placaEntrada, "Entrada");
                setPlacaEntrada("");
              }}
              className="bg-green-500 hover:bg-green-600 text-white font-bold px-4 py-2 rounded-xl shadow-md transition scale-100 hover:scale-105"
            >
              Confirmar
            </button>
          </div>
        </div>

        {/* Saída */}
        <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-white/20">
          <h2 className="text-xl font-semibold mb-3 drop-shadow">
            Registrar SAÍDA
          </h2>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Digite a placa"
              value={placaSaida}
              onChange={(e) => setPlacaSaida(e.target.value.toUpperCase())}
              className="flex-1 p-2 rounded-xl text-black bg-white shadow-inner focus:outline-none"
            />
            <button
              onClick={() => {
                registrar(placaSaida, "Saída");
                setPlacaSaida("");
              }}
              className="bg-green-500 hover:bg-green-600 text-white font-bold px-4 py-2 rounded-xl shadow-md transition scale-100 hover:scale-105"
            >
              Confirmar
            </button>
          </div>
        </div>
      </section>

      {/* Histórico + Placas */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Histórico */}
        <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-white/20">
          <h3 className="font-bold text-lg mb-3 drop-shadow">Histórico</h3>
          <ul className="space-y-2 max-h-60 overflow-y-auto pr-2">
            {historico.length > 0 ? (
              historico
                .slice()
                .reverse()
                .map((item, index) => (
                  <li key={index} className="bg-white/10 p-2 rounded-lg shadow">
                    <b>{item.placa}</b>
                    <br />
                    {item.data}
                    <br />
                    <span
                      className={`text-xs font-semibold ${
                        item.tipo.includes("manual")
                          ? "text-yellow-300"
                          : "text-green-300"
                      }`}
                    >
                      {item.tipo}
                    </span>
                  </li>
                ))
            ) : (
              <p className="opacity-70">Nenhum registro.</p>
            )}
          </ul>
        </div>

        {/* Placas registradas */}
        <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-white/20">
          <h3 className="font-bold text-lg mb-3 drop-shadow">
            Placas Registradas
          </h3>

          <ul className="space-y-2 max-h-60 overflow-y-auto pr-2">
            {placasRegistradas.length > 0 ? (
              placasRegistradas.map((item, index) => (
                <li
                  key={index}
                  className="bg-white/10 p-2 rounded-lg shadow font-medium flex justify-between"
                >
                  <span>{item.placa}</span>

                  {item.tipo === "visitante" && (
                    <span className="text-yellow-300 text-xs font-semibold">
                      Visitante
                    </span>
                  )}
                </li>
              ))
            ) : (
              <p className="opacity-70">Nenhuma placa cadastrada.</p>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
