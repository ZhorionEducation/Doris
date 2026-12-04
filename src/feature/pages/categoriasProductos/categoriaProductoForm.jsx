import { useState } from 'react'

const focus =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'

const control =
  `min-h-11 w-full rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-base text-[#3D2C33] ${focus}`

export const CategoriaProductoForm = ({ onCancel, onSaved }) => {
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [estado, setEstado] = useState('Activa')
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nombreLimpio = nombre.trim()
    if (!nombreLimpio) {
      setError('El nombre es obligatorio.')
      return
    }

    setError('')
    setGuardando(true)

    try {
      await onSaved({
        nombre: nombreLimpio,
        descripcion: descripcion.trim(),
        activa: estado === 'Activa',
      })
    } catch (apiError) {
      setError(apiError.message || 'No se pudo guardar la categoría.')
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
            htmlFor="nombre-categoria"
            className="mb-1 block text-sm font-semibold"
          >
            Nombre *
          </label>
          <input
            id="nombre-categoria"
            value={nombre}
            onChange={(event) => {
              setNombre(event.target.value)
              setError('')
            }}
            required
            maxLength={80}
            className={control}
          />
          {error && (
            <p role="alert" className="mt-1 text-sm text-[#B3261E]">
              {error}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="descripcion-categoria"
            className="mb-1 block text-sm font-semibold"
          >
            Descripción
          </label>
          <textarea
            id="descripcion-categoria"
            value={descripcion}
            onChange={(event) => setDescripcion(event.target.value)}
            maxLength={255}
            rows={3}
            className={control}
          />
        </div>

        <div>
          <label
            htmlFor="estado-categoria"
            className="mb-1 block text-sm font-semibold"
          >
            Estado
          </label>
          <select
            id="estado-categoria"
            value={estado}
            onChange={(event) => setEstado(event.target.value)}
            className={control}
          >
            <option>Activa</option>
            <option>Inactiva</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-[#F4D4E0] p-4 sm:flex-row sm:justify-end md:p-6">
        <button
          type="button"
          onClick={onCancel}
          disabled={guardando}
          className={`min-h-11 rounded-[10px] border border-[#F4D4E0] bg-white px-5 text-sm font-semibold hover:bg-[#F4D4E0] disabled:cursor-not-allowed disabled:opacity-60 ${focus}`}
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={guardando}
          className={`min-h-11 rounded-[10px] bg-[#B83A6E] px-5 text-sm font-semibold text-white hover:brightness-90 disabled:cursor-wait disabled:opacity-60 ${focus}`}
        >
          {guardando ? 'Guardando...' : 'Guardar categoría'}
        </button>
      </div>
    </form>
  )
}