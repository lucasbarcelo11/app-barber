import React from 'react'

const Ubicacion = () => {
  return (
    <div id="ubicacion" className="flex flex-col items-center justify-center text-center px-6 py-16 md:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-black">
      
      {/* Título */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white max-w-2xl leading-tight">
        Nuestra {" "}
        <span className="text-red-500 uppercase tracking-wide">
          ubicación
        </span>
      </h1>

      <p className="text-gray-400 mt-4 max-w-xl text-base">
        Visítanos en San José de Mayo - Lavalleja esq. Larrañaga
      </p>

      {/* Mapa */}
      <div className="mt-12 w-full max-w-4xl">
        <div className="bg-slate-800 shadow-md rounded-3xl p-6 border border-slate-700/50 overflow-hidden">
          <iframe
            title="Ubicación Barbería"
            src="https://maps.google.com/maps?q=-34.339945,-56.701816&output=embed"
            className="w-full h-96 rounded-2xl border border-white/10"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen=""
          />
        </div>
      </div>

    </div>
  )
}

export default Ubicacion