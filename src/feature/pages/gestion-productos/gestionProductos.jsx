import { useState, useMemo } from 'react'
import Modal from '../../../routers/utils/modal'
import ProductoForm from './gestionProductosForm'
import { ProductosDetailModal } from './gestionProductosDetailModal'
import ProductoEdit from './gestionProductosEditModal'
import { ConfirmDeleteModal } from '../../components/ConfirmDeleteModal'

const CATEGORIAS = [
  { id: 1, nombre: 'Cremas y mascarillas' },
  { id: 2, nombre: 'Aceites' },
  { id: 3, nombre: 'Desechables' },
  { id: 4, nombre: 'Aromaterapia' },
  { id: 5, nombre: 'Depilación' },
]

const PRODUCTOS_INICIALES = [
  {
    id: 1,
    sku: 'CRE-001',
    nombre: 'Crema hidratante facial 250 ml',
    categoria_id: 1,
    stock: 40,
    stock_minimo: 10,
    costo_unitario: 28000,
    precio_venta: 52000,
    unidad_medida: 'Unidad',
    estado: 'Activo',
  },
  {
    id: 2,
    sku: 'ACE-001',
    nombre: 'Aceite de almendras 500 ml',
    categoria_id: 2,
    stock: 6,
    stock_minimo: 10,
    costo_unitario: 35000,
    precio_venta: 60000,
    unidad_medida: 'Unidad',
    estado: 'Activo',
  },
  {
    id: 3,
    sku: 'CRE-002',
    nombre: 'Mascarilla de arcilla 1 kg',
    categoria_id: 1,
    stock: 15,
    stock_minimo: 8,
    costo_unitario: 45000,
    precio_venta: 80000,
    unidad_medida: 'Kilogramo',
    estado: 'Activo',
  },
  {
    id: 4,
    sku: 'DES-002',
    nombre: 'Toallas desechables x50',
    categoria_id: 3,
    stock: 5,
    stock_minimo: 15,
    costo_unitario: 12000,
    precio_venta: 24000,
    unidad_medida: 'Paquete',
    estado: 'Inactivo',
  },
]

const getNombreCategoria = (id) =>
  CATEGORIAS.find((c) => c.id === Number(id))?.nombre || 'Sin categoría'

const Svg = ({ children, className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {children}
  </svg>
)
const IconPlus = () => <Svg><path d="M12 5v14M5 12h14" /></Svg>
const IconDownload = () => <Svg><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></Svg>
const IconEye = () => <Svg><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Svg>
const IconEdit = () => <Svg><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" /></Svg>
const IconTrash = () => <Svg><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></Svg>
const IconSearch = () => <Svg><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></Svg>
const IconAlert = () => <Svg><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></Svg>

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

const formatearMoneda = (valor) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor)

