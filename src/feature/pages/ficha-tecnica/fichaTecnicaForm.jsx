import { useState } from 'react'

const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'
const control = `w-full rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-[15px] text-[#3D2C33] ${focus}`
const labelCls = 'mb-1.5 block text-sm font-semibold text-[#3D2C33]'

export default function FichaTecnicaForm({ servicios, fichasExistentes, onCancel, onSaved }) {
  const [form, setForm] = useState({
    codigo: '',
    nombre: '',
    servicio_codigo: '',
    descripcion: '',
    observaciones: '',
    estado: 'Activo',
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const codigo = form.codigo.trim()
    const nombre = form.nombre.trim()
    const descripcion = form.descripcion.trim()
    const observaciones = form.observaciones.trim()

    if (!codigo || !nombre || !form.servicio_codigo) {
      setError('Código, nombre y servicio asociado son campos obligatorios.')
      return
    }
    if (codigo.length > 20) {
      setError('El código no puede exceder los 20 caracteres.')
      return
    }
    if (nombre.length > 120) {
      setError('El nombre no puede exceder los 120 caracteres.')
      return
    }
    if (fichasExistentes.some((f) => f.codigo.toLowerCase() === codigo.toLowerCase())) {
      setError('Ya existe una ficha técnica registrada con ese código.')
      return
    }

    // CA-SER-12: Validar que el servicio asociado exista y esté Activo
    const servicioSeleccionado = servicios.find((s) => s.codigo === form.servicio_codigo)
    if (!servicioSeleccionado || servicioSeleccionado.estado !== 'Activo') {
      setError('El servicio seleccionado debe estar activo para asociarle una ficha técnica.')
      return
    }

    onSaved({
      codigo,
      nombre,
      servicio_codigo: form.servicio_codigo,
      descripcion,
      observaciones,
      estado: form.estado,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-5 text-[15px] text-[#3D2C33] md:p-6">
      {error && (
        <p className="rounded-[10px] border border-[#F5C2C7] bg-[#FDF2F4] px-3 py-2 text-sm text-[#B3261E]">
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="codigo" className={labelCls}>Código *</label>
          <input
            id="codigo"
            name="codigo"
            maxLength={20}
            value={form.codigo}
            onChange={handleChange}
            placeholder="FT-004"
            className={control}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="nombre" className={labelCls}>Nombre de la ficha *</label>
          <input
            id="nombre"
            name="nombre"
            maxLength={120}
            value={form.nombre}
            onChange={handleChange}
            placeholder="Protocolo Hidratación Corporal"
            className={control}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="servicio_codigo" className={labelCls}>Servicio asociado *</label>
          <select
            id="servicio_codigo"
            name="servicio_codigo"
            value={form.servicio_codigo}
            onChange={handleChange}
            className={control}
          >
            <option value="">Selecciona un servicio activo</option>
            {servicios
              .filter((s) => s.estado === 'Activo')
              .map((srv) => (
                <option key={srv.codigo} value={srv.codigo}>
                  {srv.codigo} - {srv.nombre}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label htmlFor="estado" className={labelCls}>Estado</label>
          <select
            id="estado"
            name="estado"
            value={form.estado}
            onChange={handleChange}
            className={control}
          >
            <option value="Activo">Activo</option>
            <option value="Inactivo">Inactivo</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="descripcion" className={labelCls}>Descripción / Procedimiento</label>
        <textarea
          id="descripcion"
          name="descripcion"
          rows={3}
          value={form.descripcion}
          onChange={handleChange}
          placeholder="Describe paso a paso el procedimiento del servicio..."
          className={control}
        />
      </div>

      <div>
        <label htmlFor="observaciones" className={labelCls}>Observaciones y precauciones</label>
        <textarea
          id="observaciones"
          name="observaciones"
          rows={2}
          value={form.observaciones}
          onChange={handleChange}
          placeholder="Contraindicaciones, alergias o recomendaciones..."
          className={control}
        />
      </div>

      <footer className="flex flex-col-reverse gap-3 border-t border-[#F4D4E0] pt-4 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className={`min-h-11 rounded-[10px] border border-[#F4D4E0] bg-white px-5 text-sm font-semibold hover:bg-[#F4D4E0] ${focus}`}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className={`min-h-11 rounded-[10px] bg-[#B83A6E] px-5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}
        >
          Guardar ficha técnica
        </button>
      </footer>
    </form>
  )
}