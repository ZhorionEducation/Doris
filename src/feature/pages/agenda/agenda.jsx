import { useState } from 'react'
import Modal from '../../../routers/utils/modal'

// Datos de ejemplo
const citas = [
  { id: 1, fecha: '01/11/2026', horaInicio: '09:00', horaFin: '10:00', cliente: 'Ana Rodríguez', servicio: 'Limpieza Facial Profunda', profesional: 'Laura Gómez', cabina: 'Cabina 1', estadoCita: 'Confirmada', observaciones: 'Cliente nueva' },
  { id: 2, fecha: '01/11/2026', horaInicio: '10:30', horaFin: '11:30', cliente: 'Carlos Mejía', servicio: 'Masaje Relajante', profesional: 'Camilo Herrera', cabina: 'Cabina 2', estadoCita: 'Pendiente', observaciones: '' },
  { id: 3, fecha: '02/11/2026', horaInicio: '14:00', horaFin: '15:00', cliente: 'María Torres', servicio: 'Manicure Semipermanente', profesional: 'Laura Gómez', cabina: 'Cabina 3', estadoCita: 'Cancelada', observaciones: 'Canceló por enfermedad' },
  { id: 4, fecha: '03/11/2026', horaInicio: '11:00', horaFin: '12:00', cliente: 'Sofía Vargas', servicio: 'Depilación Láser', profesional: 'Juan Pérez', cabina: 'Cabina 1', estadoCita: 'Confirmada', observaciones: 'Segunda sesión' },
  { id: 5, fecha: '04/11/2026', horaInicio: '16:00', horaFin: '17:00', cliente: 'Luis Herrera', servicio: 'Tratamiento Capilar', profesional: 'Camilo Herrera', cabina: 'Cabina 4', estadoCita: 'Pendiente', observaciones: '' },
]

const parseFecha = (fecha) => {
  const [dia, mes, anio] = fecha.split('/').map(Number)
  return new Date(anio, mes - 1, dia)
}

const formatoFecha = (fecha) => {
  const dia = String(fecha.getDate()).padStart(2, '0')
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  return `${dia}/${mes}/${fecha.getFullYear()}`
}

const camposCita = {
  fecha: 'Fecha',
  horaInicio: 'Hora inicio',
  horaFin: 'Hora fin',
  cliente: 'Cliente',
  servicio: 'Servicio',
  profesional: 'Profesional',
  cabina: 'Cabina',
  estadoCita: 'Estado de la cita',
  observaciones: 'Observaciones',
}

