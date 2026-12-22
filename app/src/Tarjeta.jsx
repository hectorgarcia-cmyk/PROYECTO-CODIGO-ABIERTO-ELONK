import { useState } from 'react'

function Tarjeta({ foto, nombre, precio, vendedor }) {
  const [meGusta, setMeGusta] = useState(false)

  return (
        <div className="tarjeta">
            <div className="foto">{foto}</div>
      <h2>{nombre}</h2>
      <p className="precio">{precio}</p>
      <p>{vendedor}</p>

      <button className="like" onClick={() => setMeGusta(!meGusta)}>
        {meGusta ? '❤️ Te gusta' : '🤍 Me gusta'}
      </button>
    </div>
  )
}

export default Tarjeta