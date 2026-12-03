import { useState } from 'react'
import Modal from '../../../routers/utils/modal'
import { CompraForm } from './comprasForm'
import { ComprasDetailModal } from './comprasDetailModal'
import { CompraEdit } from './comprasEditModal'



// Iconos de línea (trazo 1.8, 20 x 20)
const Svg = ({ children, className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {children}
  </svg>
)
const IconPlus = () => <Svg><path d="M12 5v14M5 12h14" /></Svg>
const IconEye = () => <Svg><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Svg>
const IconEdit = () => <Svg><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" /></Svg>
const IconSearch = () => <Svg><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></Svg>

// Estados: color + icono + texto
const estados = {
  Pendiente: { clase: 'bg-[#FDF1D3] text-[#7A4B00]', icono: <Svg className="h-3.5 w-3.5"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg> },
  Recibida: { clase: 'bg-[#E3F3EA] text-[#1F5A43]', icono: <Svg className="h-3.5 w-3.5"><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></Svg> },
  Anulada: { clase: 'bg-[#FCE4E7] text-[#8E1F2B]', icono: <Svg className="h-3.5 w-3.5"><circle cx="12" cy="12" r="9" /><path d="M9 9l6 6M15 9l-6 6" /></Svg> },
}

const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'
const control = `rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-[15px] text-[#3D2C33] ${focus}`
const iconBtn = `grid place-items-center rounded-[10px] border border-[#F4D4E0] bg-white text-[#B83A6E] hover:bg-[#F4D4E0] ${focus}`
const IconReport = () => <Svg><path d="M4 4h16v16H4z" /><path d="M8 2v4M16 2v4M4 8h16" /></Svg>
const celda = 'whitespace-nowrap border-b border-[#F4D4E0] px-4 py-3'


const Estado = ({ estado }) => {
  const estadoSeguro = estados[estado] ? estado : 'Pendiente'
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[13px] font-semibold ${estados[estadoSeguro].clase}`}>
      {estados[estadoSeguro].icono} {estadoSeguro}
    </span>
  )
}

const formatearFecha = (fecha) => {
  if (!fecha) return '-'
  const valor = new Date(fecha)
  if (Number.isNaN(valor.getTime())) return fecha
  return valor.toLocaleDateString('es-CO', { timeZone: 'UTC' })
}

const proveedores = {
  1: { nombre: 'Distribuidora Cosmética Andina S.A.S.', nit: '900123456-1' },
  2: { nombre: 'Aromas y Esencias Ltda.', nit: '900234567-2' },
  3: { nombre: 'Insumos Desechables del Valle S.A.S.', nit: '900345678-3' },
  4: { nombre: 'Natural Spa Suppliers S.A.S.', nit: '900456789-4' },
  5: { nombre: 'Ceras y Aceites Profesionales S.A.S.', nit: '900567890-5' }
}

const encargados = {
  '71654321': 'Camilo Herrera Díaz',
  '43215678': 'Laura Gómez Restrepo'
}

const comprasIniciales = [
  {
    id: 1,
    estado: 'Recibida',
    proveedor: proveedores[1].nombre,
    nit: proveedores[1].nit,
    proveedorId: 1,
    encargado: encargados['71654321'],
    encargadoDocumento: '71654321',
    fecha: '01/11/2026',
    entrega: '04/11/2026',
    fechaCompraOriginal: '2026-11-01',
    fechaEntregaOriginal: '2026-11-04',
    bodega: 'Bodega principal',
    observaciones: 'Reposición mensual de cremas y mascarillas.',
    subtotal: 1010000,
    iva: 191900,
    total: 1201900,
    porcentajeIva: 19,
    productos: [
      { sku: 'CRE-001', nombre: 'Crema hidratante facial 250 ml', cantidad: 20, valor: '$ 28.000', subtotal: '$ 560.000' },
      { sku: 'CRE-002', nombre: 'Mascarilla de arcilla 1 kg', cantidad: 10, valor: '$ 45.000', subtotal: '$ 450.000' }
    ]
  },
  {
    id: 2,
    estado: 'Pendiente',
    proveedor: proveedores[2].nombre,
    nit: proveedores[2].nit,
    proveedorId: 2,
    encargado: encargados['43215678'],
    encargadoDocumento: '43215678',
    fecha: '15/11/2026',
    entrega: '20/11/2026',
    fechaCompraOriginal: '2026-11-15',
    fechaEntregaOriginal: '2026-11-20',
    bodega: 'Bodega auxiliar',
    observaciones: 'Reposición de aceites.',
    subtotal: 360000,
    iva: 68400,
    total: 428400,
    porcentajeIva: 19,
    productos: [
      { sku: 'ACE-001', nombre: 'Aceite de almendras 500 ml', cantidad: 8, valor: '$ 45.000', subtotal: '$ 360.000' }
    ]
  }
]

// Acciones: ver, editar y anular. size cambia entre escritorio y celular
const Acciones = ({ size = 'h-9 w-9', onView, onEdit }) => (
  <div className="flex gap-2">
    <button type="button" onClick={onView} title="Ver detalle" aria-label="Ver detalle" className={`${iconBtn} ${size}`}><IconEye /></button>
    <button type="button" onClick={onEdit} title="Editar" aria-label="Editar" className={`${iconBtn} ${size}`}><IconEdit /></button>
  </div>
)

export const Compras = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [activeModal, setActiveModal] = useState(null)
  const [compras, setCompras] = useState(comprasIniciales)
  const [selectedCompra, setSelectedCompra] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState('')
  const [estadoFiltro, setEstadoFiltro] = useState('Estado: Todos')

  const comprasFiltradas = compras.filter((compra) => {
    const coincideBusqueda =
      !search ||
      `${compra.id} ${compra.proveedor} ${compra.encargado}`
        .toLowerCase()
        .includes(search.toLowerCase())
    const coincideEstado =
      estadoFiltro === 'Estado: Todos' || compra.estado === estadoFiltro
    return coincideBusqueda && coincideEstado
  })
  const totalPages = Math.max(1, Math.ceil(comprasFiltradas.length / 10))
  const comprasPagina = comprasFiltradas.slice((currentPage - 1) * 10, currentPage * 10)
  const pagination = {
    page: currentPage,
    totalPages,
    total: comprasFiltradas.length
  }

  const guardarCompraNueva = (datos) => {
    const proveedor = proveedores[datos.proveedor_id]
    const nuevaCompra = {
      id: Math.max(0, ...compras.map((compra) => Number(compra.id))) + 1,
      estado: datos.estado,
      proveedor: proveedor.nombre,
      nit: proveedor.nit,
      proveedorId: Number(datos.proveedor_id),
      encargado: encargados[datos.encargado_documento] || datos.encargado_documento,
      encargadoDocumento: datos.encargado_documento,
      fecha: formatearFecha(datos.fecha_compra),
      entrega: formatearFecha(datos.fecha_entrega),
      fechaCompraOriginal: datos.fecha_compra,
      fechaEntregaOriginal: datos.fecha_entrega,
      bodega: datos.bodega_destino,
      observaciones: datos.observaciones,
      subtotal: datos.subtotal,
      iva: datos.iva,
      total: datos.total,
      porcentajeIva: datos.porcentajeIva,
      productos: datos.productos
    }
    setCompras((actuales) => [nuevaCompra, ...actuales])
    setCurrentPage(1)
    setIsCreateModalOpen(false)
  }

  const actualizarCompra = (datos) => {
    const proveedor = proveedores[datos.proveedor_id]
    setCompras((actuales) =>
      actuales.map((compra) =>
        compra.id === selectedCompra.id
          ? {
              ...compra,
              estado: datos.estado,
              proveedor: proveedor.nombre,
              nit: proveedor.nit,
              proveedorId: Number(datos.proveedor_id),
              encargado: encargados[datos.encargado_documento] || datos.encargado_documento,
              encargadoDocumento: datos.encargado_documento,
              fecha: formatearFecha(datos.fecha_compra),
              entrega: formatearFecha(datos.fecha_entrega),
              fechaCompraOriginal: datos.fecha_compra,
              fechaEntregaOriginal: datos.fecha_entrega,
              bodega: datos.bodega_destino,
              observaciones: datos.observaciones,
              porcentajeIva: Number(datos.porcentajeIva),
              subtotal: datos.subtotal,
              iva: datos.iva,
              total: datos.total
            }
          : compra
      )
    )
    setActiveModal(null)
  }

  return (
    <section className="mx-auto max-w-[1800px] space-y-6 px-6 py-8 text-[15px] text-[#3D2C33] md:px-10 md:py-10">
      {/* Encabezado */}
      <header>
        <h1 className="text-2xl font-bold leading-tight md:text-[28px]">Gestión de compras</h1>
        <p className="mt-1 max-w-[70ch] text-[#6B5A64]">
          Registra las compras de productos a los proveedores.
        </p>
      </header>

      <div className="rounded-xl border border-[#F4D4E0] bg-white">
        {/* Barra de herramientas */}
        <div className="flex flex-wrap gap-3 border-b border-[#F4D4E0] p-4">
          <div className="relative min-w-[200px] flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6B5A64]"><IconSearch /></span>
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por proveedor o encargado" aria-label="Buscar por proveedor o encargado" className={`w-full pl-10 ${control}`} />
          </div>
          <select value={estadoFiltro} onChange={(event) => setEstadoFiltro(event.target.value)} aria-label="Filtrar por estado" className={control}>
            <option>Estado: Todos</option>
            <option>Pendiente</option>
            <option>Recibida</option>
            <option>Anulada</option>
          </select>
          <input type="date" aria-label="Desde" className={control} />
          <input type="date" aria-label="Hasta" className={control} />
          <button type="button" className={`inline-flex items-center gap-2 rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}>
            <IconReport /> Generar reporte
          </button>
          <button type="button" onClick={() => setIsCreateModalOpen(true)} className={`inline-flex items-center gap-2 rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}>
            <IconPlus /> Crear compra
          </button>
        </div>

        {/* Tabla (pantallas medianas y grandes) */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-[13px] font-semibold text-[#6B5A64]">
                <th className="border-b border-[#F4D4E0] px-4 py-3">N.º</th>
                <th className="border-b border-[#F4D4E0] px-4 py-3">Fecha</th>
                <th className="border-b border-[#F4D4E0] px-4 py-3">Entrega</th>
                <th className="border-b border-[#F4D4E0] px-4 py-3">Proveedor</th>
                <th className="border-b border-[#F4D4E0] px-4 py-3">Encargado</th>
                <th className="border-b border-[#F4D4E0] px-4 py-3">Estado</th>
                <th className="border-b border-[#F4D4E0] px-4 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {comprasPagina.map((c) => (
                <tr key={c.id} className="hover:bg-[#FDF6F8]">
                  <td className={celda}><code className="rounded-md bg-[#F4D4E0] px-1.5 py-0.5 font-mono text-[13px]">{c.id}</code></td>
                  <td className={celda}>{c.fecha}</td>
                  <td className={celda}>{c.entrega}</td>
                  <td className={`${celda} font-semibold`}>{c.proveedor}</td>
                  <td className={celda}>{c.encargado}</td>
                  <td className={celda}><Estado estado={c.estado} /></td>
                  <td className={celda}><Acciones onView={() => { setSelectedCompra(c); setActiveModal('detail') }} onEdit={() => { setSelectedCompra(c); setActiveModal('edit') }} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tarjetas (celular) */}
        <div className="space-y-3 p-3 md:hidden">
          {comprasPagina.map((c) => (
            <article key={c.id} className="rounded-xl border border-[#F4D4E0] bg-white p-3.5">
              <header className="mb-2 flex items-center justify-between gap-2 font-bold">
                <span>Compra N.º {c.id}</span>
                <Estado estado={c.estado} />
              </header>
              <dl className="mb-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-[#6B5A64]">Proveedor</dt><dd className="text-right">{c.proveedor}</dd>
                <dt className="text-[#6B5A64]">Encargado</dt><dd className="text-right">{c.encargado}</dd>
                <dt className="text-[#6B5A64]">Fecha</dt><dd className="text-right">{c.fecha}</dd>
                <dt className="text-[#6B5A64]">Entrega</dt><dd className="text-right">{c.entrega}</dd>
              </dl>
              <div className="flex justify-end"><Acciones size="h-11 w-11" onView={() => { setSelectedCompra(c); setActiveModal('detail') }} onEdit={() => { setSelectedCompra(c); setActiveModal('edit') }} /></div>
            </article>
          ))}
        </div>

        {/* Paginación */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm text-[#6B5A64]">
          <span>
            {pagination
              ? `Mostrando página ${pagination.page} de ${pagination.totalPages} (${pagination.total} compras)`
              : 'No hay información de paginación'}
          </span>
          <div className="flex gap-1">
            <button type="button" disabled={!pagination || currentPage === 1} onClick={() => setCurrentPage((page) => page - 1)} aria-label="Página anterior" className={`h-9 min-w-9 rounded-[10px] border border-[#F4D4E0] bg-white font-semibold disabled:opacity-45 ${focus}`}>‹</button>
            {pagination && Array.from({ length: pagination.totalPages }, (_, index) => index + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-current={currentPage === page ? 'page' : undefined}
                className={`h-9 min-w-9 rounded-[10px] border ${currentPage === page ? 'border-[#B83A6E] bg-[#B83A6E] text-white' : 'border-[#F4D4E0] bg-white text-[#3D2C33] hover:bg-[#F4D4E0]'} font-semibold ${focus}`}
              >
                {page}
              </button>
            ))}
            <button type="button" disabled={!pagination || currentPage === pagination.totalPages} onClick={() => setCurrentPage((page) => page + 1)} aria-label="Página siguiente" className={`h-9 min-w-9 rounded-[10px] border border-[#F4D4E0] bg-white font-semibold disabled:opacity-45 ${focus}`}>›</button>
          </div>
        </div>
      </div>

      {isCreateModalOpen && (
        <Modal title="Crear compra" onClose={() => setIsCreateModalOpen(false)}>
          <CompraForm
            onCancel={() => setIsCreateModalOpen(false)}
            onSaved={guardarCompraNueva}
          />
        </Modal>
      )}
      {activeModal === 'detail' && (
        <ComprasDetailModal
          compra={selectedCompra}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'edit' && (
        <Modal title="Editar compra" onClose={() => setActiveModal(null)}>
          <CompraEdit
            compra={selectedCompra}
            onCancel={() => setActiveModal(null)}
            onSaved={actualizarCompra}
          />
        </Modal>
      )}
    </section>
  )
}