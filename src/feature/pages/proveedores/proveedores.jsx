import { useState, useMemo } from 'react'
import Modal from '../../../routers/utils/modal'
import CategoriaProveedorForm from './categoriaProveedorForm'
import { CategoriaProveedorDetailModal } from './categoriaProveedorDetailModal'
import CategoriaProveedorEdit from './categoriaProveedorEditModal'

const CATEGORIAS_PROVEEDORES_INICIALES = [
  {
    id: 1,
    nombre: 'Cosméticos',
    descripcion: 'Cremas faciales, mascarillas, exfoliantes y líneas dermatológicas.',
    estado: 'Activo',
    proveedoresActivos: 3,
  },
  {
    id: 2,
    nombre: 'Aromaterapia',
    descripcion: 'Aceites esenciales, esencias naturales, difusores y velas aromáticas.',
    estado: 'Activo',
    proveedoresActivos: 2,
  },
  {
    id: 3,
    nombre: 'Insumos desechables',
    descripcion: 'Toallas desechables, gorros, guantes, tapabocas y papel camilla.',
    estado: 'Activo',
    proveedoresActivos: 1,
  },
  {
    id: 4,
    nombre: 'Mobiliario y aparatología',
    descripcion: 'Camillas, vaporizadores, lámparas lupa y equipos estéticos.',
    estado: 'Inactivo',
    proveedoresActivos: 0,
  },
  {
    id: 5,
    nombre: 'Depilación',
    descripcion: 'Ceras calientes, bandas depilatorias, espátulas y lociones post-depilación.',
    estado: 'Activo',
    proveedoresActivos: 0,
  },
  {
    id: 6,
    nombre: 'Bioseguridad y limpieza',
    descripcion: 'Desinfectantes de grado hospitalario, alcohol y esterilizadores.',
    estado: 'Activo',
    proveedoresActivos: 2,
  },
]

