import Inicio from "./components/Inicio"
import Header from "./components/Header"
import Contacto from "./components/Contacto"
import Ubicacion from "./components/Ubicacion"

function App() {

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-black min-h-screen">
      <Inicio/>
      <Header/>
      <Contacto/>
      <Ubicacion/>
    </div>
  )
}

export default App
