import React from 'react'

const Contacto = () => {
  return (
    <div id="contacto" className="flex flex-col items-center justify-center text-center px-6 py-16 md:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-black">
      
      {/* Título */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white max-w-2xl leading-tight">
        Reserva tu {" "}
        <span className="text-red-500 uppercase tracking-wide">
          turno ahora mismo
        </span>
      </h1>

      <p className="text-gray-400 mt-4 max-w-xl text-base">
        Elegí tu barbero de confianza y agenda en segundos
      </p>

      {/* Cards */}
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-5xl gap-10 mt-14">
        
        {/* Card 1 */}
<section className="bg-slate-800 shadow-md rounded-2xl p-10 w-full md:w-[45%] flex flex-col items-center 
                    hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-slate-700">
  
  <img 
    src="/lucas2.jpeg" 
    alt="Lucas Barcelo"
    className="w-full h-64 rounded-lg object-cover mb-5"
  />

  <h3 className="text-xl font-semibold text-white">
    Lucas Barcelo
  </h3>

  <span className="text-gray-400 mt-1">
    Esperando tu mensaje
  </span>

  <button className="mt-6 bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-xl 
                     shadow-md hover:shadow-xl hover:-translate-y-1 hover:from-red-500 hover:to-red-600
                     transition duration-300 font-medium"
                     onClick={() => window.open('https://wa.me/59892881029', '_blank')}>
    Agendar
  </button>
</section>

       {/* Card 2 */}
<section className="bg-slate-800 shadow-md rounded-2xl p-10 w-full md:w-[45%] flex flex-col items-center 
                    hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-blue-500/30">
  
  <img 
    src="/nacho2.jpeg" 
    alt="ignacio devera"
    className="w-full h-64 rounded-lg object-cover mb-5"
  />

  <h3 className="text-xl font-semibold text-white">
    Ignacio Devera
  </h3>

  <span className="text-gray-400 mt-1">
    Esperando tu mensaje
  </span>

  <button className="mt-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl 
                     shadow-md hover:shadow-xl hover:-translate-y-1 hover:from-blue-500 hover:to-blue-600
                     transition duration-300 font-medium">
    Agendar
  </button>
</section>

      </div>

    </div>
  )
}

export default Contacto