"use client";

export default function SobreNos() {
  return (
    <div className="p-8 min-h-screen  text-white">

      {/* Título */}
      <h1 className="text-4xl font-extrabold drop-shadow-lg mb-10 text-center">
        Quem Somos
      </h1>

      {/* Grid dos membros */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Fernanda */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-white/20 transition duration-300">
          <h3 className="text-2xl font-semibold mb-4">Fernanda Lima</h3>
          <ul className="text-gray-200 space-y-2">
            <li>• Desenvolvedora Web</li>
            <li>• Integração Web + Firebase</li>
          </ul>
        </div>

        {/* Davi */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-white/20 transition duration-300">
          <h3 className="text-2xl font-semibold mb-4">Davi Judá</h3>
          <ul className="text-gray-200 space-y-2">
            <li>• Programação do ESP32</li>
            <li>• Comunicação ESP32 → Firebase</li>
          </ul>
        </div>

        {/* Anna */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-white/20 transition duration-300">
          <h3 className="text-2xl font-semibold mb-4">Anna Beatriz</h3>
          <ul className="text-gray-200 space-y-2">
            <li>• Design</li>
            <li>• Maquete física</li>
          </ul>
        </div>

        {/* Roberto */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-white/20 transition duration-300">
          <h3 className="text-2xl font-semibold mb-4">Roberto Edward</h3>
          <ul className="text-gray-200 space-y-2">
            <li>• Esquema elétrico</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
