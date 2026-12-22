import './App.css'
import { useState } from 'react'
import Tarjeta from './Tarjeta'
import productos from './productos'
import Publicar from './Publicar'

function App() {
    const [pantalla, setPantalla] = useState('inicio')
    const [filtro, setFiltro] = useState('todos')
    const [anuncios, setAnuncios] = useState(productos)
  const visibles = anuncios.filter((p) => filtro === 'todos' || p.tipo === filtro)

  function agregarAnuncio(nuevo) {
    setAnuncios([nuevo, ...anuncios])
    setFiltro('todos')
    setPantalla('inicio')
  }
  return (
    <div className="pantalla">
      <header className="cabecera">
        <span className="marca">ClubMarket</span>
                <nav className="menu">
          <button className={pantalla === 'inicio' ? 'filtro activo' : 'filtro'} onClick={() => setPantalla('inicio')}>Inicio</button>
          <button className={pantalla === 'publicar' ? 'filtro activo' : 'filtro'} onClick={() => setPantalla('publicar')}>Publicar</button>
        </nav>
      </header>
      {pantalla === 'inicio' && (
      <main className="contenido">
        <h1>Todo lo que necesitas está aquí</h1>
        <p className="subtitulo">Compra, vende y encuentra servicios.</p>
                <div className="filtros">
                    <button className={filtro === 'todos' ? 'filtro activo' : 'filtro'} onClick={() => setFiltro('todos')}>Todos</button>
          <button className={filtro === 'producto' ? 'filtro activo' : 'filtro'} onClick={() => setFiltro('producto')}>Productos</button>
          <button className={filtro === 'servicio' ? 'filtro activo' : 'filtro'} onClick={() => setFiltro('servicio')}>Servicios</button>
        </div>
        <div className="anuncios">
                          {visibles.map((p) => (
            <Tarjeta key={p.id} foto={p.foto} nombre={p.nombre} precio={p.precio} vendedor={p.vendedor}  telefono={p.telefono} />
          ))}      
                 </div>     </main> 
                       )}
            {pantalla === 'publicar' && <Publicar alPublicar={agregarAnuncio} />}
    </div>
  )
}

export default App