// Iconos de línea (trazo 1.8, 20 x 20)
const Svg = ({ children, className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {children}
  </svg>
)
const IconPlus   = () => <Svg><path d="M12 5v14M5 12h14" /></Svg>
const IconEdit   = () => <Svg className="h-3.5 w-3.5"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" /></Svg>
const IconTrash  = () => <Svg className="h-3.5 w-3.5"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></Svg>
const IconSearch = () => <Svg><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></Svg>

const focus   = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'
const control = `rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-[15px] text-[#3D2C33] ${focus}`
const eventoClase = {
  Confirmada: 'border-l-[#4B9B72] bg-[#E3F3EA]',
  Pendiente: 'border-l-[#D89A25] bg-[#FDF1D3]',
  Cancelada: 'border-l-[#D45B68] bg-[#FCE4E7]',
}

export const Agenda = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [registros, setRegistros] = useState(citas)
  const [actionModal, setActionModal] = useState(null)
  const [formData, setFormData] = useState(null)
  const [mesVisible, setMesVisible] = useState(() => {
    const primeraCita = parseFecha(citas[0].fecha)
    return new Date(primeraCita.getFullYear(), primeraCita.getMonth(), 1)
  })
  const [fechaHoy] = useState(() => formatoFecha(new Date()))
  const [busqueda, setBusqueda] = useState('')
  const [estadoFiltro, setEstadoFiltro] = useState('')

  const openAction = (mode, cita) => {
    setActionModal({ mode, item: cita })
    setFormData(mode === 'edit' ? { ...cita } : null)
  }
  const closeAction = () => {
    setActionModal(null)
    setFormData(null)
  }
  const saveEdit = (event) => {
    event.preventDefault()
    setRegistros((actuales) => actuales.map((cita) => (
      cita.id === actionModal.item.id ? formData : cita
    )))
    closeAction()
  }
  const cancelSelected = () => {
    setRegistros((actuales) => actuales.map((cita) => (
      cita.id === actionModal.item.id ? { ...cita, estadoCita: 'Cancelada' } : cita
    )))
    closeAction()
  }

  const primerDia = new Date(mesVisible.getFullYear(), mesVisible.getMonth(), 1)
  const desplazamiento = (primerDia.getDay() + 6) % 7
  const diasEnMes = new Date(mesVisible.getFullYear(), mesVisible.getMonth() + 1, 0).getDate()
  const cantidadCeldas = Math.ceil((desplazamiento + diasEnMes) / 7) * 7
  const diasCalendario = Array.from({ length: cantidadCeldas }, (_, indice) => (
    new Date(mesVisible.getFullYear(), mesVisible.getMonth(), indice - desplazamiento + 1)
  ))
  const citasFiltradas = registros.filter((cita) => {
    const coincideEstado = !estadoFiltro || cita.estadoCita === estadoFiltro
    const texto = `${cita.cliente} ${cita.servicio} ${cita.profesional}`.toLocaleLowerCase()
    return coincideEstado && texto.includes(busqueda.trim().toLocaleLowerCase())
  })
  const nombreMes = mesVisible.toLocaleDateString('es-CO', { month: 'long', year: 'numeric' })

  return (
    <section className="mx-auto max-w-[1800px] space-y-6 px-4 py-8 text-[15px] text-[#3D2C33] md:px-10 md:py-10">
      <header>
        <h1 className="text-2xl font-bold leading-tight md:text-[28px]">Agenda</h1>
        <p className="mt-1 max-w-[70ch] text-[#6B5A64]">
          Organiza las citas del spa por día y consulta de un vistazo sus horarios y estados.
        </p>
      </header>

      <div className="rounded-xl border border-[#F4D4E0] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#F4D4E0] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Mes anterior"
                onClick={() => setMesVisible(new Date(mesVisible.getFullYear(), mesVisible.getMonth() - 1, 1))}
                className={`grid h-10 w-10 place-items-center rounded-[10px] border border-[#F4D4E0] text-xl text-[#B83A6E] hover:bg-[#FDF6F8] ${focus}`}
              >
                ‹
              </button>
              <h2 aria-live="polite" className="min-w-[155px] text-center text-lg font-bold capitalize md:min-w-[210px] md:text-xl">
                {nombreMes}
              </h2>
              <button
                type="button"
                aria-label="Mes siguiente"
                onClick={() => setMesVisible(new Date(mesVisible.getFullYear(), mesVisible.getMonth() + 1, 1))}
                className={`grid h-10 w-10 place-items-center rounded-[10px] border border-[#F4D4E0] text-xl text-[#B83A6E] hover:bg-[#FDF6F8] ${focus}`}
              >
                ›
              </button>
              <button
                type="button"
                onClick={() => {
                  const fechaActual = new Date()
                  setMesVisible(new Date(fechaActual.getFullYear(), fechaActual.getMonth(), 1))
                }}
                className={`rounded-[10px] border border-[#F4D4E0] px-3 py-2 text-sm font-semibold text-[#6B5A64] hover:bg-[#FDF6F8] ${focus}`}
              >
                Hoy
              </button>
            </div>
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className={`inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}
            >
              <IconPlus /> Crear cita
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-[minmax(220px,1fr)_200px]">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6B5A64]"><IconSearch /></span>
              <input
                type="search"
                value={busqueda}
                onChange={(event) => setBusqueda(event.target.value)}
                placeholder="Buscar cliente, servicio o profesional"
                aria-label="Buscar cliente, servicio o profesional"
                className={`w-full pl-10 ${control}`}
              />
            </div>
            <select aria-label="Filtrar por estado" value={estadoFiltro} onChange={(event) => setEstadoFiltro(event.target.value)} className={control}>
              <option value="">Todos los estados</option>
              <option>Confirmada</option>
              <option>Pendiente</option>
              <option>Cancelada</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-7 border-b border-[#F4D4E0] bg-[#FDF6F8] text-center text-[11px] font-semibold uppercase tracking-wide text-[#6B5A64] sm:text-sm">
          {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((dia) => (
            <div key={dia} className="px-1 py-3 sm:px-2">{dia}</div>
          ))}
        </div>
        <div role="grid" aria-label={`Calendario de ${nombreMes}`} className="grid grid-cols-7">
          {diasCalendario.map((dia) => {
            const fecha = formatoFecha(dia)
            const delMesActual = dia.getMonth() === mesVisible.getMonth()
            const citasDelDia = citasFiltradas.filter((cita) => cita.fecha === fecha)
            return (
              <div
                role="gridcell"
                key={fecha}
                aria-label={`${dia.getDate()} de ${dia.toLocaleDateString('es-CO', { month: 'long' })}${citasDelDia.length ? `, ${citasDelDia.length} citas` : ''}`}
                className={`min-h-[105px] border-b border-r border-[#F4D4E0] p-1.5 sm:min-h-[150px] sm:p-2 ${delMesActual ? 'bg-white' : 'bg-[#FCFAFB] text-[#B9AEB3]'}`}
              >
                <div className={`mb-1.5 grid h-7 w-7 place-items-center rounded-full text-xs font-semibold sm:mb-2 sm:h-8 sm:w-8 sm:text-sm ${fecha === fechaHoy ? 'bg-[#B83A6E] text-white' : ''}`}>
                  {dia.getDate()}
                </div>
                <div className="space-y-1">
                  {citasDelDia.map((cita) => (
                    <article key={cita.id} className={`rounded-md border-l-[3px] px-1.5 py-1 text-[10px] leading-tight text-[#3D2C33] sm:px-2 sm:py-1.5 sm:text-xs ${eventoClase[cita.estadoCita]}`}>
                      <button
                        type="button"
                        onClick={() => openAction('detail', cita)}
                        className={`block w-full truncate text-left font-bold ${focus}`}
                        aria-label={`Ver cita de ${cita.cliente}, ${cita.horaInicio}`}
                      >
                        {cita.horaInicio} {cita.cliente}
                      </button>
                      <p className="hidden truncate text-[#6B5A64] sm:block">{cita.servicio}</p>
                      <div className="mt-1 flex justify-end gap-1">
                        <button type="button" title="Editar cita" aria-label={`Editar cita de ${cita.cliente}`} onClick={() => openAction('edit', cita)} className={`rounded p-0.5 text-[#6B4FA8] hover:bg-white/70 ${focus}`}><IconEdit /></button>
                        <button type="button" title="Cancelar cita" aria-label={`Cancelar cita de ${cita.cliente}`} onClick={() => openAction('cancel', cita)} className={`rounded p-0.5 text-[#B3261E] hover:bg-white/70 ${focus}`}><IconTrash /></button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm text-[#6B5A64]">
          <span>{citasFiltradas.filter((cita) => parseFecha(cita.fecha).getMonth() === mesVisible.getMonth() && parseFecha(cita.fecha).getFullYear() === mesVisible.getFullYear()).length} citas en este mes</span>
          <div className="flex flex-wrap gap-3">
            {Object.entries(eventoClase).map(([estado, clase]) => (
              <span key={estado} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className={`h-3 w-3 rounded-sm border-l-[3px] ${clase}`} />
                {estado}
              </span>
            ))}
          </div>
        </div>
      </div>

      {isCreateModalOpen && (
        <Modal title="Crear cita" onClose={() => setIsCreateModalOpen(false)}>
          <div className="space-y-4 p-1">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-[#3D2C33]">Fecha</label>
                <input type="date" className={`w-full ${control}`} />
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-[#3D2C33]">Hora inicio</label>
                <input type="time" className={`w-full ${control}`} />
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-[#3D2C33]">Hora fin</label>
                <input type="time" className={`w-full ${control}`} />
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-[#3D2C33]">Cliente</label>
                <select className={`w-full ${control}`}>
                  <option value="">Seleccionar cliente</option>
                  <option>Ana Rodríguez</option>
                  <option>Carlos Mejía</option>
                  <option>María Torres</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-[#3D2C33]">Servicio</label>
                <select className={`w-full ${control}`}>
                  <option value="">Seleccionar servicio</option>
                  <option>Limpieza Facial Profunda</option>
                  <option>Masaje Relajante</option>
                  <option>Manicure Semipermanente</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-[#3D2C33]">Profesional</label>
                <select className={`w-full ${control}`}>
                  <option value="">Seleccionar profesional</option>
                  <option>Laura Gómez</option>
                  <option>Camilo Herrera</option>
                  <option>Juan Pérez</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-[#3D2C33]">Cabina</label>
                <select className={`w-full ${control}`}>
                  <option value="">Seleccionar cabina</option>
                  <option>Cabina 1</option>
                  <option>Cabina 2</option>
                  <option>Cabina 3</option>
                  <option>Cabina 4</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-[#3D2C33]">Estado de la cita</label>
                <select className={`w-full ${control}`}>
                  <option value="Pendiente">Pendiente</option>
                  <option value="Confirmada">Confirmada</option>
                  <option value="Cancelada">Cancelada</option>
                </select>
              </div>
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-semibold text-[#3D2C33]">Observaciones</label>
              <textarea rows={3} placeholder="Observaciones adicionales..." className={`w-full resize-none ${control}`} />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setIsCreateModalOpen(false)} className={`rounded-[10px] border border-[#D9BCC8] px-4 py-2.5 text-sm font-semibold text-[#3D2C33] hover:bg-[#FDF6F8] ${focus}`}>
                Cancelar
              </button>
              <button type="button" className={`rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}>
                Guardar
              </button>
            </div>
          </div>
        </Modal>
      )}
      {actionModal && actionModal.mode === 'detail' && (
        <Modal title={`Detalle de cita N.º ${actionModal.item.id}`} onClose={closeAction}>
          <dl className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
            {Object.entries(camposCita).map(([campo, etiqueta]) => (
              <div key={campo}><dt className="text-sm font-semibold text-[#6B5A64]">{etiqueta}</dt><dd className="mt-1">{actionModal.item[campo] || '—'}</dd></div>
            ))}
          </dl>
        </Modal>
      )}
      {actionModal && actionModal.mode === 'edit' && (
        <Modal title={`Editar cita N.º ${actionModal.item.id}`} onClose={closeAction}>
          <form onSubmit={saveEdit} className="space-y-4 p-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {Object.entries(camposCita).map(([campo, etiqueta]) => (
                <label key={campo} className="space-y-1">
                  <span className="block text-sm font-semibold text-[#3D2C33]">{etiqueta}</span>
                  {campo === 'estadoCita' ? (
                    <select value={formData[campo]} onChange={(event) => setFormData({ ...formData, [campo]: event.target.value })} className={`w-full ${control}`}>
                      <option>Confirmada</option><option>Pendiente</option><option>Cancelada</option>
                    </select>
                  ) : (
                    <input type="text" value={formData[campo]} onChange={(event) => setFormData({ ...formData, [campo]: event.target.value })} className={`w-full ${control}`} />
                  )}
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={closeAction} className={`rounded-[10px] border border-[#D9BCC8] px-4 py-2.5 text-sm font-semibold text-[#3D2C33] ${focus}`}>Cancelar</button>
              <button type="submit" className={`rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white ${focus}`}>Guardar cambios</button>
            </div>
          </form>
        </Modal>
      )}
      {actionModal && actionModal.mode === 'cancel' && (
        <Modal title="Cancelar cita" onClose={closeAction}>
          <div className="space-y-5 p-5">
            <p>¿Seguro que deseas cancelar la cita de <strong>{actionModal.item.cliente}</strong> el {actionModal.item.fecha}?</p>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={closeAction} className={`rounded-[10px] border border-[#D9BCC8] px-4 py-2.5 text-sm font-semibold text-[#3D2C33] ${focus}`}>Volver</button>
              <button type="button" onClick={cancelSelected} className={`rounded-[10px] bg-[#B3261E] px-4 py-2.5 text-sm font-semibold text-white ${focus}`}>Cancelar cita</button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}

