import React from "react";

const Header = () => {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-black">

      {/* HERO */}
      <header className="flex flex-col items-center justify-center text-center px-6 py-12">

        <h1 className="text-4xl md:text-5xl font-light text-white max-w-2xl tracking-tight">
          Encuentra tu mejor{" "}
          <span className="text-red-500 uppercase font-semibold">estilo</span>
        </h1>

        <p className="text-gray-300 mt-6 max-w-xl tracking-wide font-light text-lg">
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
        <div className="relative bg-slate-800 shadow-md rounded-2xl p-10 w-80 h-56 flex flex-col justify-center text-center 
                        hover:shadow-xl hover:-translate-y-1 transition border border-slate-700 overflow-hidden"
             style={{ backgroundImage: "url('/imgcorte.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="absolute inset-0 bg-slate-950/70"></div>
          <div className="relative z-10">
            <h2 className="text-gray-400 tracking-widest font-light text-sm uppercase">
              Servicios
            </h2>

            <span className="text-lg font-light text-white mt-3 block">
              Corte de pelo
            </span>

            <p className="text-red-500 text-3xl font-light mt-3">
              $300
            </p>

            <div className="w-10 h-1 bg-red-500 mx-auto mt-4 rounded-full"></div>
          </div>
        </div>

        {/* Card 2 - Servicios */}
        <div className="relative bg-slate-800 shadow-md rounded-2xl p-10 w-80 h-56 flex flex-col justify-center text-center 
                        hover:shadow-xl hover:-translate-y-1 transition border border-blue-500/30 overflow-hidden"
             style={{ backgroundImage: "url('/imgceja.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="absolute inset-0 bg-slate-950/70"></div>
          <div className="relative z-10">
            <h2 className="text-gray-400 tracking-widest font-light text-sm uppercase">
              Servicios
            </h2>

            <span className="text-lg font-light text-white mt-3 block">
              Corte de pelo + cejas
            </span>

            <p className="text-blue-500 text-3xl font-light mt-3">
              $350
            </p>

            <div className="w-10 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>
        </div>

        {/* Card 3 - Servicios */}
        <div className="relative bg-slate-800 shadow-md rounded-2xl p-10 w-80 h-56 flex flex-col justify-center text-center 
                        hover:shadow-xl hover:-translate-y-1 transition border border-slate-700 overflow-hidden"
             style={{ backgroundImage: "url('/imgbarba.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="absolute inset-0 bg-slate-950/70"></div>
          <div className="relative z-10">
            <h2 className="text-gray-400 tracking-widest font-light text-sm uppercase">
              Servicios
            </h2>

            <span className="text-lg font-light text-white mt-3 block">
              Corte de pelo + barba
            </span>

            <p className="text-red-500 text-3xl font-light mt-3">
              $400
            </p>

            <div className="w-10 h-1 bg-red-500 mx-auto mt-4 rounded-full"></div>
          </div>
        </div>

      </section>

    </div>
  );
};

export default Header;