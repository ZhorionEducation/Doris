import { useState } from 'react'

const focus =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'

const control =
  `min-h-11 w-full rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-base text-[#3D2C33] ${focus}`

const productoVacio = () => ({ productoId: '', cantidad: '' })

const InsumosServiciosForm = ({
  citasDisponibles,
  productosDisponibles,
  registroInicial,
  onCancel,
  onSaved,
}) => {
  const [citaId, setCitaId] = useState(
    registroInicial ? String(registroInicial.citaId) : ''
  )
  const [productos, setProductos] = useState(() =>
    registroInicial
      ? registroInicial.productos.map((producto) => ({
          productoId: String(producto.productoId),
          cantidad: String(producto.cantidad),
        }))
      : [productoVacio()]
  )
  const [fichaTecnica, setFichaTecnica] = useState(
    registroInicial?.fichaTecnica ?? ''
  )
  const [activo, setActivo] = useState(registroInicial?.activo ?? true)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  const actualizarProducto = (indice, campo, valor) => {
    setProductos((actuales) =>
      actuales.map((producto, index) =>
        index === indice ? { ...producto, [campo]: valor } : producto
      )
    )
    setError('')
  }

  const agregarProducto = () => {
    setProductos((actuales) => [...actuales, productoVacio()])
  }

  const quitarProducto = (indice) => {
    setProductos((actuales) =>
      actuales.filter((_, index) => index !== indice)
    )
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const citaSeleccionada = citasDisponibles.find(
      (cita) => cita.id === Number(citaId)
    )

    if (!citaSeleccionada) {
      setError('Selecciona una cita.')
      return
    }

    const productosValidos = productos.map((producto) => {
      const cantidadNumero = Number(producto.cantidad)
      const productoSeleccionado = productosDisponibles.find(
        (opcion) => opcion.id === Number(producto.productoId)
      )

      return {
        productoId: Number(producto.productoId),
        nombre: productoSeleccionado?.nombre,
        cantidad: cantidadNumero,
      }
    })

    if (productosValidos.some((producto) => !producto.nombre)) {
      setError('Selecciona un producto para cada fila.')
      return
    }

    const idsProductos = productosValidos.map((producto) => producto.productoId)
    if (new Set(idsProductos).size !== idsProductos.length) {
      setError('No puedes agregar el mismo producto más de una vez.')
      return
    }

    const cantidadesValidas = productosValidos.every(
      ({ cantidad }) =>
        Number.isFinite(cantidad) &&
        cantidad > 0 &&
        cantidad <= 99999999.99
    )

    if (!cantidadesValidas) {
      setError('Cada cantidad debe estar entre 0.01 y 99999999.99.')
      return
    }

    setError('')
    setGuardando(true)

    try {
      await onSaved({
        ...(registroInicial ? { id: registroInicial.id } : {}),
        citaId: citaSeleccionada.id,
        cita: citaSeleccionada,
        productos: productosValidos,
        fichaTecnica: fichaTecnica.trim(),
        activo,
      })
    } catch (saveError) {
      setError(saveError.message || 'No se pudo guardar la asignación.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="text-[15px] text-[#3D2C33]"
      aria-busy={guardando}
    >
      <div className="space-y-4 p-4 md:p-6">
        <div>
          <label
            htmlFor="insumo-cita"
            className="mb-1 block text-sm font-semibold"
          >
            Cita *
          </label>
          <select
            id="insumo-cita"
            value={citaId}
            onChange={(event) => {
              setCitaId(event.target.value)
              setError('')
            }}
            required
            disabled={guardando}
            className={control}
          >
            <option value="">Selecciona una cita</option>
            {citasDisponibles.map((cita) => (
              <option key={cita.id} value={cita.id}>
                {cita.fecha} · {cita.horaInicio} · {cita.cliente} · {cita.servicio}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold">Productos e insumos</h2>
            <button
              type="button"
              onClick={agregarProducto}
              disabled={guardando}
              className={`rounded-[10px] border border-[#F4D4E0] px-3 py-2 text-sm font-semibold text-[#B83A6E] hover:bg-[#FDF6F8] disabled:opacity-60 ${focus}`}
            >
              + Agregar producto
            </button>
          </div>

          {productos.map((producto, indice) => (
            <div
              key={indice}
              className="grid gap-3 rounded-xl border border-[#F4D4E0] p-3 sm:grid-cols-[minmax(0,1fr)_160px_auto]"
            >
              <div>
                <label
                  htmlFor={`insumo-producto-${indice}`}
                  className="mb-1 block text-sm font-semibold"
                >
                  Producto/insumo *
                </label>
                <select
                  id={`insumo-producto-${indice}`}
                  value={producto.productoId}
                  onChange={(event) =>
                    actualizarProducto(indice, 'productoId', event.target.value)
                  }
                  required
                  disabled={guardando}
                  className={control}
                >
                  <option value="">Selecciona un producto</option>
                  {productosDisponibles.map((opcion) => (
                    <option key={opcion.id} value={opcion.id}>
                      {opcion.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`insumo-cantidad-${indice}`}
                  className="mb-1 block text-sm font-semibold"
                >
                  Cantidad *
                </label>
                <input
                  id={`insumo-cantidad-${indice}`}
                  type="number"
                  min="0.01"
                  max="99999999.99"
                  step="0.01"
                  value={producto.cantidad}
                  onChange={(event) =>
                    actualizarProducto(indice, 'cantidad', event.target.value)
                  }
                  required
                  disabled={guardando}
                  className={control}
                />
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => quitarProducto(indice)}
                  disabled={guardando || productos.length === 1}
                  aria-label={`Quitar producto ${indice + 1}`}
                  className={`min-h-11 rounded-[10px] border border-[#F4D4E0] px-3 text-sm font-semibold text-[#B3261E] hover:bg-[#FCE4E7] disabled:cursor-not-allowed disabled:opacity-40 ${focus}`}
                >
                  Quitar
                </button>
              </div>
            </div>
          ))}
        </div>

        <div>
          <label
            htmlFor="insumo-ficha-tecnica"
            className="mb-1 block text-sm font-semibold"
          >
            Ficha técnica
          </label>
          <textarea
            id="insumo-ficha-tecnica"
            value={fichaTecnica}
            onChange={(event) => setFichaTecnica(event.target.value)}
            maxLength={1000}
            rows={3}
            disabled={guardando}
            className={control}
          />
        </div>

        <div>
          <label
            htmlFor="insumo-estado"
            className="mb-1 block text-sm font-semibold"
          >
            Estado
          </label>
          <select
            id="insumo-estado"
            value={activo ? 'Activo' : 'Inactivo'}
            onChange={(event) => setActivo(event.target.value === 'Activo')}
            disabled={guardando}
            className={control}
          >
            <option>Activo</option>
            <option>Inactivo</option>
          </select>
        </div>

        {error && (
          <p role="alert" className="text-sm text-[#B3261E]">
            {error}
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-[#F4D4E0] p-4 sm:flex-row sm:justify-end md:p-6">
        <button
          type="button"
          onClick={onCancel}
          disabled={guardando}
          className={`min-h-11 rounded-[10px] border border-[#F4D4E0] bg-white px-5 text-sm font-semibold hover:bg-[#F4D4E0] disabled:opacity-60 ${focus}`}
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={guardando || citasDisponibles.length === 0}
          className={`min-h-11 rounded-[10px] bg-[#B83A6E] px-5 text-sm font-semibold text-white hover:brightness-90 disabled:opacity-60 ${focus}`}
        >
          {guardando ? 'Guardando...' : 'Guardar asignación'}
        </button>
      </div>
    </form>
  )
}

export default InsumosServiciosForm