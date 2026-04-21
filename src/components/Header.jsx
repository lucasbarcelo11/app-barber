import React from "react";

const Header = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black">

      {/* HERO */}
      <header className="flex flex-col items-center justify-center text-center px-6 py-20">

        <h1 className="text-4xl md:text-5xl font-extrabold text-white max-w-2xl">
          Encuentra tu mejor{" "}
          <span className="text-red-500 uppercase">estilo</span>
        </h1>

        <p className="text-gray-400 mt-4 max-w-xl">
          Reserva tu turno de forma rápida y sencilla en San José de Mayo
        </p>

        <button className="mt-8 bg-red-600 text-white px-8 py-3 rounded-xl 
                           shadow-lg hover:bg-red-700 hover:shadow-xl 
                           transition font-semibold tracking-wide"
                  onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}>
          Agendar turno
        </button>
      </header>

      {/* CARDS */}
      <section className="flex justify-center items-center gap-10 flex-wrap px-6 pb-20">

        {/* Card 1 - Servicios */}
        <div className="bg-slate-800 shadow-md rounded-2xl p-10 w-80 h-56 flex flex-col justify-center text-center 
                        hover:shadow-xl hover:-translate-y-1 transition border border-slate-700">
          
          <h2 className="text-gray-400 tracking-wide">
            Servicios
          </h2>

          <span className="text-xl font-semibold text-white mt-2">
            Corte · Barba · Perfilado
          </span>

          <p className="text-gray-400 text-sm mt-2">
            Atención profesional y personalizada
          </p>

          <div className="w-10 h-1 bg-red-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Card 2 - Ubicación */}
        <div className="bg-slate-800 shadow-md rounded-2xl p-10 w-80 h-56 flex flex-col justify-center text-center 
                        hover:shadow-xl hover:-translate-y-1 transition border border-blue-500/30">
          
          <h2 className="text-gray-400 tracking-wide">
            Ubicación
          </h2>

          <span className="text-lg font-semibold text-white mt-2">
            San Jose de Mayo
          </span>

          <span className="text-gray-400 text-sm">
            Lavalleja esq. Larrañaga
          </span>

          <div className="w-10 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Card 3 - Reserva */}
        <div className="bg-slate-800 shadow-md rounded-2xl p-10 w-80 h-56 flex flex-col justify-center text-center 
                        hover:shadow-xl hover:-translate-y-1 transition border border-slate-700">
          
          <h2 className="text-gray-400 tracking-wide">
            Reserva fácil
          </h2>

          <span className="text-lg font-semibold text-white mt-2">
            Agenda en segundos
          </span>

          <p className="text-gray-400 text-sm mt-2">
            Sin llamadas, rápido y sencillo
          </p>

          <div className="w-10 h-1 bg-red-500 mx-auto mt-4 rounded-full"></div>
        </div>

      </section>

    </div>
  );
};

export default Header;