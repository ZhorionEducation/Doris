import { useState } from 'react'

const focus =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'

const control =
  `min-h-11 w-full rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-base text-[#3D2C33] ${focus}`

const RolesForm = ({ onCancel, onSaved }) => {
  const [codigo, setCodigo] = useState('')
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [activo, setActivo] = useState(true)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()

    const codigoLimpio = codigo.trim()
    const nombreLimpio = nombre.trim()

    if (!codigoLimpio || !nombreLimpio) {
      setError('El código y el nombre son obligatorios.')
      return
    }

    setError('')
    setGuardando(true)

    try {
      await onSaved({
        codigo: codigoLimpio,
        nombre: nombreLimpio,
        descripcion: descripcion.trim(),
        activo,
      })
    } catch (apiError) {
      setError(apiError.message || 'No se pudo guardar el rol.')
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
      <div className="grid gap-4 p-4 md:grid-cols-2 md:p-6">
        <div>
          <label htmlFor="rol-codigo" className="mb-1 block text-sm font-semibold">
            Código *
          </label>
          <input
            id="rol-codigo"
            value={codigo}
            onChange={(event) => {
              setCodigo(event.target.value)
              setError('')
            }}
            maxLength={20}
            required
            disabled={guardando}
            className={control}
          />
        </div>

        <div>
          <label htmlFor="rol-nombre" className="mb-1 block text-sm font-semibold">
            Nombre *
          </label>
          <input
            id="rol-nombre"
            value={nombre}
            onChange={(event) => {
              setNombre(event.target.value)
              setError('')
            }}
            maxLength={60}
            required
            disabled={guardando}
            className={control}
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="rol-descripcion"
            className="mb-1 block text-sm font-semibold"
          >
            Descripción
          </label>
          <textarea
            id="rol-descripcion"
            value={descripcion}
            onChange={(event) => setDescripcion(event.target.value)}
            maxLength={255}
            rows={3}
            disabled={guardando}
            className={control}
          />
        </div>

        <div>
          <label htmlFor="rol-estado" className="mb-1 block text-sm font-semibold">
            Estado
          </label>
          <select
            id="rol-estado"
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
          onClick={onCancel}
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
          {guardando ? 'Guardando...' : 'Guardar rol'}
        </button>
      </div>
    </form>
  )
}

export default RolesForm