const Inicio = () => {
  return (
    <div className="w-full shadow bg-gradient-to-r from-slate-900 to-slate-800">
      <nav className="max-w-6xl mx-auto flex flex-col md:flex-row justify-center md:justify-between items-center p-4 gap-4 md:gap-6">
        <img src="/logobarber.png" alt="Logo barbería" className="h-24 md:h-32 w-auto" />

        <ul className="flex gap-6 text-gray-200">
          <li className="cursor-pointer text-blue-400 bg-white/5 border border-blue-400/30 px-5 py-3 rounded-full font-semibold shadow-sm transition duration-300 hover:bg-red-600 hover:text-white hover:border-red-500"
              onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}>
            Agenda
          </li>
          <li className="cursor-pointer text-blue-400 bg-white/5 border border-blue-400/30 px-5 py-3 rounded-full font-semibold shadow-sm transition duration-300 hover:bg-red-600 hover:text-white hover:border-red-500"
              onClick={() => document.getElementById('ubicacion').scrollIntoView({ behavior: 'smooth' })}>
            Ubicación
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Inicio;
