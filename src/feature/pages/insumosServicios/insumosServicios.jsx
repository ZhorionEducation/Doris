import { useState } from 'react'
import Modal from '../../../routers/utils/modal'
import InsumosServiciosForm from './insumosServiciosForm'
import { InsumosServiciosDetailModal } from './insumosServiciosDetailModal'
import { InsumosServiciosEditModal } from './insumosServiciosEditModal'
import { AccionesIconos } from '../../components/accionesIconos'

const serviciosDisponibles = [
  { codigo: 'SRV-001', nombre: 'Limpieza facial profunda' },
  { codigo: 'SRV-002', nombre: 'Masaje relajante' },
  { codigo: 'SRV-003', nombre: 'Masaje descontracturante' },
  { codigo: 'SRV-004', nombre: 'Hidratación corporal' },
  { codigo: 'SRV-005', nombre: 'Depilación con cera de piernas' },
  { codigo: 'SRV-006', nombre: 'AAA' },
]

const productosDisponibles = [
  { id: 1, nombre: 'Crema hidratante facial 250 ml' },
  { id: 2, nombre: 'Aceite de almendras 500 ml' },
  { id: 3, nombre: 'Mascarilla de arcilla 1 kg' },
  { id: 4, nombre: 'Toallas desechables x50' },
  { id: 5, nombre: 'Aceite esencial de lavanda 30 ml' },
  { id: 6, nombre: 'Guantes de nitrilo caja x100' },
  { id: 7, nombre: 'Cera depilatoria 500 g' },
]

const insumosIniciales = [
  { id: 1, servicioCodigo: 'SRV-001', servicio: 'Limpieza facial profunda', productoId: 1, insumo: 'Crema hidratante facial 250 ml', cantidad: 0.02, observaciones: '', activo: true },
  { id: 2, servicioCodigo: 'SRV-001', servicio: 'Limpieza facial profunda', productoId: 3, insumo: 'Mascarilla de arcilla 1 kg', cantidad: 0.05, observaciones: '', activo: true },
  { id: 3, servicioCodigo: 'SRV-002', servicio: 'Masaje relajante', productoId: 2, insumo: 'Aceite de almendras 500 ml', cantidad: 0.05, observaciones: '', activo: true },
  { id: 4, servicioCodigo: 'SRV-002', servicio: 'Masaje relajante', productoId: 4, insumo: 'Toallas desechables x50', cantidad: 1, observaciones: '', activo: true },
  { id: 5, servicioCodigo: 'SRV-003', servicio: 'Masaje descontracturante', productoId: 2, insumo: 'Aceite de almendras 500 ml', cantidad: 0.08, observaciones: '', activo: true },
  { id: 6, servicioCodigo: 'SRV-003', servicio: 'Masaje descontracturante', productoId: 4, insumo: 'Toallas desechables x50', cantidad: 2, observaciones: '', activo: true },
  { id: 7, servicioCodigo: 'SRV-004', servicio: 'Hidratación corporal', productoId: 1, insumo: 'Crema hidratante facial 250 ml', cantidad: 0.05, observaciones: '', activo: true },
  { id: 8, servicioCodigo: 'SRV-005', servicio: 'Depilación con cera de piernas', productoId: 7, insumo: 'Cera depilatoria 500 g', cantidad: 0.2, observaciones: '', activo: true },
  { id: 9, servicioCodigo: 'SRV-005', servicio: 'Depilación con cera de piernas', productoId: 4, insumo: 'Toallas desechables x50', cantidad: 1, observaciones: '', activo: true },
  { id: 10, servicioCodigo: 'SRV-001', servicio: 'Limpieza facial profunda', productoId: 5, insumo: 'Aceite esencial de lavanda 30 ml', cantidad: 22, observaciones: 'www', activo: true },
]

const elementosPorPagina = 4

const focus =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'

const control =
  `rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-[15px] text-[#3D2C33] ${focus}`

const celda = 'border-b border-[#F4D4E0] px-4 py-3 align-top'

const Estado = ({ activo }) => (
  <span
    className={`inline-flex rounded-full px-2.5 py-0.5 text-[13px] font-semibold ${
      activo ? 'bg-[#E3F3EA] text-[#1F5A43]' : 'bg-[#F4D4E0] text-[#6B5A64]'
    }`}
  >
    {activo ? 'Activo' : 'Inactivo'}
  </span>
)

