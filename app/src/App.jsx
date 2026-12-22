import './App.css'
import { useState } from 'react'
import Tarjeta from './Tarjeta'
import productos from './productos'
import Publicar from './Publicar'

function App() {
    const [pantalla, setPantalla] = useState('inicio')
    const [filtro, setFiltro] = useState('todos')
      const [busqueda, setBusqueda] = useState('')
     const [anuncios, setAnuncios] = useState(() => JSON.parse(localStorage.getItem('anuncios')) ?? productos)
    const visibles = anuncios.filter((p) => (filtro === 'todos' || p.tipo === filtro) && p.nombre.toLowerCase().includes(busqueda.toLowerCase()))

  function agregarAnuncio(nuevo) {
        const lista = [nuevo, ...anuncios]
    setAnuncios(lista)
    localStorage.setItem('anuncios', JSON.stringify(lista))
    setFiltro('todos')
        setBusqueda('')
    setPantalla('inicio')
  }
  
  function eliminarAnuncio(id) {
    if (!confirm('¿Eliminar este anuncio?')) return
    const lista = anuncios.filter((p) => p.id !== id)
    setAnuncios(lista)
    localStorage.setItem('anuncios', JSON.stringify(lista))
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
                <input className="buscador" type="search" placeholder="¿Qué estás buscando?" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
                <div className="filtros">
                    <button className={filtro === 'todos' ? 'filtro activo' : 'filtro'} onClick={() => setFiltro('todos')}>Todos</button>
          <button className={filtro === 'producto' ? 'filtro activo' : 'filtro'} onClick={() => setFiltro('producto')}>Productos</button>
          <button className={filtro === 'servicio' ? 'filtro activo' : 'filtro'} onClick={() => setFiltro('servicio')}>Servicios</button>
        </div>
        <div className="anuncios">
                          {visibles.map((p) => (
            <Tarjeta key={p.id} foto={p.foto} nombre={p.nombre} precio={p.precio} vendedor={p.vendedor}  telefono={p.telefono} alEliminar={() => eliminarAnuncio(p.id)} />
          ))}    
                    {visibles.length === 0 && <p className="subtitulo">No encontramos anuncios. Prueba con otra palabra o categoría.</p>}  
                 </div>     </main> 
                       )}
            {pantalla === 'publicar' && <Publicar alPublicar={agregarAnuncio} />}
    </div>
  )
}

export default App