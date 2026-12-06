import { useState } from 'react'

const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'
const control = `w-full rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3.5 py-2.5 text-[15px] text-[#3D2C33] ${focus}`

export const CategoriaProveedorEdit = ({
  categoria,
  categoriasExistentes = [],
  onCancel,
  onSaved,
}) => {
  const [nombre, setNombre] = useState(categoria.nombre || '')
  const [descripcion, setDescripcion] = useState(categoria.descripcion || '')
  const [estado, setEstado] = useState(categoria.estado || 'Activo')
  const [errores, setErrores] = useState({})
  const [confirmadoInactivar, setConfirmadoInactivar] = useState(false)

  const requiereConfirmacionInactivar =
    categoria.estado === 'Activo' &&
    estado === 'Inactivo' &&
    (categoria.proveedoresActivos ?? 0) > 0

  const validar = () => {
    const nuevosErrores = {}
    const nombreLimpio = nombre.trim()

    if (!nombreLimpio) {
      nuevosErrores.nombre = 'El nombre de la categoría es obligatorio.'
    } else if (nombreLimpio.length < 3) {
      nuevosErrores.nombre = 'El nombre debe tener al menos 3 caracteres.'
    } else {
      const duplicado = categoriasExistentes.some(
        (c) =>
          c.id !== categoria.id &&
          c.nombre.trim().toLowerCase() === nombreLimpio.toLowerCase()
      )
      if (duplicado) {
        nuevosErrores.nombre = 'Ya existe otra categoría con ese nombre.'
      }
    }

    if (!descripcion.trim()) {
      nuevosErrores.descripcion = 'La descripción es obligatoria.'
    }

    if (requiereConfirmacionInactivar && !confirmadoInactivar) {
      nuevosErrores.estado = `Esta categoría tiene ${categoria.proveedoresActivos} proveedor(es) activo(s). Marca la confirmación para inactivarla.`
    }

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validar()) return

    onSaved({
      ...categoria,
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      estado,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 px-6 py-5 text-[15px] text-[#3D2C33]" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="edit-cat-prov-nombre" className="block text-sm font-semibold text-[#3D2C33]">
            Nombre <span className="text-[#B3261E]">*</span>
          </label>
          <input
            id="edit-cat-prov-nombre"
            type="text"
            value={nombre}
            onChange={(e) => {
              setNombre(e.target.value)
              if (errores.nombre) setErrores((prev) => ({ ...prev, nombre: '' }))
            }}
            className={control}
          />
          {errores.nombre && (
            <p className="text-xs font-medium text-[#B3261E]">{errores.nombre}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="edit-cat-prov-estado" className="block text-sm font-semibold text-[#3D2C33]">
            Estado
          </label>
          <select
            id="edit-cat-prov-estado"
            value={estado}
            onChange={(e) => {
              setEstado(e.target.value)
              setConfirmadoInactivar(false)
              if (errores.estado) setErrores((prev) => ({ ...prev, estado: '' }))
            }}
            className={control}
          >
            <option value="Activo">Activo</option>
            <option value="Inactivo">Inactivo</option>
          </select>
        </div>
      </div>

      {requiereConfirmacionInactivar && (
        <label className="flex items-start gap-2.5 rounded-xl border border-[#F5C2C7] bg-[#FDF2F4] p-3 text-xs text-[#842029]">
          <input
            type="checkbox"
            checked={confirmadoInactivar}
            onChange={(e) => {
              setConfirmadoInactivar(e.target.checked)
              if (errores.estado) setErrores((prev) => ({ ...prev, estado: '' }))
            }}
            className="mt-0.5 accent-[#B83A6E]"
          />
          <span>
            Confirmo que deseo inactivar esta categoría aunque tenga{' '}
            <strong>{categoria.proveedoresActivos}</strong> proveedor(es) activo(s) asociado(s).
          </span>
        </label>
      )}

      {errores.estado && (
        <p className="text-xs font-medium text-[#B3261E]">{errores.estado}</p>
      )}

      <div className="space-y-1.5">
        <label htmlFor="edit-cat-prov-descripcion" className="block text-sm font-semibold text-[#3D2C33]">
          Descripción <span className="text-[#B3261E]">*</span>
        </label>
        <textarea
          id="edit-cat-prov-descripcion"
          rows={3}
          value={descripcion}
          onChange={(e) => {
            setDescripcion(e.target.value)
            if (errores.descripcion) setErrores((prev) => ({ ...prev, descripcion: '' }))
          }}
          className={control}
        />
        {errores.descripcion && (
          <p className="text-xs font-medium text-[#B3261E]">{errores.descripcion}</p>
        )}
      </div>

      <div className="flex justify-end gap-3 border-t border-[#F4D4E0] pt-4">
        <button
          type="button"
          onClick={onCancel}
          className={`rounded-[10px] border border-[#F4D4E0] bg-white px-5 py-2.5 text-sm font-semibold text-[#3D2C33] hover:bg-[#FDF6F8] ${focus}`}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className={`rounded-[10px] bg-[#B83A6E] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}
        >
          Guardar cambios
        </button>
      </div>
    </form>
  )
}

export default CategoriaProveedorEdit