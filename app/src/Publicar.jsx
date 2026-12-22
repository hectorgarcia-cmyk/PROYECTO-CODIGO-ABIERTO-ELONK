function Publicar({ alPublicar }) {
  function enviar(evento) {
    evento.preventDefault()
    const datos = Object.fromEntries(new FormData(evento.target))
    const foto = datos.tipo === 'producto' ? '🛍️' : '🛠️'
        const precio = '$' + Number(datos.precio).toLocaleString('es-CO')
    alPublicar({ ...datos, precio, foto, id: Date.now() })
  }
  return (
    <main className="contenido">
      <h1>Publica tu anuncio</h1>
      <p className="subtitulo">Llega a los socios del club.</p>
                 <form className="formulario" onSubmit={enviar}>
        <label>¿Qué ofreces?
          <select name="tipo">
            <option value="producto">Producto</option>
            <option value="servicio">Servicio</option>
          </select>
        </label>
        <label>Nombre del anuncio
          <input name="nombre" placeholder="Ej: Clases de tenis" required />
        </label>
        <label>Precio
                    <input name="precio" type="number" min="1" placeholder="Ej: 50000" required />
        </label>
        <label>Tu nombre
          <input name="vendedor" required />
        </label>
        <label>Tu WhatsApp
          <input name="telefono" type="tel" placeholder="Ej: 573001234567" required />
        </label>
        <button className="filtro activo" type="submit">Publicar anuncio</button>
      </form>
    </main>
  )
}

export default Publicar