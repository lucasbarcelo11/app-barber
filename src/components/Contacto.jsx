import React from 'react'

const Contacto = () => {
  return (
    <div id="contacto" className="flex flex-col items-center justify-center text-center px-4 py-16 md:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-black">
      
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white max-w-2xl leading-tight">
        Reserva tu{" "}
        <span className="text-red-500 uppercase tracking-wide">
          turno ahora mismo
        </span>
      </h1>

      <p className="text-gray-400 mt-4 max-w-xl text-base">
        Elegí tu barbero de confianza y agenda en segundos
      </p>

      <div className="flex flex-row justify-center items-stretch w-full max-w-5xl gap-3 sm:gap-6 md:gap-10 mt-14">
        
        <section className="bg-slate-800 shadow-md rounded-2xl sm:rounded-3xl p-3 sm:p-6 md:p-8 
                            w-1/2 md:w-[420px] flex flex-col items-center justify-between 
                            h-[300px] sm:h-[380px] md:h-[520px]
                            hover:shadow-2xl hover:-translate-y-2 transition duration-300 
                            border border-slate-700/50">
          
          <img 
            src="/lucas2.jpeg" 
            alt="Lucas Barcelo"
            className="w-full h-32 sm:h-44 md:h-72 rounded-2xl sm:rounded-3xl object-contain mb-3 md:mb-5 border border-white/10 shadow-xl bg-slate-950"
          />

          <h3 className="text-sm sm:text-xl md:text-2xl font-semibold text-white">
            Lucas Barcelo
          </h3>

          <span className="text-gray-400 mt-1 text-xs sm:text-sm md:text-base">
            Esperando tu mensaje
          </span>

          <button 
            className="mt-3 md:mt-5 bg-gradient-to-r from-red-600 to-red-700 text-white 
                       px-3 py-2 sm:px-6 sm:py-3 md:py-4 rounded-lg sm:rounded-xl 
                       shadow-md hover:shadow-xl hover:-translate-y-1 hover:from-red-500 hover:to-red-600
                       transition duration-300 font-medium text-xs sm:text-base md:text-lg w-full"
            onClick={() =>
              window.open(
                'https://wa.me/59892881029?text=Hola,%20que%20turno%20tienes%20disponibles?',
                '_blank'
              )
            }
          >
            Agendar
          </button>
        </section>

        <section className="bg-slate-800 shadow-md rounded-2xl sm:rounded-3xl p-3 sm:p-6 md:p-8 
                            w-1/2 md:w-[420px] flex flex-col items-center justify-between 
                            h-[300px] sm:h-[380px] md:h-[520px]
                            hover:shadow-2xl hover:-translate-y-2 transition duration-300 
                            border border-slate-700/50">
          
          <img 
            src="/nacho2.jpeg" 
            alt="Ignacio Devera"
            className="w-full h-32 sm:h-44 md:h-72 rounded-2xl sm:rounded-3xl object-contain mb-3 md:mb-5 border border-white/10 shadow-xl bg-slate-950"
          />

          <h3 className="text-sm sm:text-xl md:text-2xl font-semibold text-white">
            Ignacio Devera
          </h3>

          <span className="text-gray-400 mt-1 text-xs sm:text-sm md:text-base">
            Esperando tu mensaje
          </span>

          <button 
            className="mt-3 md:mt-5 bg-gradient-to-r from-red-600 to-red-700 text-white 
                       px-3 py-2 sm:px-6 sm:py-3 md:py-4 rounded-lg sm:rounded-xl 
                       shadow-md hover:shadow-xl hover:-translate-y-1 hover:from-red-500 hover:to-red-600
                       transition duration-300 font-medium text-xs sm:text-base md:text-lg w-full"
            onClick={() =>
              window.open(
                'https://wa.me/59892477868?text=Hola,%20que%20turno%20tienes%20disponibles?',
                '_blank'
              )
            }
          >
            Agendar
          </button>
        </section>

      </div>
    </div>
  )
}

export default Contacto