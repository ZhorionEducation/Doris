import { useState } from 'react'

const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'
const control = `w-full rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-[15px] text-[#3D2C33] ${focus}`

export const CategoriaProveedorForm = ({
  categoriasExistentes = [],
  onCancel,
  onSaved,
}) => {
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [estado, setEstado] = useState('Activo')
  const [errores, setErrores] = useState({})

  const validar = () => {
    const nuevosErrores = {}
    const nombreLimpio = nombre.trim()

    if (!nombreLimpio) {
      nuevosErrores.nombre = 'El nombre de la categoría es obligatorio.'
    } else if (nombreLimpio.length < 3) {
      nuevosErrores.nombre = 'El nombre debe tener al menos 3 caracteres.'
    } else {
      // CA-COM-26: Validar que el nombre no exista previamente
      const duplicado = categoriasExistentes.some(
        (c) => c.nombre.trim().toLowerCase() === nombreLimpio.toLowerCase()
      )
      if (duplicado) {
        nuevosErrores.nombre = 'Ya existe una categoría de proveedor con ese nombre.'
      }
    }

    if (!descripcion.trim()) {
      nuevosErrores.descripcion = 'La descripción es obligatoria.'
    }

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validar()) return

    onSaved({
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      estado,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-1 text-[15px] text-[#3D2C33]" noValidate>
      <div className="space-y-1">
        <label htmlFor="cat-prov-nombre" className="block text-sm font-semibold">
          Nombre <span className="text-[#B3261E]">*</span>
        </label>
        <input
          id="cat-prov-nombre"
          type="text"
          value={nombre}
          onChange={(e) => {
            setNombre(e.target.value)
            if (errores.nombre) setErrores((prev) => ({ ...prev, nombre: '' }))
          }}
          placeholder="Ej. Cosméticos naturales"
          className={control}
        />
        {errores.nombre && (
          <p className="text-xs font-medium text-[#B3261E]">{errores.nombre}</p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="cat-prov-descripcion" className="block text-sm font-semibold">
          Descripción <span className="text-[#B3261E]">*</span>
        </label>
        <textarea
          id="cat-prov-descripcion"
          rows={3}
          value={descripcion}
          onChange={(e) => {
            setDescripcion(e.target.value)
            if (errores.descripcion) setErrores((prev) => ({ ...prev, descripcion: '' }))
          }}
          placeholder="Describe qué tipo de productos o insumos agrupa esta categoría"
          className={control}
        />
        {errores.descripcion && (
          <p className="text-xs font-medium text-[#B3261E]">{errores.descripcion}</p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="cat-prov-estado" className="block text-sm font-semibold">
          Estado
        </label>
        <select
          id="cat-prov-estado"
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          className={control}
        >
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className={`rounded-[10px] border border-[#D9BCC8] bg-white px-4 py-2.5 text-sm font-semibold text-[#3D2C33] hover:bg-[#FDF6F8] ${focus}`}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className={`rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}
        >
          Guardar categoría
        </button>
      </div>
    </form>
  )
}

export default CategoriaProveedorForm