const Inicio = () => {
  return (
    <div className="w-full shadow bg-gradient-to-r from-slate-900 to-slate-800">
      <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold text-white">Logo</h1>

        <ul className="flex gap-6 text-gray-200">
          <li className="cursor-pointer hover:text-red-500 transition" onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}>Agenda</li>
          <li className="cursor-pointer hover:text-red-500 transition">Galeria</li>
          <li className="cursor-pointer hover:text-red-500 transition">Contacto</li>
        </ul>
      </nav>
    </div>
  );
};

export default Inicio;