const Svg = ({ children, className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {children}
  </svg>
)
const IconPlus = () => <Svg><path d="M12 5v14M5 12h14" /></Svg>
const IconDownload = () => <Svg><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></Svg>
const IconEye = () => <Svg><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Svg>
const IconEdit = () => <Svg><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" /></Svg>
const IconSearch = () => <Svg><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></Svg>
const IconAlert = () => <Svg><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></Svg>

const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'
const control = `rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-[15px] text-[#3D2C33] ${focus}`
const iconBtn = `grid place-items-center rounded-[10px] border border-[#F4D4E0] bg-white text-[#B83A6E] hover:bg-[#F4D4E0] ${focus}`
const celda = 'border-b border-[#F4D4E0] px-4 py-3'

const Acciones = ({ size = 'h-9 w-9', onView, onEdit }) => (
  <div className="flex gap-2">
    <button type="button" onClick={onView} title="Ver detalle" aria-label="Ver detalle" className={`${iconBtn} ${size}`}><IconEye /></button>
    <button type="button" onClick={onEdit} title="Editar" aria-label="Editar" className={`${iconBtn} ${size}`}><IconEdit /></button>
  </div>
)

export const CategoriaProveedores = () => {
  const [categorias, setCategorias] = useState(CATEGORIAS_PROVEEDORES_INICIALES)
  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('')
  const [paginaActual, setPaginaActual] = useState(1)

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [activeModal, setActiveModal] = useState(null) // 'detail' | 'edit' | null
  const [selectedCategoria, setSelectedCategoria] = useState(null)
  const [categoriaConfirmarInactivar, setCategoriaConfirmarInactivar] = useState(null)

  // CA-COM-27: Buscar por nombre y filtrar por estado
  const categoriasFiltradas = useMemo(() => {
    return categorias.filter((c) => {
      const coincideTexto = c.nombre.toLowerCase().includes(busqueda.toLowerCase())
      const coincideEst = !filtroEstado || c.estado === filtroEstado
      return coincideTexto && coincideEst
    })
  }, [categorias, busqueda, filtroEstado])

  const registrosPorPagina = 5
  const totalPaginas = Math.max(1, Math.ceil(categoriasFiltradas.length / registrosPorPagina))
  const paginaSegura = Math.min(paginaActual, totalPaginas)
  const indiceInicio = (paginaSegura - 1) * registrosPorPagina
  const categoriasPaginadas = categoriasFiltradas.slice(indiceInicio, indiceInicio + registrosPorPagina)

  const handleDescargarReporte = () => {
    const encabezados = ['ID', 'Nombre', 'Descripción', 'Proveedores activos', 'Estado']
    const filas = categoriasFiltradas.map((c) => [
      c.id,
      `"${c.nombre.replace(/"/g, '""')}"`,
      `"${(c.descripcion || '').replace(/"/g, '""')}"`,
      c.proveedoresActivos ?? 0,
      c.estado,
    ])

    const contenidoCsv =
      '\uFEFF' + [encabezados.join(';'), ...filas.map((f) => f.join(';'))].join('\n')

    const blob = new Blob([contenidoCsv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const enlace = document.createElement('a')
    enlace.href = url
    enlace.download = `reporte_categorias_proveedores_${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(enlace)
    enlace.click()
    document.body.removeChild(enlace)
    URL.revokeObjectURL(url)
  }

  const handleCreate = (nuevaCategoria) => {
    const nextId = categorias.length > 0 ? Math.max(...categorias.map((c) => c.id)) + 1 : 1
    setCategorias((prev) => [
      ...prev,
      { ...nuevaCategoria, id: nextId, proveedoresActivos: 0 },
    ])
    setIsCreateModalOpen(false)
  }

  const handleUpdate = (categoriaActualizada) => {
    setCategorias((prev) =>
      prev.map((c) => (c.id === categoriaActualizada.id ? categoriaActualizada : c))
    )
    setActiveModal(null)
    setSelectedCategoria(null)
  }

  const aplicarCambioEstado = (id) => {
    setCategorias((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, estado: c.estado === 'Activo' ? 'Inactivo' : 'Activo' } : c
      )
    )
  }

  // CA-COM-29: Impedir inactivar sin confirmación si tiene proveedores activos asociados
  const handleSolicitarCambioEstado = (categoria) => {
    if (categoria.estado === 'Activo' && (categoria.proveedoresActivos ?? 0) > 0) {
      setCategoriaConfirmarInactivar(categoria)
      return
    }
    aplicarCambioEstado(categoria.id)
  }

  const openModal = (type, categoria) => {
    setSelectedCategoria(categoria)
    setActiveModal(type)
  }

  return (
    <section className="space-y-6 p-4 text-[15px] text-[#3D2C33] md:p-6">
      <header>
        <h1 className="text-2xl font-bold leading-tight md:text-[28px]">
          Categoría de proveedores
        </h1>
        <p className="mt-1 max-w-[70ch] text-[#6B5A64]">
          Clasifica y organiza los proveedores del SPA según el tipo de insumos o servicios que abastecen.
        </p>
      </header>

      <div className="rounded-xl border border-[#F4D4E0] bg-white">
        {/* Barra de búsqueda y filtros (CA-COM-27) */}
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
              placeholder="Buscar categoría por nombre"
              aria-label="Buscar categoría por nombre"
              className={`w-full pl-10 ${control}`}
            />
          </div>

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
            disabled={categoriasFiltradas.length === 0}
            onClick={handleDescargarReporte}
            className={`inline-flex items-center gap-2 rounded-[10px] border border-[#F4D4E0] bg-white px-4 py-2.5 text-sm font-semibold text-[#B83A6E] hover:bg-[#FDF6F8] disabled:cursor-not-allowed disabled:opacity-40 ${focus}`}
          >
            <IconDownload /> Descargar reporte
          </button>

          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className={`inline-flex items-center gap-2 rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}
          >
            <IconPlus /> Crear categoría
          </button>
        </div>

        {/* Tabla Escritorio */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-[13px] font-semibold text-[#6B5A64]">
                <th className={celda}>ID</th>
                <th className={celda}>Nombre</th>
                <th className={celda}>Descripción</th>
                <th className={celda}>Proveedores activos</th>
                <th className={celda}>Estado</th>
                <th className={celda}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {categoriasPaginadas.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#6B5A64]">
                    No se encontraron categorías con los filtros seleccionados.
                  </td>
                </tr>
              ) : (
                categoriasPaginadas.map((categoria) => (
                  <tr key={categoria.id} className="bg-white hover:bg-[#FDF6F8]">
                    <td className={`${celda} whitespace-nowrap`}>
                      <code className="rounded-md bg-[#F4D4E0] px-1.5 py-0.5 font-mono text-[13px]">
                        {categoria.id}
                      </code>
                    </td>
                    <td className={`${celda} whitespace-nowrap font-semibold`}>
                      {categoria.nombre}
                    </td>
                    <td className={`${celda} max-w-[42ch] text-[#6B5A64]`}>
                      {categoria.descripcion}
                    </td>
                    <td className={`${celda} whitespace-nowrap text-[#6B5A64]`}>
                      {categoria.proveedoresActivos ?? 0}{' '}
                      {(categoria.proveedoresActivos ?? 0) === 1 ? 'proveedor' : 'proveedores'}
                    </td>
                    <td className={`${celda} whitespace-nowrap`}>
                      <button
                        type="button"
                        onClick={() => handleSolicitarCambioEstado(categoria)}
                        title="Clic para cambiar estado"
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold ${focus} ${
                          categoria.estado === 'Activo'
                            ? 'bg-[#E6F4EA] text-[#1E7E34]'
                            : 'bg-[#F3ECEF] text-[#6B5A64]'
                        }`}
                      >
                        {categoria.estado}
                      </button>
                    </td>
                    <td className={`${celda} whitespace-nowrap`}>
                      <Acciones
                        onView={() => openModal('detail', categoria)}
                        onEdit={() => openModal('edit', categoria)}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Vista Tarjetas Móvil */}
        <div className="space-y-3 p-3 md:hidden">
          {categoriasPaginadas.map((categoria) => (
            <article
              key={categoria.id}
              className="rounded-xl border border-[#F4D4E0] bg-white p-3.5 hover:bg-[#FDF6F8]"
            >
              <header className="mb-1.5 flex items-center justify-between gap-2 font-bold">
                <span>{categoria.nombre}</span>
                <code className="rounded-md bg-[#F4D4E0] px-1.5 py-0.5 font-mono text-xs">
                  #{categoria.id}
                </code>
              </header>
              <p className="text-sm text-[#6B5A64]">{categoria.descripcion}</p>
              <p className="mt-1.5 text-xs text-[#6B5A64]">
                Proveedores activos: <strong>{categoria.proveedoresActivos ?? 0}</strong>
              </p>
              <div className="mt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleSolicitarCambioEstado(categoria)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                    categoria.estado === 'Activo'
                      ? 'bg-[#E6F4EA] text-[#1E7E34]'
                      : 'bg-[#F3ECEF] text-[#6B5A64]'
                  }`}
                >
                  {categoria.estado}
                </button>
                <Acciones
                  size="h-11 w-11"
                  onView={() => openModal('detail', categoria)}
                  onEdit={() => openModal('edit', categoria)}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Barra de paginación */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F4D4E0] px-4 py-3 text-sm text-[#6B5A64]">
          <p>
            Mostrando{' '}
            <strong className="text-[#3D2C33]">
              {categoriasFiltradas.length === 0 ? 0 : indiceInicio + 1}
            </strong>
            –
            <strong className="text-[#3D2C33]">
              {Math.min(indiceInicio + registrosPorPagina, categoriasFiltradas.length)}
            </strong>{' '}
            de <strong className="text-[#3D2C33]">{categoriasFiltradas.length}</strong> registros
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

      {/* Modal Crear (CA-COM-25, CA-COM-26) */}
      {isCreateModalOpen && (
        <Modal title="Crear categoría de proveedor" onClose={() => setIsCreateModalOpen(false)}>
          <CategoriaProveedorForm
            categoriasExistentes={categorias}
            onCancel={() => setIsCreateModalOpen(false)}
            onSaved={handleCreate}
          />
        </Modal>
      )}

      {/* Modal Detalle */}
      {activeModal === 'detail' && selectedCategoria && (
        <CategoriaProveedorDetailModal
          categoria={selectedCategoria}
          onClose={() => {
            setActiveModal(null)
            setSelectedCategoria(null)
          }}
        />
      )}

      {/* Modal Editar (CA-COM-28) */}
      {activeModal === 'edit' && selectedCategoria && (
        <Modal
          title="Editar categoría de proveedor"
          onClose={() => {
            setActiveModal(null)
            setSelectedCategoria(null)
          }}
        >
          <CategoriaProveedorEdit
            categoria={selectedCategoria}
            categoriasExistentes={categorias}
            onCancel={() => {
              setActiveModal(null)
              setSelectedCategoria(null)
            }}
            onSaved={handleUpdate}
          />
        </Modal>
      )}

      {/* Modal Confirmación al inactivar con proveedores activos (CA-COM-29) */}
      {categoriaConfirmarInactivar && (
        <Modal
          title="Confirmar inactivación"
          onClose={() => setCategoriaConfirmarInactivar(null)}
        >
          <div className="space-y-4 p-1 text-[15px] text-[#3D2C33]">
            <div className="flex items-start gap-3 rounded-xl border border-[#F5C2C7] bg-[#FDF2F4] p-3.5 text-sm text-[#842029]">
              <span className="mt-0.5 shrink-0 text-[#B3261E]"><IconAlert /></span>
              <p>
                La categoría <strong>{categoriaConfirmarInactivar.nombre}</strong> tiene{' '}
                <strong>{categoriaConfirmarInactivar.proveedoresActivos}</strong>{' '}
                {categoriaConfirmarInactivar.proveedoresActivos === 1
                  ? 'proveedor activo asociado'
                  : 'proveedores activos asociados'}.
                ¿Confirmas que deseas cambiar su estado a <strong>Inactivo</strong>?
              </p>
            </div>
            <div className="flex justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setCategoriaConfirmarInactivar(null)}
                className={`rounded-[10px] border border-[#D9BCC8] bg-white px-4 py-2.5 text-sm font-semibold text-[#3D2C33] hover:bg-[#FDF6F8] ${focus}`}
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  aplicarCambioEstado(categoriaConfirmarInactivar.id)
                  setCategoriaConfirmarInactivar(null)
                }}
                className={`rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}
              >
                Sí, inactivar
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}

export default CategoriaProveedores