export const GestionProductos = () => {
  const [productos, setProductos] = useState(PRODUCTOS_INICIALES)
  const [busqueda, setBusqueda] = useState('')
  const [filtroCategoria, setFiltroCategoria] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('')
  const [paginaActual, setPaginaActual] = useState(1)

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [activeModal, setActiveModal] = useState(null) // 'detail' | 'edit' | null
  const [selectedProducto, setSelectedProducto] = useState(null)
  const [productoEliminar, setProductoEliminar] = useState(null)

  const productosFiltrados = useMemo(() => {
    return productos.filter((p) => {
      const coincideTexto =
        p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        p.sku.toLowerCase().includes(busqueda.toLowerCase())
      const coincideCat = !filtroCategoria || p.categoria_id === Number(filtroCategoria)
      const coincideEst = !filtroEstado || p.estado === filtroEstado
      return coincideTexto && coincideCat && coincideEst
    })
  }, [productos, busqueda, filtroCategoria, filtroEstado])

  const registrosPorPagina = 5
  const totalPaginas = Math.max(1, Math.ceil(productosFiltrados.length / registrosPorPagina))
  const paginaSegura = Math.min(paginaActual, totalPaginas)
  const indiceInicio = (paginaSegura - 1) * registrosPorPagina
  const productosPaginados = productosFiltrados.slice(indiceInicio, indiceInicio + registrosPorPagina)

  const productosStockBajo = useMemo(
    () => productos.filter((p) => p.stock <= p.stock_minimo),
    [productos]
  )

  const handleDescargarReporte = () => {
    const encabezados = [
      'SKU',
      'Producto',
      'Categoría',
      'Unidad de medida',
      'Stock actual',
      'Stock mínimo',
      'Costo unitario (COP)',
      'Precio venta (COP)',
      'Estado',
    ]

    const filas = productosFiltrados.map((p) => [
      p.sku,
      `"${p.nombre.replace(/"/g, '""')}"`,
      `"${getNombreCategoria(p.categoria_id)}"`,
      p.unidad_medida,
      p.stock,
      p.stock_minimo,
      p.costo_unitario,
      p.precio_venta,
      p.estado,
    ])

    const contenidoCsv =
      '\uFEFF' + [encabezados.join(';'), ...filas.map((f) => f.join(';'))].join('\n')

    const blob = new Blob([contenidoCsv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const enlace = document.createElement('a')
    enlace.href = url
    enlace.download = `reporte_productos_${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(enlace)
    enlace.click()
    document.body.removeChild(enlace)
    URL.revokeObjectURL(url)
  }

  const handleCreate = (nuevoProducto) => {
    const nextId = productos.length > 0 ? Math.max(...productos.map((p) => p.id)) + 1 : 1
    setProductos((prev) => [...prev, { ...nuevoProducto, id: nextId }])
    setIsCreateModalOpen(false)
  }

  const handleUpdate = (productoActualizado) => {
    setProductos((prev) =>
      prev.map((p) => (p.id === productoActualizado.id ? productoActualizado : p))
    )
    setActiveModal(null)
    setSelectedProducto(null)
  }

  const handleToggleEstado = (id) => {
    setProductos((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, estado: p.estado === 'Activo' ? 'Inactivo' : 'Activo' } : p
      )
    )
  }

  const handleDelete = (id) => {
    setProductos((prev) => prev.filter((p) => p.id !== id))
  }

  const openModal = (type, producto) => {
    setSelectedProducto(producto)
    setActiveModal(type)
  }

  return (
    <section className="space-y-6 p-4 text-[15px] text-[#3D2C33] md:p-6">
      <header>
        <h1 className="text-2xl font-bold leading-tight md:text-[28px]">Gestión de productos</h1>
        <p className="mt-1 max-w-[70ch] text-[#6B5A64]">
          Administra los insumos y productos terminados del SPA, controlando precios y niveles mínimos de inventario.
        </p>
      </header>

      {/* Alerta visual de stock bajo (CA-COM-22) */}
      {productosStockBajo.length > 0 && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-[#F5C2C7] bg-[#FDF2F4] p-4 text-sm text-[#842029]"
        >
          <span className="mt-0.5 shrink-0 text-[#B3261E]"><IconAlert /></span>
          <div>
            <p className="font-semibold">
              Alerta de stock bajo ({productosStockBajo.length} {productosStockBajo.length === 1 ? 'producto' : 'productos'})
            </p>
            <p className="mt-0.5 text-[13px]">
              Revisa las existencias de:{' '}
              {productosStockBajo.map((p) => `${p.nombre} (${p.stock}/${p.stock_minimo})`).join(', ')}.
            </p>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-[#F4D4E0] bg-white">
        {/* Barra de búsqueda y filtros (CA-COM-21) */}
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
              placeholder="Buscar por SKU o nombre"
              aria-label="Buscar por SKU o nombre"
              className={`w-full pl-10 ${control}`}
            />
          </div>

          <select
            value={filtroCategoria}
            onChange={(e) => {
              setFiltroCategoria(e.target.value)
              setPaginaActual(1)
            }}
            aria-label="Filtrar por categoría"
            className={control}
          >
            <option value="">Todas las categorías</option>
            {CATEGORIAS.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.nombre}</option>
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
            disabled={productosFiltrados.length === 0}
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
            <IconPlus /> Crear producto
          </button>
        </div>

        {/* Tabla Escritorio */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-[13px] font-semibold text-[#6B5A64]">
                <th className={celda}>SKU</th>
                <th className={celda}>Producto</th>
                <th className={celda}>Categoría</th>
                <th className={celda}>Stock / Mín.</th>
                <th className={celda}>Costo unit.</th>
                <th className={celda}>Precio venta</th>
                <th className={celda}>Estado</th>
                <th className={celda}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productosPaginados.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-[#6B5A64]">
                    No se encontraron productos con los filtros seleccionados.
                  </td>
                </tr>
              ) : (
                productosPaginados.map((producto) => {
                  const stockBajo = producto.stock <= producto.stock_minimo
                  return (
                    <tr
                      key={producto.id}
                      className="bg-white hover:bg-[#FDF6F8]"
                    >
                      <td className={`${celda} whitespace-nowrap`}>
                        <code className="rounded-md bg-[#F4D4E0] px-1.5 py-0.5 font-mono text-[13px]">
                          {producto.sku}
                        </code>
                      </td>
                      <td className={celda}>
                        <div className="font-semibold">{producto.nombre}</div>
                        <span className="text-xs text-[#6B5A64]">{producto.unidad_medida}</span>
                      </td>
                      <td className={`${celda} whitespace-nowrap text-[#6B5A64]`}>
                        {getNombreCategoria(producto.categoria_id)}
                      </td>
                      <td className={`${celda} whitespace-nowrap`}>
                        <span className={`font-semibold ${stockBajo ? 'text-[#B3261E]' : ''}`}>
                          {producto.stock}
                        </span>{' '}
                        <span className="text-xs text-[#6B5A64]">/ {producto.stock_minimo}</span>
                        {stockBajo && (
                          <span className="ml-2 rounded-md bg-[#FDE8EC] px-2 py-0.5 text-xs font-semibold text-[#B3261E]">
                            Bajo
                          </span>
                        )}
                      </td>
                      <td className={`${celda} whitespace-nowrap text-[#6B5A64]`}>
                        {formatearMoneda(producto.costo_unitario)}
                      </td>
                      <td className={`${celda} whitespace-nowrap font-semibold`}>
                        {formatearMoneda(producto.precio_venta)}
                      </td>
                      <td className={`${celda} whitespace-nowrap`}>
                        <button
                          type="button"
                          onClick={() => handleToggleEstado(producto.id)}
                          title="Clic para cambiar estado"
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${focus} ${
                            producto.estado === 'Activo'
                              ? 'bg-[#E6F4EA] text-[#1E7E34]'
                              : 'bg-[#F3ECEF] text-[#6B5A64]'
                          }`}
                        >
                          {producto.estado}
                        </button>
                      </td>
                      <td className={`${celda} whitespace-nowrap`}>
                        <Acciones
                          onView={() => openModal('detail', producto)}
                          onEdit={() => openModal('edit', producto)}
                          onDelete={() => setProductoEliminar(producto)}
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
          {productosPaginados.map((producto) => {
            const stockBajo = producto.stock <= producto.stock_minimo
            return (
              <article
                key={producto.id}
                className="rounded-xl border border-[#F4D4E0] bg-white p-3.5 hover:bg-[#FDF6F8]"
              >
                <header className="mb-2 flex items-center justify-between gap-2 font-bold">
                  <span>{producto.nombre}</span>
                  <code className="rounded-md bg-[#F4D4E0] px-1.5 py-0.5 font-mono text-xs">
                    {producto.sku}
                  </code>
                </header>
                <p className="text-sm text-[#6B5A64]">
                  {getNombreCategoria(producto.categoria_id)} · {producto.unidad_medida}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span>
                    Stock: <strong className={stockBajo ? 'text-[#B3261E]' : ''}>{producto.stock}</strong> (mín. {producto.stock_minimo})
                  </span>
                  <span className="font-semibold">{formatearMoneda(producto.precio_venta)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleToggleEstado(producto.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                      producto.estado === 'Activo'
                        ? 'bg-[#E6F4EA] text-[#1E7E34]'
                        : 'bg-[#F3ECEF] text-[#6B5A64]'
                    }`}
                  >
                    {producto.estado}
                  </button>
                  <Acciones
                    size="h-11 w-11"
                    onView={() => openModal('detail', producto)}
                    onEdit={() => openModal('edit', producto)}
                    onDelete={() => setProductoEliminar(producto)}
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
              {productosFiltrados.length === 0 ? 0 : indiceInicio + 1}
            </strong>
            –
            <strong className="text-[#3D2C33]">
              {Math.min(indiceInicio + registrosPorPagina, productosFiltrados.length)}
            </strong>{' '}
            de <strong className="text-[#3D2C33]">{productosFiltrados.length}</strong> registros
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
        <Modal title="Crear producto" onClose={() => setIsCreateModalOpen(false)}>
          <ProductoForm
            categorias={CATEGORIAS}
            productosExistentes={productos}
            onCancel={() => setIsCreateModalOpen(false)}
            onSaved={handleCreate}
          />
        </Modal>
      )}

      {/* Modal Detalle */}
      {activeModal === 'detail' && selectedProducto && (
        <ProductosDetailModal
          producto={selectedProducto}
          categoriaNombre={getNombreCategoria(selectedProducto.categoria_id)}
          onClose={() => {
            setActiveModal(null)
            setSelectedProducto(null)
          }}
        />
      )}

      {/* Modal Editar */}
      {activeModal === 'edit' && selectedProducto && (
        <Modal
          title="Editar producto"
          onClose={() => {
            setActiveModal(null)
            setSelectedProducto(null)
          }}
        >
          <ProductoEdit
            producto={selectedProducto}
            categorias={CATEGORIAS}
            productosExistentes={productos}
            onCancel={() => {
              setActiveModal(null)
              setSelectedProducto(null)
            }}
            onSaved={handleUpdate}
          />
        </Modal>
      )}

      {/* Modal Confirmar Eliminación */}
      {productoEliminar && (
        <ConfirmDeleteModal
          titulo="Eliminar producto"
          mensaje="¿De verdad deseas eliminar este producto del catálogo?"
          nombreElemento={`${productoEliminar.sku} - ${productoEliminar.nombre}`}
          onCancel={() => setProductoEliminar(null)}
          onConfirm={() => {
            handleDelete(productoEliminar.id)
            setProductoEliminar(null)
          }}
        />
      )}
    </section>
  )
}

export default GestionProductos