export const InsumosServicios = () => {
  const [insumos, setInsumos] = useState(insumosIniciales)
  const [busqueda, setBusqueda] = useState('')
  const [estadoFiltro, setEstadoFiltro] = useState('Todos')
  const [servicioFiltro, setServicioFiltro] = useState('Todos')
  const [pagina, setPagina] = useState(1)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [insumoSeleccionado, setInsumoSeleccionado] = useState(null)
  const [modalActivo, setModalActivo] = useState(null)

  const busquedaNormalizada = busqueda.trim().toLowerCase()

  const insumosFiltrados = insumos.filter((registro) => {
    const texto = [
      registro.servicio,
      registro.insumo,
      registro.observaciones,
    ]
      .join(' ')
      .toLowerCase()

    const coincideTexto = texto.includes(busquedaNormalizada)
    const coincideEstado =
      estadoFiltro === 'Todos' ||
      (estadoFiltro === 'Activos' && registro.activo) ||
      (estadoFiltro === 'Inactivos' && !registro.activo)
    const coincideServicio =
      servicioFiltro === 'Todos' || registro.servicio === servicioFiltro

    return coincideTexto && coincideEstado && coincideServicio
  })

  const totalPaginas = Math.max(
    1,
    Math.ceil(insumosFiltrados.length / elementosPorPagina)
  )
  const paginaActual = Math.min(pagina, totalPaginas)
  const inicio = (paginaActual - 1) * elementosPorPagina
  const fin = Math.min(inicio + elementosPorPagina, insumosFiltrados.length)
  const insumosPagina = insumosFiltrados.slice(
    inicio,
    inicio + elementosPorPagina
  )

  const agregarInsumo = (nuevoInsumo) => {
    setInsumos((actuales) => [
      ...actuales,
      {
        ...nuevoInsumo,
        id: Math.max(0, ...actuales.map((registro) => registro.id)) + 1,
      },
    ])
    setPagina(1)
    setIsCreateModalOpen(false)
  }

  const abrirModalAccion = (tipo, registro) => {
    setInsumoSeleccionado(registro)
    setModalActivo(tipo)
  }

  const cerrarModalAccion = () => {
    setModalActivo(null)
    setInsumoSeleccionado(null)
  }

  const actualizarInsumo = (registroActualizado) => {
    setInsumos((actuales) =>
      actuales.map((registro) =>
        registro.id === registroActualizado.id ? registroActualizado : registro
      )
    )
    cerrarModalAccion()
  }

  const desactivarInsumo = (registro) => {
    if (
      !window.confirm(
        `¿Deseas desactivar el insumo "${registro.insumo}" de "${registro.servicio}"?`
      )
    ) {
      return
    }

    setInsumos((actuales) =>
      actuales.map((actual) =>
        actual.id === registro.id ? { ...actual, activo: false } : actual
      )
    )
  }

  return (
    <section className="mx-auto max-w-[1800px] space-y-6 px-6 py-8 text-[15px] text-[#3D2C33] md:px-10 md:py-10">
      <header>
        <h1 className="text-2xl font-bold leading-tight md:text-[28px]">
          Insumos de servicios
        </h1>
        <p className="mt-1 max-w-[70ch] text-[#6B5A64]">
          Administra los insumos y cantidades requeridos para cada servicio.
        </p>
      </header>

      <div className="rounded-xl border border-[#F4D4E0] bg-white">
        <div className="flex flex-wrap gap-3 border-b border-[#F4D4E0] p-4">
          <input
            type="search"
            value={busqueda}
            onChange={(event) => {
              setBusqueda(event.target.value)
              setPagina(1)
            }}
            placeholder="Buscar por servicio o insumo"
            aria-label="Buscar insumos de servicios"
            className={`min-w-[200px] flex-1 ${control}`}
          />

          <select
            value={servicioFiltro}
            onChange={(event) => {
              setServicioFiltro(event.target.value)
              setPagina(1)
            }}
            aria-label="Filtrar por servicio"
            className={control}
          >
            <option>Todos</option>
            {serviciosDisponibles.map((servicio) => (
              <option key={servicio.codigo}>{servicio.nombre}</option>
            ))}
          </select>

          <select
            value={estadoFiltro}
            onChange={(event) => {
              setEstadoFiltro(event.target.value)
              setPagina(1)
            }}
            aria-label="Filtrar por estado"
            className={control}
          >
            <option>Todos</option>
            <option>Activos</option>
            <option>Inactivos</option>
          </select>

          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className={`rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}
          >
            + Asignar insumo
          </button>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-[13px] font-semibold text-[#6B5A64]">
                <th className={celda}>Servicio</th>
                <th className={celda}>Insumo</th>
                <th className={celda}>Cantidad</th>
                <th className={celda}>Observaciones</th>
                <th className={celda}>Estado</th>
                <th className={celda}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {insumosPagina.map((registro) => (
                <tr key={registro.id} className="hover:bg-[#FDF6F8]">
                  <td className={`${celda} min-w-[170px] font-semibold`}>
                    {registro.servicio}
                  </td>
                  <td className={`${celda} min-w-[170px]`}>{registro.insumo}</td>
                  <td className={`${celda} whitespace-nowrap tabular-nums`}>
                    {registro.cantidad}
                  </td>
                  <td className={`${celda} min-w-[180px]`}>
                    {registro.observaciones || '—'}
                  </td>
                  <td className={`${celda} whitespace-nowrap`}>
                    <Estado activo={registro.activo} />
                  </td>
                  <td className={`${celda} whitespace-nowrap`}>
                    <AccionesIconos
                      active={registro.activo}
                      label={`la asignación de ${registro.insumo}`}
                      onView={() => abrirModalAccion('detail', registro)}
                      onEdit={() => abrirModalAccion('edit', registro)}
                      onDeactivate={() => desactivarInsumo(registro)}
                    />
                  </td>
                </tr>
              ))}
              {insumosFiltrados.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-4 py-8 text-center text-[#6B5A64]">
                    No se encontraron insumos para servicios.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="space-y-3 p-3 md:hidden">
          {insumosPagina.map((registro) => (
            <article
              key={registro.id}
              className="rounded-xl border border-[#F4D4E0] p-3.5"
            >
              <header className="mb-2 flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-bold">{registro.servicio}</h2>
                  <p className="text-sm text-[#6B5A64]">{registro.insumo}</p>
                </div>
                <Estado activo={registro.activo} />
              </header>

              <dl className="mb-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-[#6B5A64]">Cantidad</dt>
                <dd className="text-right">{registro.cantidad}</dd>
              </dl>

              <p className="mb-3 text-sm text-[#6B5A64]">
                {registro.observaciones || 'Sin observaciones'}
              </p>

              <AccionesIconos
                mobile
                active={registro.activo}
                label={`la asignación de ${registro.insumo}`}
                onView={() => abrirModalAccion('detail', registro)}
                onEdit={() => abrirModalAccion('edit', registro)}
                onDeactivate={() => desactivarInsumo(registro)}
              />
            </article>
          ))}
          {insumosFiltrados.length === 0 && (
            <p className="py-6 text-center text-[#6B5A64]">
              No se encontraron insumos para servicios.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm text-[#6B5A64]">
          <span>
            Mostrando {insumosFiltrados.length === 0 ? 0 : inicio + 1} a {fin} de{' '}
            {insumosFiltrados.length} registros
          </span>
          <nav aria-label="Paginación de insumos" className="flex gap-1">
            <button
              type="button"
              disabled={paginaActual === 1}
              onClick={() => setPagina(paginaActual - 1)}
              aria-label="Página anterior"
              className={`h-9 min-w-9 rounded-[10px] border border-[#F4D4E0] bg-white font-semibold disabled:opacity-45 ${focus}`}
            >
              ‹
            </button>
            {Array.from({ length: totalPaginas }, (_, indice) => indice + 1).map(
              (numero) => (
                <button
                  key={numero}
                  type="button"
                  onClick={() => setPagina(numero)}
                  aria-current={paginaActual === numero ? 'page' : undefined}
                  className={`h-9 min-w-9 rounded-[10px] border font-semibold ${focus} ${
                    paginaActual === numero
                      ? 'border-[#B83A6E] bg-[#B83A6E] text-white'
                      : 'border-[#F4D4E0] bg-white text-[#3D2C33] hover:bg-[#F4D4E0]'
                  }`}
                >
                  {numero}
                </button>
              )
            )}
            <button
              type="button"
              disabled={paginaActual === totalPaginas}
              onClick={() => setPagina(paginaActual + 1)}
              aria-label="Página siguiente"
              className={`h-9 min-w-9 rounded-[10px] border border-[#F4D4E0] bg-white font-semibold text-[#3D2C33] hover:bg-[#F4D4E0] disabled:opacity-45 ${focus}`}
            >
              ›
            </button>
          </nav>
        </div>
      </div>

      {isCreateModalOpen && (
        <Modal
          title="Asignar insumo a servicio"
          onClose={() => setIsCreateModalOpen(false)}
        >
          <InsumosServiciosForm
            serviciosDisponibles={serviciosDisponibles}
            productosDisponibles={productosDisponibles}
            onCancel={() => setIsCreateModalOpen(false)}
            onSaved={agregarInsumo}
          />
        </Modal>
      )}

      {modalActivo === 'detail' && insumoSeleccionado && (
        <InsumosServiciosDetailModal
          registro={insumoSeleccionado}
          onClose={cerrarModalAccion}
        />
      )}

      {modalActivo === 'edit' && insumoSeleccionado && (
        <InsumosServiciosEditModal
          registro={insumoSeleccionado}
          serviciosDisponibles={serviciosDisponibles}
          productosDisponibles={productosDisponibles}
          onClose={cerrarModalAccion}
          onSaved={actualizarInsumo}
        />
      )}
    </section>
  )
}

export default InsumosServicios