import { useState } from 'react'
import Modal from '../../../routers/utils/modal'

const focus =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'

const control =
  `min-h-11 w-full rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-base text-[#3D2C33] ${focus}`

export const InsumosServiciosEditModal = ({
  registro,
  serviciosDisponibles,
  productosDisponibles,
  onClose,
  onSaved,
}) => {
  const [servicioCodigo, setServicioCodigo] = useState(
    registro.servicioCodigo
  )
  const [productoId, setProductoId] = useState(
    String(registro.productoId)
  )
  const [cantidad, setCantidad] = useState(String(registro.cantidad))
  const [observaciones, setObservaciones] = useState(
    registro.observaciones ?? ''
  )
  const [activo, setActivo] = useState(registro.activo)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()

    const cantidadNumero = Number(cantidad)

    if (!servicioCodigo) {
      setError('Selecciona un servicio.')
      return
    }

    if (!Number.isInteger(Number(productoId))) {
      setError('Selecciona un producto.')
      return
    }

    if (
      !Number.isFinite(cantidadNumero) ||
      cantidadNumero <= 0 ||
      cantidadNumero > 99999999.99
    ) {
      setError('La cantidad debe estar entre 0.01 y 99999999.99.')
      return
    }

    setError('')
    setGuardando(true)

    try {
      await onSaved({
        ...registro,
        servicioCodigo,
        servicio:
          serviciosDisponibles.find(
            (servicio) => servicio.codigo === servicioCodigo
          )?.nombre,
        productoId: Number(productoId),
        insumo:
          productosDisponibles.find(
            (producto) => producto.id === Number(productoId)
          )?.nombre,
        cantidad: cantidadNumero,
        observaciones: observaciones.trim(),
        activo,
      })
    } catch (apiError) {
      setError(apiError.message || 'No se pudo actualizar la asignación.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <Modal
      title="Editar insumo del servicio"
      onClose={guardando ? () => {} : onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="text-[15px] text-[#3D2C33]"
        aria-busy={guardando}
      >
        <div className="grid gap-4 p-4 md:grid-cols-2 md:p-6">
          <div>
            <label
              htmlFor="editar-insumo-servicio"
              className="mb-1 block text-sm font-semibold"
            >
              Servicio *
            </label>
            <select
              id="editar-insumo-servicio"
              value={servicioCodigo}
              onChange={(event) => setServicioCodigo(event.target.value)}
              required
              disabled={guardando}
              className={control}
            >
              {serviciosDisponibles.map((servicio) => (
                <option key={servicio.codigo} value={servicio.codigo}>
                  {servicio.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="editar-insumo-producto"
              className="mb-1 block text-sm font-semibold"
            >
              Producto/insumo *
            </label>
            <select
              id="editar-insumo-producto"
              value={productoId}
              onChange={(event) => setProductoId(event.target.value)}
              required
              disabled={guardando}
              className={control}
            >
              {productosDisponibles.map((producto) => (
                <option key={producto.id} value={producto.id}>
                  {producto.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="editar-insumo-cantidad"
              className="mb-1 block text-sm font-semibold"
            >
              Cantidad *
            </label>
            <input
              id="editar-insumo-cantidad"
              type="number"
              min="0.01"
              max="99999999.99"
              step="0.01"
              value={cantidad}
              onChange={(event) => setCantidad(event.target.value)}
              required
              disabled={guardando}
              className={control}
            />
          </div>

          <div>
            <label
              htmlFor="editar-insumo-estado"
              className="mb-1 block text-sm font-semibold"
            >
              Estado
            </label>
            <select
              id="editar-insumo-estado"
              value={activo ? 'Activo' : 'Inactivo'}
              onChange={(event) => setActivo(event.target.value === 'Activo')}
              disabled={guardando}
              className={control}
            >
              <option>Activo</option>
              <option>Inactivo</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="editar-insumo-observaciones"
              className="mb-1 block text-sm font-semibold"
            >
              Observaciones
            </label>
            <textarea
              id="editar-insumo-observaciones"
              value={observaciones}
              onChange={(event) => setObservaciones(event.target.value)}
              maxLength={255}
              rows={3}
              disabled={guardando}
              className={control}
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-[#B3261E] md:col-span-2">
              {error}
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-[#F4D4E0] p-4 sm:flex-row sm:justify-end md:p-6">
          <button
            type="button"
            onClick={onClose}
            disabled={guardando}
            className={`min-h-11 rounded-[10px] border border-[#F4D4E0] bg-white px-5 text-sm font-semibold hover:bg-[#F4D4E0] disabled:opacity-60 ${focus}`}
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={guardando}
            className={`min-h-11 rounded-[10px] bg-[#B83A6E] px-5 text-sm font-semibold text-white hover:brightness-90 disabled:opacity-60 ${focus}`}
          >
            {guardando ? 'Guardando...' : 'Guardar cambios'}
          </button>
        </div>
      </form>
    </Modal>
  )
}