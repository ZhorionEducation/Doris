import { useState } from 'react'
import Modal from '../../../routers/utils/modal'

const focus =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'

const control =
  `min-h-11 w-full rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-base text-[#3D2C33] ${focus}`

export const GestionServiciosEditModal = ({
  servicio,
  categoriasDisponibles,
  onClose,
  onSaved,
}) => {
  const [nombre, setNombre] = useState(servicio.nombre)
  const [categoriaId, setCategoriaId] = useState(
    String(servicio.categoriaId)
  )
  const [duracion, setDuracion] = useState(String(servicio.duracion))
  const [precioBase, setPrecioBase] = useState(
    String(servicio.precioBase)
  )
  const [descuento, setDescuento] = useState(String(servicio.descuento))
  const [descripcion, setDescripcion] = useState(
    servicio.descripcion ?? ''
  )
  const [observaciones, setObservaciones] = useState(
    servicio.observaciones ?? ''
  )
  const [activo, setActivo] = useState(servicio.activo)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nombreLimpio = nombre.trim()
    const duracionNumero = Number(duracion)
    const precioNumero = Number(precioBase)
    const descuentoNumero = Number(descuento)
    const categoriaSeleccionada = Number(categoriaId)

    if (!nombreLimpio) {
      setError('El nombre es obligatorio.')
      return
    }

    if (!Number.isInteger(categoriaSeleccionada)) {
      setError('Selecciona una categoría.')
      return
    }

    if (
      !Number.isInteger(duracionNumero) ||
      duracionNumero < 1 ||
      duracionNumero > 65535
    ) {
      setError('La duración debe ser un entero entre 1 y 65535 minutos.')
      return
    }

    if (
      !Number.isFinite(precioNumero) ||
      precioNumero < 0 ||
      precioNumero > 9999999999.99
    ) {
      setError('Revisa el precio base.')
      return
    }

    if (
      !Number.isFinite(descuentoNumero) ||
      descuentoNumero < 0 ||
      descuentoNumero > 100
    ) {
      setError('El descuento debe estar entre 0 y 100.')
      return
    }

    setError('')
    setGuardando(true)

    try {
      await onSaved({
        ...servicio,
        categoriaId: categoriaSeleccionada,
        categoria: categoriasDisponibles.find(
          (categoria) => categoria.id === categoriaSeleccionada
        )?.nombre,
        nombre: nombreLimpio,
        duracion: duracionNumero,
        precioBase: precioNumero,
        descuento: descuentoNumero,
        descripcion: descripcion.trim(),
        observaciones: observaciones.trim(),
        activo,
      })
    } catch (apiError) {
      setError(apiError.message || 'No se pudo actualizar el servicio.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <Modal
      title="Editar servicio"
      onClose={guardando ? () => {} : onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="text-[15px] text-[#3D2C33]"
        aria-busy={guardando}
      >
        <div className="grid gap-4 p-4 md:grid-cols-2 md:p-6">
          <div>
            <span className="mb-1 block text-sm font-semibold">Código</span>
            <code className="block rounded-md bg-[#F4D4E0] p-3 font-mono">
              {servicio.codigo}
            </code>
          </div>

          <div>
            <label
              htmlFor="editar-servicio-nombre"
              className="mb-1 block text-sm font-semibold"
            >
              Nombre *
            </label>
            <input
              id="editar-servicio-nombre"
              value={nombre}
              onChange={(event) => {
                setNombre(event.target.value)
                setError('')
              }}
              maxLength={120}
              required
              disabled={guardando}
              className={control}
            />
          </div>

          <div>
            <label
              htmlFor="editar-servicio-categoria"
              className="mb-1 block text-sm font-semibold"
            >
              Categoría *
            </label>
            <select
              id="editar-servicio-categoria"
              value={categoriaId}
              onChange={(event) => setCategoriaId(event.target.value)}
              required
              disabled={guardando}
              className={control}
            >
              {categoriasDisponibles.map((categoria) => (
                <option key={categoria.id} value={categoria.id}>
                  {categoria.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="editar-servicio-duracion"
              className="mb-1 block text-sm font-semibold"
            >
              Duración (minutos) *
            </label>
            <input
              id="editar-servicio-duracion"
              type="number"
              min="1"
              max="65535"
              step="1"
              value={duracion}
              onChange={(event) => setDuracion(event.target.value)}
              required
              disabled={guardando}
              className={control}
            />
          </div>

          <div>
            <label
              htmlFor="editar-servicio-precio"
              className="mb-1 block text-sm font-semibold"
            >
              Precio base (COP) *
            </label>
            <input
              id="editar-servicio-precio"
              type="number"
              min="0"
              max="9999999999.99"
              step="0.01"
              value={precioBase}
              onChange={(event) => setPrecioBase(event.target.value)}
              required
              disabled={guardando}
              className={control}
            />
          </div>

          <div>
            <label
              htmlFor="editar-servicio-descuento"
              className="mb-1 block text-sm font-semibold"
            >
              Descuento (%)
            </label>
            <input
              id="editar-servicio-descuento"
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={descuento}
              onChange={(event) => setDescuento(event.target.value)}
              disabled={guardando}
              className={control}
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="editar-servicio-descripcion"
              className="mb-1 block text-sm font-semibold"
            >
              Descripción
            </label>
            <textarea
              id="editar-servicio-descripcion"
              value={descripcion}
              onChange={(event) => setDescripcion(event.target.value)}
              rows={3}
              disabled={guardando}
              className={control}
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="editar-servicio-observaciones"
              className="mb-1 block text-sm font-semibold"
            >
              Observaciones
            </label>
            <textarea
              id="editar-servicio-observaciones"
              value={observaciones}
              onChange={(event) => setObservaciones(event.target.value)}
              rows={2}
              disabled={guardando}
              className={control}
            />
          </div>

          <div>
            <label
              htmlFor="editar-servicio-estado"
              className="mb-1 block text-sm font-semibold"
            >
              Estado
            </label>
            <select
              id="editar-servicio-estado"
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