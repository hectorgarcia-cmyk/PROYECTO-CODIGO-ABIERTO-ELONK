import { useState } from 'react'

function Tarjeta({ foto, nombre, precio, vendedor, telefono, alEliminar  }) {
  const [meGusta, setMeGusta] = useState(false)
    const mensaje = `Hola, vi en ClubMarket tu anuncio de ${nombre}. ¿Sigue disponible?`
  const enlace = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`

  return (
        <div className="tarjeta">
            <div className="foto">{foto}</div>
      <h2>{nombre}</h2>
      <p className="precio">{precio}</p>
      <p>{vendedor}</p>
            <a className="whatsapp" href={enlace} target="_blank" rel="noreferrer">Escribir por WhatsApp</a>

      <button className="like" onClick={() => setMeGusta(!meGusta)}>
        {meGusta ? '❤️ Te gusta' : '🤍 Me gusta'}
      </button>
            <button className="eliminar" onClick={alEliminar}>Eliminar</button>
    </div>
  )
}

export default Tarjeta