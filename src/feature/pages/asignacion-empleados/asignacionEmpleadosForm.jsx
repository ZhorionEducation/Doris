import { useState } from 'react'

const TURNOS = [
  'Mañana (08:00 - 13:00)',
  'Tarde (13:00 - 18:00)',
  'Jornada completa (08:00 - 18:00)',
]

const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'
const control = `w-full rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-[15px] text-[#3D2C33] ${focus}`
const labelCls = 'mb-1.5 block text-sm font-semibold text-[#3D2C33]'

export default function AsignacionForm({ empleados, servicios, asignacionesExistentes, onCancel, onSaved }) {
  const [form, setForm] = useState({
    empleado_documento: '',
    servicio_codigo: '',
    turno: TURNOS[0],
    fecha_asignacion: new Date().toISOString().split('T')[0],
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

    if (!form.empleado_documento || !form.servicio_codigo || !form.fecha_asignacion) {
      setError('Empleado, servicio y fecha de asignación son obligatorios.')
      return
    }

    // CA-SER-16: Validar que el empleado se encuentre activo antes de asignarlo
    const empleado = empleados.find((emp) => emp.documento === form.empleado_documento)
    if (!empleado || empleado.estado !== 'Activo') {
      setError('El empleado seleccionado se encuentra inactivo y no puede ser asignado.')
      return
    }

    // Evitar duplicidad (UNIQUE KEY servicio_codigo + empleado_documento en BD)
    const yaAsignado = asignacionesExistentes.some(
      (a) =>
        a.empleado_documento === form.empleado_documento &&
        a.servicio_codigo === form.servicio_codigo
    )
    if (yaAsignado) {
      setError('Este empleado ya se encuentra asignado al servicio seleccionado.')
      return
    }

    onSaved({
      empleado_documento: form.empleado_documento,
      servicio_codigo: form.servicio_codigo,
      turno: form.turno,
      fecha_asignacion: form.fecha_asignacion,
      observaciones: form.observaciones.trim(),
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

      <div>
        <label htmlFor="empleado_documento" className={labelCls}>Empleado / Profesional *</label>
        <select
          id="empleado_documento"
          name="empleado_documento"
          value={form.empleado_documento}
          onChange={handleChange}
          className={control}
        >
          <option value="">Selecciona un empleado activo</option>
          {empleados.map((emp) => (
            <option key={emp.documento} value={emp.documento}>
              {emp.nombre} - CC {emp.documento} {emp.estado !== 'Activo' ? '(Inactivo)' : ''}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="servicio_codigo" className={labelCls}>Servicio a asignar *</label>
        <select
          id="servicio_codigo"
          name="servicio_codigo"
          value={form.servicio_codigo}
          onChange={handleChange}
          className={control}
        >
          <option value="">Selecciona un servicio</option>
          {servicios.map((srv) => (
            <option key={srv.codigo} value={srv.codigo}>
              {srv.codigo} - {srv.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="turno" className={labelCls}>Turno / Disponibilidad *</label>
          <select id="turno" name="turno" value={form.turno} onChange={handleChange} className={control}>
            {TURNOS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="fecha_asignacion" className={labelCls}>Fecha de asignación *</label>
          <input
            id="fecha_asignacion"
            type="date"
            name="fecha_asignacion"
            value={form.fecha_asignacion}
            onChange={handleChange}
            className={control}
          />
        </div>
      </div>

      <div>
        <label htmlFor="estado" className={labelCls}>Estado</label>
        <select id="estado" name="estado" value={form.estado} onChange={handleChange} className={control}>
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>
      </div>

      <div>
        <label htmlFor="observaciones" className={labelCls}>Observaciones</label>
        <textarea
          id="observaciones"
          name="observaciones"
          rows={2}
          value={form.observaciones}
          onChange={handleChange}
          placeholder="Notas sobre cabina, especialidad o disponibilidad..."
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
          Guardar asignación
        </button>
      </footer>
    </form>
  )
}