import { useState } from 'react'
import Modal from '../../../routers/utils/modal'
import GestionServiciosForm from './gestionServiciosForm'
import { GestionServiciosDetailModal } from './gestionServiciosDetailModal'
import { GestionServiciosEditModal } from './gestionServiciosEditModal'
import { AccionesIconos } from '../../components/accionesIconos'

const categorias = [
  { id: 1, nombre: 'Faciales' },
  { id: 2, nombre: 'Masajes' },
  { id: 3, nombre: 'Corporales' },
  { id: 4, nombre: 'Depilación' },
  { id: 5, nombre: 'Paquetes' },
]

const serviciosIniciales = [
  {
    codigo: 'SRV-001',
    categoriaId: 1,
    categoria: 'Faciales',
    nombre: 'Limpieza facial profunda',
    duracion: 60,
    precioBase: 90000,
    descuento: 0,
    descripcion: 'Limpieza, exfoliación e hidratación del rostro',
    observaciones: '',
    activo: true,
  },
  {
    codigo: 'SRV-002',
    categoriaId: 2,
    categoria: 'Masajes',
    nombre: 'Masaje relajante',
    duracion: 60,
    precioBase: 120000,
    descuento: 10,
    descripcion: 'Masaje de cuerpo completo con aceites',
    observaciones: '',
    activo: true,
  },
  {
    codigo: 'SRV-003',
    categoriaId: 2,
    categoria: 'Masajes',
    nombre: 'Masaje descontracturante',
    duracion: 90,
    precioBase: 160000,
    descuento: 0,
    descripcion: 'Masaje terapéutico para tensión muscular',
    observaciones: '',
    activo: true,
  },
  {
    codigo: 'SRV-004',
    categoriaId: 3,
    categoria: 'Corporales',
    nombre: 'Hidratación corporal',
    duracion: 75,
    precioBase: 140000,
    descuento: 5,
    descripcion: 'Exfoliación e hidratación de todo el cuerpo',
    observaciones: '',
    activo: true,
  },
  {
    codigo: 'SRV-005',
    categoriaId: 4,
    categoria: 'Depilación',
    nombre: 'Depilación con cera de piernas',
    duracion: 45,
    precioBase: 70000,
    descuento: 0,
    descripcion: 'Depilación completa de piernas',
    observaciones: '',
    activo: true,
  },
  {
    codigo: 'SRV-006',
    categoriaId: 1,
    categoria: 'Faciales',
    nombre: 'AAA',
    duracion: 333,
    precioBase: 1111111,
    descuento: 0,
    descripcion: 'eee',
    observaciones: 'eeee',
    activo: true,
  },
]

const elementosPorPagina = 4

const focus =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'

const control =
  `rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-[15px] text-[#3D2C33] ${focus}`

const celda = 'border-b border-[#F4D4E0] px-4 py-3 align-top'

const formatoPrecio = (valor) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(valor) || 0)

const Estado = ({ activo }) => (
  <span
    className={`inline-flex rounded-full px-2.5 py-0.5 text-[13px] font-semibold ${
      activo ? 'bg-[#E3F3EA] text-[#1F5A43]' : 'bg-[#F4D4E0] text-[#6B5A64]'
    }`}
  >
    {activo ? 'Activo' : 'Inactivo'}
  </span>
)

