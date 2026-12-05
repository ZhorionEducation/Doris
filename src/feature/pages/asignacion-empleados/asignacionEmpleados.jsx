import { useState, useMemo } from 'react'
import Modal from '../../../routers/utils/modal'
import AsignacionForm from './asignacionEmpleadosForm'
import { AsignacionDetailModal } from './asignacionEmpleadosDetailModal'
import AsignacionEdit from './asignacionEmpleadosEditModal'
import { ConfirmDeleteModal } from '../../components/ConfirmDeleteModal'

const EMPLEADOS_MOCK = [
  { documento: '1017890001', nombre: 'Valentina Arango Gil', rol: 'Esteticista', estado: 'Activo' },
  { documento: '1017890002', nombre: 'Natalia Pérez Zapata', rol: 'Esteticista', estado: 'Activo' },
  { documento: '1017890003', nombre: 'Camila Restrepo Vélez', rol: 'Esteticista', estado: 'Inactivo' },
]

const SERVICIOS_MOCK = [
  { codigo: 'SRV-001', nombre: 'Limpieza facial profunda', duracion: '60 min' },
  { codigo: 'SRV-002', nombre: 'Masaje relajante', duracion: '60 min' },
  { codigo: 'SRV-003', nombre: 'Masaje descontracturante', duracion: '90 min' },
  { codigo: 'SRV-004', nombre: 'Hidratación corporal', duracion: '75 min' },
  { codigo: 'SRV-005', nombre: 'Depilación con cera de piernas', duracion: '45 min' },
]

const ASIGNACIONES_INICIALES = [
  {
    id: 1,
    servicio_codigo: 'SRV-001',
    empleado_documento: '1017890001',
    turno: 'Mañana (08:00 - 13:00)',
    fecha_asignacion: '2026-11-20',
    observaciones: 'Especialista principal en protocolos faciales y extracción.',
    estado: 'Activo',
  },
  {
    id: 2,
    servicio_codigo: 'SRV-002',
    empleado_documento: '1017890001',
    turno: 'Tarde (13:00 - 18:00)',
    fecha_asignacion: '2026-11-20',
    observaciones: 'Asignada en Cabina 1 para masajes relajantes.',
    estado: 'Activo',
  },
  {
    id: 3,
    servicio_codigo: 'SRV-004',
    empleado_documento: '1017890002',
    turno: 'Mañana (08:00 - 13:00)',
    fecha_asignacion: '2026-11-21',
    observaciones: 'Cobertura de tratamientos corporales.',
    estado: 'Activo',
  },
  {
    id: 4,
    servicio_codigo: 'SRV-005',
    empleado_documento: '1017890002',
    turno: 'Tarde (13:00 - 18:00)',
    fecha_asignacion: '2026-11-22',
    observaciones: 'Disponible bajo agendamiento previo.',
    estado: 'Inactivo',
  },
]

const getEmpleadoInfo = (documento) =>
  EMPLEADOS_MOCK.find((e) => e.documento === documento) || {
    documento,
    nombre: 'Empleado no encontrado',
    estado: 'Inactivo',
  }

const getServicioInfo = (codigo) =>
  SERVICIOS_MOCK.find((s) => s.codigo === codigo) || {
    codigo,
    nombre: 'Servicio no encontrado',
    duracion: '',
  }

