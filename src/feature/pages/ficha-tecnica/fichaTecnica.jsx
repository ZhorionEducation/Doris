import { useState, useMemo } from 'react'
import Modal from '../../../routers/utils/modal'
import FichaTecnicaForm from './fichaTecnicaForm'
import { FichaTecnicaDetailModal } from './fichaTecnicaDetailModal'
import FichaTecnicaEdit from './fichaTecnicaEditModal'
import { ConfirmDeleteModal } from '../../components/ConfirmDeleteModal'

const SERVICIOS_MOCK = [
  { codigo: 'SRV-001', nombre: 'Limpieza facial profunda', duracion_minutos: 60, estado: 'Activo' },
  { codigo: 'SRV-002', nombre: 'Masaje relajante', duracion_minutos: 60, estado: 'Activo' },
  { codigo: 'SRV-003', nombre: 'Masaje descontracturante', duracion_minutos: 90, estado: 'Activo' },
  { codigo: 'SRV-004', nombre: 'Hidratación corporal', duracion_minutos: 75, estado: 'Activo' },
  { codigo: 'SRV-005', nombre: 'Depilación con cera de piernas', duracion_minutos: 45, estado: 'Inactivo' },
]

const FICHAS_INICIALES = [
  {
    id: 1,
    codigo: 'FT-001',
    nombre: 'Protocolo Limpieza Facial Profunda',
    servicio_codigo: 'SRV-001',
    descripcion: '1. Desmaquillar e higienizar. 2. Vaporización con ozono (10 min). 3. Extracción de comedones. 4. Mascarilla de arcilla e hidratación final.',
    observaciones: 'Verificar alergias a principios activos antes de aplicar la mascarilla.',
    estado: 'Activo',
  },
  {
    id: 2,
    codigo: 'FT-002',
    nombre: 'Protocolo Masaje Relajante Corporal',
    servicio_codigo: 'SRV-002',
    descripcion: '1. Preparar cabina con aromaterapia suave. 2. Aplicar aceite de almendras tibio. 3. Maniobras de effleurage y amasamiento suave en espalda y extremidades.',
    observaciones: 'Consultar si el cliente presenta alergia a frutos secos o aceite de almendras.',
    estado: 'Activo',
  },
  {
    id: 3,
    codigo: 'FT-003',
    nombre: 'Protocolo Depilación Piernas Completas',
    servicio_codigo: 'SRV-005',
    descripcion: '1. Limpiar zona a tratar. 2. Verificar temperatura de cera tibia. 3. Aplicar en dirección del vello y retirar con banda desechable. 4. Aplicar gel post-depilatorio.',
    observaciones: 'No realizar sobre piel irritada o con exposición solar reciente.',
    estado: 'Inactivo',
  },
]

const getServicioInfo = (codigo) =>
  SERVICIOS_MOCK.find((s) => s.codigo === codigo) || {
    codigo,
    nombre: 'Servicio no encontrado',
    estado: 'Inactivo',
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
    <button type="button" onClick={onDelete} title="Eliminar" aria-label="Eliminar" className={`${iconBtn} ${size} !text-[#B3261E]`}><IconTrash /></button>
  </div>
)

