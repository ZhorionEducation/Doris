import { useEffect, useState } from 'react'
import Modal from '../../../routers/utils/modal'
import InsumosServiciosForm from './insumosServiciosForm'
import { InsumosServiciosDetailModal } from './insumosServiciosDetailModal'
import { InsumosServiciosEditModal } from './insumosServiciosEditModal'
import { AccionesIconos } from '../../components/accionesIconos'

const citasDisponibles = [
  { id: 1, fecha: '01/11/2026', horaInicio: '09:00', cliente: 'Ana Rodríguez', servicio: 'Limpieza Facial Profunda' },
  { id: 2, fecha: '01/11/2026', horaInicio: '10:30', cliente: 'Carlos Mejía', servicio: 'Masaje Relajante' },
  { id: 3, fecha: '02/11/2026', horaInicio: '14:00', cliente: 'María Torres', servicio: 'Manicure Semipermanente' },
  { id: 4, fecha: '03/11/2026', horaInicio: '11:00', cliente: 'Sofía Vargas', servicio: 'Depilación Láser' },
  { id: 5, fecha: '04/11/2026', horaInicio: '16:00', cliente: 'Luis Herrera', servicio: 'Tratamiento Capilar' },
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

const registrosIniciales = [
  {
    id: 1,
    citaId: 1,
    cita: citasDisponibles[0],
    productos: [
      {
        productoId: 1,
        nombre: 'Crema hidratante facial 250 ml',
        cantidad: 5,
      },
      {
        productoId: 3,
        nombre: 'Mascarilla de arcilla 1 kg',
        cantidad: 2,
      },
    ],
    fichaTecnica:
      'Realizar limpieza facial. Aplicar crema hidratante y mascarilla según el protocolo.',
    activo: true,
  },
  {
    id: 2,
    citaId: 2,
    cita: citasDisponibles[1],
    productos: [
      {
        productoId: 2,
        nombre: 'Aceite de almendras 500 ml',
        cantidad: 20,
      },
      {
        productoId: 4,
        nombre: 'Toallas desechables x50',
        cantidad: 1,
      },
    ],
    fichaTecnica:
      'Utilizar aceite de almendras durante el masaje y preparar una toalla limpia.',
    activo: true,
  },
  {
    id: 3,
    citaId: 3,
    cita: citasDisponibles[2],
    productos: [
      {
        productoId: 4,
        nombre: 'Toallas desechables x50',
        cantidad: 1,
      },
      {
        productoId: 6,
        nombre: 'Guantes de nitrilo caja x100',
        cantidad: 1,
      },
    ],
    fichaTecnica:
      'Preparar los materiales desechables y utilizar guantes limpios durante el procedimiento.',
    activo: true,
  },
]

const elementosPorPagina = 4
const CLAVE_ALMACENAMIENTO = 'doris-insumos-agenda'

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

export const InsumosCitas = () => {
  const [registros, setRegistros] = useState(() => {
    const registrosGuardados = localStorage.getItem(CLAVE_ALMACENAMIENTO)

    if (!registrosGuardados) {
      return registrosIniciales
    }

    const datosGuardados = JSON.parse(registrosGuardados)

    if (!Array.isArray(datosGuardados) || datosGuardados.length === 0) {
      return registrosIniciales
    }

    const citasGuardadas = new Set(
      datosGuardados.map((registro) => registro.citaId)
    )
    const registrosDeEjemploFaltantes = registrosIniciales.filter(
      (registro) => !citasGuardadas.has(registro.citaId)
    )
    const siguienteId =
      Math.max(0, ...datosGuardados.map((registro) => Number(registro.id) || 0)) + 1

    return [
      ...datosGuardados,
      ...registrosDeEjemploFaltantes.map((registro, indice) => ({
        ...registro,
        id: siguienteId + indice,
      })),
    ]
  })
  const [busqueda, setBusqueda] = useState('')
  const [estadoFiltro, setEstadoFiltro] = useState('Todos')
  const [citaFiltro, setCitaFiltro] = useState('Todas')
  const [pagina, setPagina] = useState(1)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [registroSeleccionado, setRegistroSeleccionado] = useState(null)
  const [modalActivo, setModalActivo] = useState(null)

  useEffect(() => {
    localStorage.setItem(
      CLAVE_ALMACENAMIENTO,
      JSON.stringify(registros)
    )
  }, [registros])

  const busquedaNormalizada = busqueda.trim().toLowerCase()

  const registrosFiltrados = registros.filter((registro) => {
    const texto = [
      registro.cita.cliente,
      registro.cita.servicio,
      registro.cita.fecha,
      registro.fichaTecnica,
      ...registro.productos.map((producto) => producto.nombre),
    ]
      .join(' ')
      .toLowerCase()

    const coincideTexto = texto.includes(busquedaNormalizada)
    const coincideEstado =
      estadoFiltro === 'Todos' ||
      (estadoFiltro === 'Activos' && registro.activo) ||
      (estadoFiltro === 'Inactivos' && !registro.activo)
    const coincideCita =
      citaFiltro === 'Todas' || String(registro.citaId) === citaFiltro

    return coincideTexto && coincideEstado && coincideCita
  })

  const totalPaginas = Math.max(
    1,
    Math.ceil(registrosFiltrados.length / elementosPorPagina)
  )
  const paginaActual = Math.min(pagina, totalPaginas)
  const inicio = (paginaActual - 1) * elementosPorPagina
  const fin = Math.min(inicio + elementosPorPagina, registrosFiltrados.length)
  const registrosPagina = registrosFiltrados.slice(
    inicio,
    inicio + elementosPorPagina
  )

  const citasSinAsignacion = citasDisponibles.filter(
    (cita) => !registros.some((registro) => registro.citaId === cita.id)
  )

  const agregarRegistro = (nuevoRegistro) => {
    setRegistros((actuales) => [
      ...actuales,
      {
        ...nuevoRegistro,
        id: Math.max(0, ...actuales.map((registro) => registro.id)) + 1,
      },
    ])
    setPagina(1)
    setIsCreateModalOpen(false)
  }

  const abrirModalAccion = (tipo, registro) => {
    setRegistroSeleccionado(registro)
    setModalActivo(tipo)
  }

  const cerrarModalAccion = () => {
    setModalActivo(null)
    setRegistroSeleccionado(null)
  }

  const actualizarRegistro = (registroActualizado) => {
    setRegistros((actuales) =>
      actuales.map((registro) =>
        registro.id === registroActualizado.id
          ? registroActualizado
          : registro
      )
    )
    cerrarModalAccion()
  }

  const desactivarRegistro = (registro) => {
    if (
      !window.confirm(
        `¿Deseas desactivar los insumos de la cita de ${registro.cita.cliente}?`
      )
    ) {
      return
    }

    setRegistros((actuales) =>
      actuales.map((actual) =>
        actual.id === registro.id ? { ...actual, activo: false } : actual
      )
    )
  }

  return (
    <section className="mx-auto max-w-[1800px] space-y-6 px-6 py-8 text-[15px] text-[#3D2C33] md:px-10 md:py-10">
      <header>
        <h1 className="text-2xl font-bold leading-tight md:text-[28px]">
          Insumos de Agenda
        </h1>
        <p className="mt-1 max-w-[70ch] text-[#6B5A64]">
          Administra los productos y cantidades utilizados en cada cita.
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
            placeholder="Buscar por cita, cliente o producto"
            aria-label="Buscar insumos de agenda"
            className={`min-w-[200px] flex-1 ${control}`}
          />

          <select
            value={citaFiltro}
            onChange={(event) => {
              setCitaFiltro(event.target.value)
              setPagina(1)
            }}
            aria-label="Filtrar por cita"
            className={control}
          >
            <option value="Todas">Cita: Todas</option>
            {citasDisponibles.map((cita) => (
              <option key={cita.id} value={cita.id}>
                {cita.cliente} · {cita.fecha}
              </option>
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
            disabled={citasSinAsignacion.length === 0}
            className={`rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-50 ${focus}`}
          >
            + Asignar productos a cita
          </button>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-[13px] font-semibold text-[#6B5A64]">
                <th className={celda}>Cita</th>
                <th className={celda}>Productos</th>
                <th className={celda}>Ficha técnica</th>
                <th className={celda}>Estado</th>
                <th className={celda}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {registrosPagina.map((registro) => (
                <tr key={registro.id} className="hover:bg-[#FDF6F8]">
                  <td className={`${celda} min-w-[220px]`}>
                    <p className="font-semibold">{registro.cita.cliente}</p>
                    <p className="text-sm text-[#6B5A64]">
                      {registro.cita.fecha} · {registro.cita.horaInicio}
                    </p>
                    <p className="text-sm text-[#6B5A64]">
                      {registro.cita.servicio}
                    </p>
                  </td>
                  <td className={`${celda} min-w-[220px]`}>
                    <ul className="space-y-1">
                      {registro.productos.map((producto) => (
                        <li key={producto.productoId}>
                          {producto.nombre} · Cantidad: {producto.cantidad}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className={`${celda} min-w-[180px]`}>
                    {registro.fichaTecnica || '—'}
                  </td>
                  <td className={`${celda} whitespace-nowrap`}>
                    <Estado activo={registro.activo} />
                  </td>
                  <td className={`${celda} whitespace-nowrap`}>
                    <AccionesIconos
                      active={registro.activo}
                      label={`los insumos de la cita de ${registro.cita.cliente}`}
                      onView={() => abrirModalAccion('detail', registro)}
                      onEdit={() => abrirModalAccion('edit', registro)}
                      onDeactivate={() => desactivarRegistro(registro)}
                    />
                  </td>
                </tr>
              ))}
              {registrosFiltrados.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-4 py-8 text-center text-[#6B5A64]">
                    No hay insumos de agenda para mostrar.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="space-y-3 p-3 md:hidden">
          {registrosPagina.map((registro) => (
            <article
              key={registro.id}
              className="rounded-xl border border-[#F4D4E0] p-3.5"
            >
              <header className="mb-2 flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-bold">{registro.cita.cliente}</h2>
                  <p className="text-sm text-[#6B5A64]">
                    {registro.cita.fecha} · {registro.cita.horaInicio}
                  </p>
                  <p className="text-sm text-[#6B5A64]">
                    {registro.cita.servicio}
                  </p>
                </div>
                <Estado activo={registro.activo} />
              </header>

              <h3 className="mb-1 text-sm font-semibold">Productos</h3>
              <ul className="mb-3 list-inside list-disc text-sm">
                {registro.productos.map((producto) => (
                  <li key={producto.productoId}>
                    {producto.nombre} · Cantidad: {producto.cantidad}
                  </li>
                ))}
              </ul>

              <p className="mb-3 text-sm text-[#6B5A64]">
                <span className="font-semibold">Ficha técnica:</span>{' '}
                {registro.fichaTecnica || 'Sin ficha técnica'}
              </p>

              <AccionesIconos
                mobile
                active={registro.activo}
                label={`los insumos de la cita de ${registro.cita.cliente}`}
                onView={() => abrirModalAccion('detail', registro)}
                onEdit={() => abrirModalAccion('edit', registro)}
                onDeactivate={() => desactivarRegistro(registro)}
              />
            </article>
          ))}
          {registrosFiltrados.length === 0 && (
            <p className="py-6 text-center text-[#6B5A64]">
              No hay insumos de agenda para mostrar.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm text-[#6B5A64]">
          <span>
            Mostrando {registrosFiltrados.length === 0 ? 0 : inicio + 1} a {fin} de{' '}
            {registrosFiltrados.length} citas
          </span>
          <nav aria-label="Paginación de insumos de agenda" className="flex gap-1">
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
          title="Asignar productos a una cita"
          onClose={() => setIsCreateModalOpen(false)}
        >
          <InsumosServiciosForm
            citasDisponibles={citasSinAsignacion}
            productosDisponibles={productosDisponibles}
            onCancel={() => setIsCreateModalOpen(false)}
            onSaved={agregarRegistro}
          />
        </Modal>
      )}

      {modalActivo === 'detail' && registroSeleccionado && (
        <InsumosServiciosDetailModal
          registro={registroSeleccionado}
          onClose={cerrarModalAccion}
        />
      )}

      {modalActivo === 'edit' && registroSeleccionado && (
        <InsumosServiciosEditModal
          registro={registroSeleccionado}
          citasDisponibles={citasDisponibles}
          productosDisponibles={productosDisponibles}
          onClose={cerrarModalAccion}
          onSaved={actualizarRegistro}
        />
      )}
    </section>
  )
}

export default InsumosCitas