export const GestionServicios = () => {
  const [servicios, setServicios] = useState(serviciosIniciales)
  const [busqueda, setBusqueda] = useState('')
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas')
  const [pagina, setPagina] = useState(1)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [servicioSeleccionado, setServicioSeleccionado] = useState(null)
  const [modalActivo, setModalActivo] = useState(null)

  const busquedaNormalizada = busqueda.trim().toLowerCase()

  const serviciosFiltrados = servicios.filter((servicio) => {
    const textoServicio = [
      servicio.codigo,
      servicio.nombre,
      servicio.categoria,
      servicio.descripcion,
    ]
      .join(' ')
      .toLowerCase()

    const coincideTexto = textoServicio.includes(busquedaNormalizada)
    const coincideCategoria =
      categoriaFiltro === 'Todas' || servicio.categoria === categoriaFiltro

    return coincideTexto && coincideCategoria
  })

  const totalPaginas = Math.max(
    1,
    Math.ceil(serviciosFiltrados.length / elementosPorPagina)
  )
  const paginaActual = Math.min(pagina, totalPaginas)
  const inicio = (paginaActual - 1) * elementosPorPagina
  const fin = Math.min(inicio + elementosPorPagina, serviciosFiltrados.length)
  const serviciosPagina = serviciosFiltrados.slice(
    inicio,
    inicio + elementosPorPagina
  )

  const agregarServicio = (nuevoServicio) => {
    setServicios((actuales) => [...actuales, nuevoServicio])
    setPagina(1)
    setIsCreateModalOpen(false)
  }

  const abrirModalAccion = (tipo, servicio) => {
    setServicioSeleccionado(servicio)
    setModalActivo(tipo)
  }

  const cerrarModalAccion = () => {
    setModalActivo(null)
    setServicioSeleccionado(null)
  }

  const actualizarServicio = (servicioActualizado) => {
    setServicios((actuales) =>
      actuales.map((servicio) =>
        servicio.codigo === servicioActualizado.codigo
          ? servicioActualizado
          : servicio
      )
    )
    cerrarModalAccion()
  }

  const desactivarServicio = (servicio) => {
    if (!window.confirm(`¿Deseas desactivar el servicio "${servicio.nombre}"?`)) {
      return
    }

    setServicios((actuales) =>
      actuales.map((actual) =>
        actual.codigo === servicio.codigo
          ? { ...actual, activo: false }
          : actual
      )
    )
  }

  return (
    <section className="mx-auto max-w-[1800px] space-y-6 px-6 py-8 text-[15px] text-[#3D2C33] md:px-10 md:py-10">
      <header>
        <h1 className="text-2xl font-bold leading-tight md:text-[28px]">
          Gestión de servicios
        </h1>
        <p className="mt-1 max-w-[70ch] text-[#6B5A64]">
          Consulta y administra los servicios ofrecidos.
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
            placeholder="Buscar por código, nombre o categoría"
            aria-label="Buscar servicios"
            className={`min-w-[200px] flex-1 ${control}`}
          />

          <select
            value={categoriaFiltro}
            onChange={(event) => {
              setCategoriaFiltro(event.target.value)
              setPagina(1)
            }}
            aria-label="Filtrar por categoría"
            className={control}
          >
            <option>Todas</option>
            {categorias.map((categoria) => (
              <option key={categoria.id}>{categoria.nombre}</option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className={`rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}
          >
            + Crear servicio
          </button>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-[13px] font-semibold text-[#6B5A64]">
                <th className={celda}>Código</th>
                <th className={celda}>Nombre</th>
                <th className={celda}>Categoría</th>
                <th className={celda}>Duración</th>
                <th className={`${celda} text-right`}>Precio base</th>
                <th className={celda}>Descuento</th>
                <th className={celda}>Estado</th>
                <th className={celda}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {serviciosPagina.map((servicio) => (
                <tr key={servicio.codigo} className="hover:bg-[#FDF6F8]">
                  <td className={`${celda} whitespace-nowrap`}>
                    <code className="rounded-md bg-[#F4D4E0] px-1.5 py-0.5 font-mono text-[13px]">
                      {servicio.codigo}
                    </code>
                  </td>
                  <td className={`${celda} min-w-[160px] font-semibold`}>
                    {servicio.nombre}
                  </td>
                  <td className={`${celda} whitespace-nowrap`}>
                    {servicio.categoria}
                  </td>
                  <td className={`${celda} whitespace-nowrap`}>
                    {servicio.duracion} min
                  </td>
                  <td className={`${celda} whitespace-nowrap text-right font-semibold tabular-nums`}>
                    {formatoPrecio(servicio.precioBase)}
                  </td>
                  <td className={`${celda} whitespace-nowrap`}>
                    {servicio.descuento} %
                  </td>
                  <td className={`${celda} whitespace-nowrap`}>
                    <Estado activo={servicio.activo} />
                  </td>
                  <td className={`${celda} whitespace-nowrap`}>
                    <AccionesIconos
                      active={servicio.activo}
                      label={`el servicio ${servicio.nombre}`}
                      onView={() => abrirModalAccion('detail', servicio)}
                      onEdit={() => abrirModalAccion('edit', servicio)}
                      onDeactivate={() => desactivarServicio(servicio)}
                    />
                  </td>
                </tr>
              ))}
              {serviciosFiltrados.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-4 py-8 text-center text-[#6B5A64]">
                    No se encontraron servicios.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="space-y-3 p-3 md:hidden">
          {serviciosPagina.map((servicio) => (
            <article
              key={servicio.codigo}
              className="rounded-xl border border-[#F4D4E0] p-3.5"
            >
              <header className="mb-2 flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-bold">{servicio.nombre}</h2>
                  <code className="font-mono text-[13px] text-[#6B5A64]">
                    {servicio.codigo}
                  </code>
                </div>
                <Estado activo={servicio.activo} />
              </header>

              <p className="mb-1 text-sm text-[#6B5A64]">
                {servicio.categoria}
              </p>

              <dl className="mb-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-[#6B5A64]">Duración</dt>
                <dd className="text-right">{servicio.duracion} min</dd>
                <dt className="text-[#6B5A64]">Precio base</dt>
                <dd className="text-right font-semibold tabular-nums">
                  {formatoPrecio(servicio.precioBase)}
                </dd>
                <dt className="text-[#6B5A64]">Descuento</dt>
                <dd className="text-right">{servicio.descuento} %</dd>
              </dl>

              <p className="mb-3 text-sm text-[#6B5A64]">
                {servicio.descripcion || 'Sin descripción'}
              </p>

              <AccionesIconos
                mobile
                active={servicio.activo}
                label={`el servicio ${servicio.nombre}`}
                onView={() => abrirModalAccion('detail', servicio)}
                onEdit={() => abrirModalAccion('edit', servicio)}
                onDeactivate={() => desactivarServicio(servicio)}
              />
            </article>
          ))}
          {serviciosFiltrados.length === 0 && (
            <p className="py-6 text-center text-[#6B5A64]">
              No se encontraron servicios.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm text-[#6B5A64]">
          <span>
            Mostrando {serviciosFiltrados.length === 0 ? 0 : inicio + 1} a {fin} de{' '}
            {serviciosFiltrados.length} servicios
          </span>
          <nav aria-label="Paginación de servicios" className="flex gap-1">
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
          title="Crear servicio"
          onClose={() => setIsCreateModalOpen(false)}
        >
          <GestionServiciosForm
            categoriasDisponibles={categorias}
            onCancel={() => setIsCreateModalOpen(false)}
            onSaved={agregarServicio}
          />
        </Modal>
      )}

      {modalActivo === 'detail' && servicioSeleccionado && (
        <GestionServiciosDetailModal
          servicio={servicioSeleccionado}
          onClose={cerrarModalAccion}
        />
      )}

      {modalActivo === 'edit' && servicioSeleccionado && (
        <GestionServiciosEditModal
          servicio={servicioSeleccionado}
          categoriasDisponibles={categorias}
          onClose={cerrarModalAccion}
          onSaved={actualizarServicio}
        />
      )}
    </section>
  )
}

export default GestionServicios