export const FichaTecnica = () => {
  const [fichas, setFichas] = useState(FICHAS_INICIALES)
  const [busqueda, setBusqueda] = useState('')
  const [filtroServicio, setFiltroServicio] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('')
  const [paginaActual, setPaginaActual] = useState(1)

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedFicha, setSelectedFicha] = useState(null)
  const [fichaEliminar, setFichaEliminar] = useState(null)

  const fichasFiltradas = useMemo(() => {
    return fichas.filter((f) => {
      const servicioNombre = getServicioInfo(f.servicio_codigo).nombre.toLowerCase()
      const coincideTexto =
        f.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        f.codigo.toLowerCase().includes(busqueda.toLowerCase()) ||
        servicioNombre.includes(busqueda.toLowerCase())
      const coincideServicio = !filtroServicio || f.servicio_codigo === filtroServicio
      const coincideEstado = !filtroEstado || f.estado === filtroEstado
      return coincideTexto && coincideServicio && coincideEstado
    })
  }, [fichas, busqueda, filtroServicio, filtroEstado])

  const registrosPorPagina = 5
  const totalPaginas = Math.max(1, Math.ceil(fichasFiltradas.length / registrosPorPagina))
  const paginaSegura = Math.min(paginaActual, totalPaginas)
  const indiceInicio = (paginaSegura - 1) * registrosPorPagina
  const fichasPaginadas = fichasFiltradas.slice(indiceInicio, indiceInicio + registrosPorPagina)

  const handleCreate = (nuevaFicha) => {
    const nextId = fichas.length > 0 ? Math.max(...fichas.map((f) => f.id)) + 1 : 1
    setFichas((prev) => [...prev, { ...nuevaFicha, id: nextId }])
    setIsCreateModalOpen(false)
  }

  const handleUpdate = (fichaActualizada) => {
    setFichas((prev) =>
      prev.map((f) => (f.id === fichaActualizada.id ? fichaActualizada : f))
    )
    setActiveModal(null)
    setSelectedFicha(null)
  }

  const handleToggleEstado = (id) => {
    setFichas((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, estado: f.estado === 'Activo' ? 'Inactivo' : 'Activo' } : f
      )
    )
  }

  const handleDelete = (id) => {
    setFichas((prev) => prev.filter((f) => f.id !== id))
  }

  const openModal = (type, ficha) => {
    setSelectedFicha(ficha)
    setActiveModal(type)
  }

  return (
    <section className="space-y-6 p-4 text-[15px] text-[#3D2C33] md:p-6">
      <header>
        <h1 className="text-2xl font-bold leading-tight md:text-[28px]">Gestión de fichas técnicas</h1>
        <p className="mt-1 max-w-[70ch] text-[#6B5A64]">
          Define y estandariza los protocolos, procedimientos y observaciones técnicas asociados a cada servicio del SPA.
        </p>
      </header>

      <div className="rounded-xl border border-[#F4D4E0] bg-white">
        {/* Barra de búsqueda y filtros */}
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
              placeholder="Buscar por código, nombre o servicio"
              aria-label="Buscar por código, nombre o servicio"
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
            <IconPlus /> Crear ficha técnica
          </button>
        </div>

        {/* Tabla Escritorio */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-[13px] font-semibold text-[#6B5A64]">
                <th className={celda}>Código</th>
                <th className={celda}>Nombre de la ficha</th>
                <th className={celda}>Servicio asociado</th>
                <th className={celda}>Procedimiento</th>
                <th className={celda}>Estado</th>
                <th className={celda}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {fichasPaginadas.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#6B5A64]">
                    No se encontraron fichas técnicas con los filtros seleccionados.
                  </td>
                </tr>
              ) : (
                fichasPaginadas.map((ficha) => {
                  const servicio = getServicioInfo(ficha.servicio_codigo)
                  return (
                    <tr key={ficha.id} className="bg-white hover:bg-[#FDF6F8]">
                      <td className={`${celda} whitespace-nowrap`}>
                        <code className="rounded-md bg-[#F4D4E0] px-1.5 py-0.5 font-mono text-[13px]">
                          {ficha.codigo}
                        </code>
                      </td>
                      <td className={`${celda} font-semibold`}>{ficha.nombre}</td>
                      <td className={`${celda} whitespace-nowrap`}>
                        <div className="font-medium">{servicio.nombre}</div>
                        <span className="text-xs text-[#6B5A64]">{ficha.servicio_codigo}</span>
                      </td>
                      <td className={`${celda} max-w-xs truncate text-[#6B5A64]`} title={ficha.descripcion}>
                        {ficha.descripcion || 'Sin descripción'}
                      </td>
                      <td className={`${celda} whitespace-nowrap`}>
                        <button
                          type="button"
                          onClick={() => handleToggleEstado(ficha.id)}
                          title="Clic para cambiar vigencia"
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${focus} ${
                            ficha.estado === 'Activo'
                              ? 'bg-[#E6F4EA] text-[#1E7E34]'
                              : 'bg-[#F3ECEF] text-[#6B5A64]'
                          }`}
                        >
                          {ficha.estado}
                        </button>
                      </td>
                      <td className={`${celda} whitespace-nowrap`}>
                        <Acciones
                          onView={() => openModal('detail', ficha)}
                          onEdit={() => openModal('edit', ficha)}
                          onDelete={() => setFichaEliminar(ficha)}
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
          {fichasPaginadas.map((ficha) => {
            const servicio = getServicioInfo(ficha.servicio_codigo)
            return (
              <article key={ficha.id} className="rounded-xl border border-[#F4D4E0] bg-white p-3.5 hover:bg-[#FDF6F8]">
                <header className="mb-2 flex items-center justify-between gap-2 font-bold">
                  <span>{ficha.nombre}</span>
                  <code className="rounded-md bg-[#F4D4E0] px-1.5 py-0.5 font-mono text-xs">
                    {ficha.codigo}
                  </code>
                </header>
                <p className="text-xs font-semibold text-[#B83A6E]">
                  Servicio: {servicio.nombre} ({ficha.servicio_codigo})
                </p>
                <p className="mt-1.5 line-clamp-2 text-sm text-[#6B5A64]">
                  {ficha.descripcion || 'Sin descripción'}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleToggleEstado(ficha.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                      ficha.estado === 'Activo'
                        ? 'bg-[#E6F4EA] text-[#1E7E34]'
                        : 'bg-[#F3ECEF] text-[#6B5A64]'
                    }`}
                  >
                    {ficha.estado}
                  </button>
                  <Acciones
                    size="h-11 w-11"
                    onView={() => openModal('detail', ficha)}
                    onEdit={() => openModal('edit', ficha)}
                    onDelete={() => setFichaEliminar(ficha)}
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
              {fichasFiltradas.length === 0 ? 0 : indiceInicio + 1}
            </strong>
            –
            <strong className="text-[#3D2C33]">
              {Math.min(indiceInicio + registrosPorPagina, fichasFiltradas.length)}
            </strong>{' '}
            de <strong className="text-[#3D2C33]">{fichasFiltradas.length}</strong> registros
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
        <Modal title="Crear ficha técnica" onClose={() => setIsCreateModalOpen(false)}>
          <FichaTecnicaForm
            servicios={SERVICIOS_MOCK}
            fichasExistentes={fichas}
            onCancel={() => setIsCreateModalOpen(false)}
            onSaved={handleCreate}
          />
        </Modal>
      )}

      {/* Modal Detalle */}
      {activeModal === 'detail' && selectedFicha && (
        <FichaTecnicaDetailModal
          ficha={selectedFicha}
          servicio={getServicioInfo(selectedFicha.servicio_codigo)}
          onClose={() => {
            setActiveModal(null)
            setSelectedFicha(null)
          }}
        />
      )}

      {/* Modal Editar */}
      {activeModal === 'edit' && selectedFicha && (
        <Modal
          title="Editar ficha técnica"
          onClose={() => {
            setActiveModal(null)
            setSelectedFicha(null)
          }}
        >
          <FichaTecnicaEdit
            ficha={selectedFicha}
            servicios={SERVICIOS_MOCK}
            fichasExistentes={fichas}
            onCancel={() => {
              setActiveModal(null)
              setSelectedFicha(null)
            }}
            onSaved={handleUpdate}
          />
        </Modal>
      )}

      {/* Modal Confirmar Eliminación */}
      {fichaEliminar && (
        <ConfirmDeleteModal
          titulo="Eliminar ficha técnica"
          mensaje="¿De verdad deseas eliminar esta ficha técnica?"
          nombreElemento={`${fichaEliminar.codigo} - ${fichaEliminar.nombre}`}
          onCancel={() => setFichaEliminar(null)}
          onConfirm={() => {
            handleDelete(fichaEliminar.id)
            setFichaEliminar(null)
          }}
        />
      )}
    </section>
  )
}

export default FichaTecnica