const Svg = ({ children, className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {children}
  </svg>
)
const IconPlus = () => <Svg><path d="M12 5v14M5 12h14" /></Svg>
const IconEye = () => <Svg><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Svg>
const IconEdit = () => <Svg><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" /></Svg>
const IconTrash = () => <Svg><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></Svg>
const IconSearch = () => <Svg><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></Svg>

const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'
const control = `rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-[15px] text-[#3D2C33] ${focus}`
const iconBtn = `grid place-items-center rounded-[10px] border border-[#F4D4E0] bg-white text-[#B83A6E] hover:bg-[#F4D4E0] ${focus}`
const celda = 'border-b border-[#F4D4E0] px-4 py-3'

const Acciones = ({ size = 'h-9 w-9', onView, onEdit, onDelete }) => (
  <div className="flex gap-2">
    <button type="button" onClick={onView} title="Ver detalle" aria-label="Ver detalle" className={`${iconBtn} ${size}`}><IconEye /></button>
    <button type="button" onClick={onEdit} title="Editar" aria-label="Editar" className={`${iconBtn} ${size}`}><IconEdit /></button>
    <button type="button" onClick={onDelete} title="Desvincular empleado" aria-label="Desvincular empleado" className={`${iconBtn} ${size} !text-[#B3261E]`}><IconTrash /></button>
  </div>
)

export const AsignacionEmpleados = () => {
  const [asignaciones, setAsignaciones] = useState(ASIGNACIONES_INICIALES)
  const [busqueda, setBusqueda] = useState('')
  const [filtroServicio, setFiltroServicio] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('')
  const [avisoAgenda, setAvisoAgenda] = useState('')
  const [paginaActual, setPaginaActual] = useState(1)

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [activeModal, setActiveModal] = useState(null) // 'detail' | 'edit' | null
  const [selectedAsignacion, setSelectedAsignacion] = useState(null)
  const [asignacionEliminar, setAsignacionEliminar] = useState(null)

  // CA-SER-15: Filtrar empleados por servicio asignado, estado y texto
  const asignacionesFiltradas = useMemo(() => {
    return asignaciones.filter((item) => {
      const empNombre = getEmpleadoInfo(item.empleado_documento).nombre.toLowerCase()
      const srvNombre = getServicioInfo(item.servicio_codigo).nombre.toLowerCase()
      const coincideTexto =
        empNombre.includes(busqueda.toLowerCase()) ||
        item.empleado_documento.includes(busqueda) ||
        srvNombre.includes(busqueda.toLowerCase())
      const coincideServicio = !filtroServicio || item.servicio_codigo === filtroServicio
      const coincideEstado = !filtroEstado || item.estado === filtroEstado
      return coincideTexto && coincideServicio && coincideEstado
    })
  }, [asignaciones, busqueda, filtroServicio, filtroEstado])

  const registrosPorPagina = 5
  const totalPaginas = Math.max(1, Math.ceil(asignacionesFiltradas.length / registrosPorPagina))
  const paginaSegura = Math.min(paginaActual, totalPaginas)
  const indiceInicio = (paginaSegura - 1) * registrosPorPagina
  const asignacionesPaginadas = asignacionesFiltradas.slice(indiceInicio, indiceInicio + registrosPorPagina)

  const handleCreate = (nuevaAsignacion) => {
    const nextId = asignaciones.length > 0 ? Math.max(...asignaciones.map((a) => a.id)) + 1 : 1
    setAsignaciones((prev) => [...prev, { ...nuevaAsignacion, id: nextId }])
    setIsCreateModalOpen(false)
  }

  const handleUpdate = (asignacionActualizada) => {
    setAsignaciones((prev) =>
      prev.map((a) => (a.id === asignacionActualizada.id ? asignacionActualizada : a))
    )
    setActiveModal(null)
    setSelectedAsignacion(null)
  }

  const handleToggleEstado = (id) => {
    setAsignaciones((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, estado: a.estado === 'Activo' ? 'Inactivo' : 'Activo' } : a
      )
    )
  }

  // HU-SER-16 / CA-SER-17: Desvincular empleado y notificar liberación de agenda
  const handleDelete = (item) => {
    const emp = getEmpleadoInfo(item.empleado_documento)
    const srv = getServicioInfo(item.servicio_codigo)
    setAsignaciones((prev) => prev.filter((a) => a.id !== item.id))
    setAvisoAgenda(
      `Se desvinculó a ${emp.nombre} del servicio "${srv.nombre}" y se liberó su disponibilidad en la agenda.`
    )
  }

  const openModal = (type, item) => {
    setSelectedAsignacion(item)
    setActiveModal(type)
  }

  return (
    <section className="space-y-6 p-4 text-[15px] text-[#3D2C33] md:p-6">
      <header>
        <h1 className="text-2xl font-bold leading-tight md:text-[28px]">Asignación de empleados</h1>
        <p className="mt-1 max-w-[70ch] text-[#6B5A64]">
          Vincula esteticistas y profesionales activos a los servicios del SPA para organizar la atención y disponibilidad en agenda.
        </p>
      </header>

      {/* Confirmación de liberación de agenda (CA-SER-17) */}
      {avisoAgenda && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-[#B7DFB9] bg-[#E6F4EA] p-4 text-sm text-[#1E7E34]"
        >
          <span>{avisoAgenda}</span>
          <button
            type="button"
            onClick={() => setAvisoAgenda('')}
            className="text-xs font-bold underline"
          >
            Cerrar
          </button>
        </div>
      )}

      <div className="rounded-xl border border-[#F4D4E0] bg-white">
        {/* Barra de búsqueda y filtro por servicio (CA-SER-15) */}
        <div className="flex flex-wrap gap-3 border-b border-[#F4D4E0] p-4">
          <div className="relative min-w-[220px] flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6B5A64]">
              <IconSearch />
            </span>
            <input
              type="search"
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value)
                setPaginaActual(1)
              }}
              placeholder="Buscar por empleado, documento o servicio"
              aria-label="Buscar por empleado, documento o servicio"
              className={`w-full pl-10 ${control}`}
            />
          </div>

          <select
            value={filtroServicio}
            onChange={(e) => {
              setFiltroServicio(e.target.value)
              setPaginaActual(1)
            }}
            aria-label="Filtrar por servicio"
            className={control}
          >
            <option value="">Todos los servicios</option>
            {SERVICIOS_MOCK.map((srv) => (
              <option key={srv.codigo} value={srv.codigo}>
                {srv.codigo} - {srv.nombre}
              </option>
            ))}
          </select>

          <select
            value={filtroEstado}
            onChange={(e) => {
              setFiltroEstado(e.target.value)
              setPaginaActual(1)
            }}
            aria-label="Filtrar por estado"
            className={control}
          >
            <option value="">Todos los estados</option>
            <option value="Activo">Activo</option>
            <option value="Inactivo">Inactivo</option>
          </select>

          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className={`inline-flex items-center gap-2 rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}
          >
            <IconPlus /> Asignar empleado
          </button>
        </div>

        {/* Tabla Escritorio */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-[13px] font-semibold text-[#6B5A64]">
                <th className={celda}>Empleado / Profesional</th>
                <th className={celda}>Servicio asignado</th>
                <th className={celda}>Turno</th>
                <th className={celda}>Fecha asignación</th>
                <th className={celda}>Estado</th>
                <th className={celda}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {asignacionesPaginadas.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#6B5A64]">
                    No se encontraron asignaciones con los filtros seleccionados.
                  </td>
                </tr>
              ) : (
                asignacionesPaginadas.map((item) => {
                  const empleado = getEmpleadoInfo(item.empleado_documento)
                  const servicio = getServicioInfo(item.servicio_codigo)
                  return (
                    <tr key={item.id} className="bg-white hover:bg-[#FDF6F8]">
                      <td className={`${celda} whitespace-nowrap`}>
                        <div className="font-semibold">{empleado.nombre}</div>
                        <span className="text-xs text-[#6B5A64]">CC {item.empleado_documento}</span>
                      </td>
                      <td className={`${celda} whitespace-nowrap`}>
                        <div className="font-medium">{servicio.nombre}</div>
                        <span className="text-xs text-[#6B5A64]">{item.servicio_codigo}</span>
                      </td>
                      <td className={`${celda} whitespace-nowrap text-[#6B5A64]`}>{item.turno}</td>
                      <td className={`${celda} whitespace-nowrap text-[#6B5A64]`}>
                        {item.fecha_asignacion}
                      </td>
                      <td className={`${celda} whitespace-nowrap`}>
                        <button
                          type="button"
                          onClick={() => handleToggleEstado(item.id)}
                          title="Clic para cambiar estado"
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${focus} ${
                            item.estado === 'Activo'
                              ? 'bg-[#E6F4EA] text-[#1E7E34]'
                              : 'bg-[#F3ECEF] text-[#6B5A64]'
                          }`}
                        >
                          {item.estado}
                        </button>
                      </td>
                      <td className={`${celda} whitespace-nowrap`}>
                        <Acciones
                          onView={() => openModal('detail', item)}
                          onEdit={() => openModal('edit', item)}
                          onDelete={() => setAsignacionEliminar(item)}
                        />
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Vista Tarjetas Móvil */}
        <div className="space-y-3 p-3 md:hidden">
          {asignacionesPaginadas.map((item) => {
            const empleado = getEmpleadoInfo(item.empleado_documento)
            const servicio = getServicioInfo(item.servicio_codigo)
            return (
              <article key={item.id} className="rounded-xl border border-[#F4D4E0] bg-white p-3.5 hover:bg-[#FDF6F8]">
                <header className="mb-1 flex items-center justify-between gap-2 font-bold">
                  <span>{empleado.nombre}</span>
                  <code className="rounded-md bg-[#F4D4E0] px-1.5 py-0.5 font-mono text-xs">
                    {item.servicio_codigo}
                  </code>
                </header>
                <p className="text-sm font-medium text-[#B83A6E]">{servicio.nombre}</p>
                <p className="mt-1 text-xs text-[#6B5A64]">
                  {item.turno} · Desde {item.fecha_asignacion}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleToggleEstado(item.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                      item.estado === 'Activo'
                        ? 'bg-[#E6F4EA] text-[#1E7E34]'
                        : 'bg-[#F3ECEF] text-[#6B5A64]'
                    }`}
                  >
                    {item.estado}
                  </button>
                  <Acciones
                    size="h-11 w-11"
                    onView={() => openModal('detail', item)}
                    onEdit={() => openModal('edit', item)}
                    onDelete={() => setAsignacionEliminar(item)}
                  />
                </div>
              </article>
            )
          })}
        </div>

        {/* Barra de paginación */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F4D4E0] px-4 py-3 text-sm text-[#6B5A64]">
          <p>
            Mostrando{' '}
            <strong className="text-[#3D2C33]">
              {asignacionesFiltradas.length === 0 ? 0 : indiceInicio + 1}
            </strong>
            –
            <strong className="text-[#3D2C33]">
              {Math.min(indiceInicio + registrosPorPagina, asignacionesFiltradas.length)}
            </strong>{' '}
            de <strong className="text-[#3D2C33]">{asignacionesFiltradas.length}</strong> registros
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={paginaSegura === 1}
              onClick={() => setPaginaActual((p) => Math.max(1, p - 1))}
              className={`rounded-[10px] border border-[#F4D4E0] bg-white px-3 py-1.5 font-semibold text-[#3D2C33] hover:bg-[#FDF6F8] disabled:cursor-not-allowed disabled:opacity-40 ${focus}`}
            >
              {'<'}
            </button>

            {Array.from({ length: totalPaginas }, (_, idx) => idx + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPaginaActual(num)}
                className={`h-9 w-9 rounded-[10px] text-sm font-semibold ${focus} ${
                  num === paginaSegura
                    ? 'bg-[#B83A6E] text-white'
                    : 'border border-[#F4D4E0] bg-white text-[#3D2C33] hover:bg-[#FDF6F8]'
                }`}
              >
                {num}
              </button>
            ))}

            <button
              type="button"
              disabled={paginaSegura === totalPaginas}
              onClick={() => setPaginaActual((p) => Math.min(totalPaginas, p + 1))}
              className={`rounded-[10px] border border-[#F4D4E0] bg-white px-3 py-1.5 font-semibold text-[#3D2C33] hover:bg-[#FDF6F8] disabled:cursor-not-allowed disabled:opacity-40 ${focus}`}
            >
              {'>'}
            </button>
          </div>
        </div>
      </div>

      {/* Modal Crear */}
      {isCreateModalOpen && (
        <Modal title="Asignar empleado a servicio" onClose={() => setIsCreateModalOpen(false)}>
          <AsignacionForm
            empleados={EMPLEADOS_MOCK}
            servicios={SERVICIOS_MOCK}
            asignacionesExistentes={asignaciones}
            onCancel={() => setIsCreateModalOpen(false)}
            onSaved={handleCreate}
          />
        </Modal>
      )}

      {/* Modal Detalle */}
      {activeModal === 'detail' && selectedAsignacion && (
        <AsignacionDetailModal
          asignacion={selectedAsignacion}
          empleado={getEmpleadoInfo(selectedAsignacion.empleado_documento)}
          servicio={getServicioInfo(selectedAsignacion.servicio_codigo)}
          onClose={() => {
            setActiveModal(null)
            setSelectedAsignacion(null)
          }}
        />
      )}

      {/* Modal Editar */}
      {activeModal === 'edit' && selectedAsignacion && (
        <Modal
          title="Editar asignación de empleado"
          onClose={() => {
            setActiveModal(null)
            setSelectedAsignacion(null)
          }}
        >
          <AsignacionEdit
            asignacion={selectedAsignacion}
            empleados={EMPLEADOS_MOCK}
            servicios={SERVICIOS_MOCK}
            asignacionesExistentes={asignaciones}
            onCancel={() => {
              setActiveModal(null)
              setSelectedAsignacion(null)
            }}
            onSaved={handleUpdate}
          />
        </Modal>
      )}

      {/* Modal Confirmar Eliminación */}
      {asignacionEliminar && (
        <ConfirmDeleteModal
          titulo="Desvincular empleado"
          mensaje="¿De verdad deseas desvincular a este empleado del servicio y liberar su agenda?"
          nombreElemento={`${getEmpleadoInfo(asignacionEliminar.empleado_documento).nombre} · ${getServicioInfo(asignacionEliminar.servicio_codigo).nombre}`}
          textoConfirmar="Sí, desvincular"
          onCancel={() => setAsignacionEliminar(null)}
          onConfirm={() => {
            handleDelete(asignacionEliminar)
            setAsignacionEliminar(null)
          }}
        />
      )}
    </section>
  )
}

export default AsignacionEmpleados