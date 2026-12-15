// App.jsx - Componente principal de ELONK
// Todo lo que se ve en pantalla sale de este archivo.

import { useState } from 'react'
import './App.css'

function App() {
  // useState guarda un dato que puede cambiar.
  // "contador" es el valor y "setContador" es la funcion que lo cambia.
  const [contador, setContador] = useState(0)

  return (
    <div className="pantalla">
      <header className="cabecera">
        <span className="marca">ELONK</span>
        <span className="etiqueta">Proyecto Codigo Abierto</span>
      </header>

      <main className="contenido">
        <h1>Hola, Hector</h1>
        <p className="subtitulo">
          Esta es la base de tu aplicacion. Edita <code>src/App.jsx</code>,
          guarda con Ctrl + S, y el navegador se actualiza solo.
        </p>

        <button className="boton" onClick={() => setContador(contador + 1)}>
          Lo has pulsado {contador} veces
        </button>
      </main>

      <footer className="pie">React + Vite</footer>
    </div>
  )
}

export default App
