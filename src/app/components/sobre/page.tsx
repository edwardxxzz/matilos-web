"use client";

export default function Sobre() {
  return (
    <div className="p-8 min-h-screen text-white">

      {/* Título */}
      <h1 className="text-4xl font-extrabold drop-shadow-lg mb-10 text-center">
        Sobre o Sistema
      </h1>

      {/* Grid dos cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* CARD 1 */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-white/20 transition duration-300">
          <h4 className="text-2xl font-semibold mb-3">O que é</h4>
          <p className="text-gray-200 leading-relaxed">
            Um sistema inteligente de controle de acesso integrando{" "}
            <strong className="text-white">ESP32, RFID e Web</strong>.  
            Registra entradas e saídas em tempo real com praticidade e segurança.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-white/20 transition duration-300">
          <h4 className="text-2xl font-semibold mb-3">Funcionalidades</h4>
          <ul className="text-gray-200 space-y-2">
            <li>• Registro automático por RFID</li>
            <li>• Registro manual via Dashboard</li>
            <li>• Histórico completo</li>
            <li>• Registro de placa e proprietário</li>
            <li>• Comunicação ESP → Firebase</li>
          </ul>
        </div>

        {/* CARD 3 */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-white/20 transition duration-300">
          <h4 className="text-2xl font-semibold mb-3">Tecnologias</h4>
          <ul className="text-gray-200 space-y-2">
            <li>• ESP32</li>
            <li>• RFID</li>
            <li>• React + Next.js</li>
            <li>• Firebase</li>
          </ul>
        </div>

        {/* CARD 4 - Imagem */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-2xl shadow-lg md:col-span-3 hover:shadow-2xl hover:bg-white/20 transition duration-300">
          <h4 className="text-2xl font-semibold mb-3">Esquema elétrico</h4>
          <img
            src="/tela.png"
            className="w-full rounded-lg shadow-lg border border-white/20"
          />
        </div>
      </div>
    </div>
  );
}
