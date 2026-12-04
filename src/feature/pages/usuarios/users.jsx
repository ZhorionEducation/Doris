import { useState } from 'react'
import Modal from '../../../routers/utils/modal'
import UserForm from './usersForm'
import { UsersDetailModal } from './usersDetailModal'
import UserEdit from './usersEditModal'

const estaActivo = (estado) => {
  if (typeof estado === 'boolean') return estado
  if (typeof estado === 'number') return estado === 1

  const valor = String(estado ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

  return ['activo', '1', 'true', 'si', 'enabled', 'active'].includes(valor)
}

const usuariosIniciales = [
  {
    documento: '1020456789',
    tipo: 'CC',
    nombres: 'Andrés',
    apellidos: 'Ríos Londoño',
    email: 'andres.rios@doris.com',
    telefono: '3115678901',
    direccion: 'Cl 33 #65-10',
    rol: 'Vendedor',
    alergia: 'Ninguna',
    activo: true,
    ingreso: '2022-05-10'
  },
  {
    documento: '71654321',
    tipo: 'CC',
    nombres: 'Camilo',
    apellidos: 'Herrera Díaz',
    email: 'camilo.herrera@doris.com',
    telefono: '3104567890',
    direccion: 'Cra 45 #12-30',
    rol: 'Administrador',
    alergia: 'Ninguna',
    activo: true,
    ingreso: '2021-08-16'
  },
  {
    documento: '43215678',
    tipo: 'CC',
    nombres: 'Laura',
    apellidos: 'Gómez Restrepo',
    email: 'laura.gomez@doris.com',
    telefono: '3156789012',
    direccion: 'Cl 10 #20-15',
    rol: 'Auxiliar de compras',
    alergia: 'Ninguna',
    activo: false,
    ingreso: '2023-02-01'
  }
]

const nombresRoles = {
  ADM: 'Administrador',
  GER: 'Gerente',
  VEN: 'Vendedor',
  AUX: 'Auxiliar de compras',
  EST: 'Esteticista',
  CLI: 'Cliente'
}

const usuarioDesdeFormulario = (datos) => ({
  documento: datos.numero_documento,
  tipo: datos.tipo_documento,
  nombres: datos.nombres,
  apellidos: datos.apellidos,
  email: datos.email,
  telefono: datos.telefono,
  direccion: datos.direccion,
  rol: nombresRoles[datos.rol_codigo] || datos.rol_codigo,
  alergia: datos.alergias || 'Ninguna',
  activo: estaActivo(datos.estado),
  ingreso: datos.fecha_ingreso
})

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
const IconOk = () => <Svg className="h-3.5 w-3.5"><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></Svg>
const IconOff = () => <Svg className="h-3.5 w-3.5"><circle cx="12" cy="12" r="9" /><path d="M9 9l6 6M15 9l-6 6" /></Svg>
const IconReport = () => <Svg><path d="M4 4h16v16H4z" /><path d="M8 2v4M16 2v4M4 8h16" /></Svg>

// Clases que se repiten
const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'
const control = `rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-[15px] text-[#3D2C33] ${focus}`
const iconBtn = `grid place-items-center rounded-[10px] border border-[#F4D4E0] bg-white text-[#B83A6E] hover:bg-[#F4D4E0] ${focus}`

const Estado = ({ activo }) =>
  estaActivo(activo) ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F3EA] px-2.5 py-0.5 text-[13px] font-semibold text-[#1F5A43]">
      <IconOk /> Activo
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4D4E0] px-2.5 py-0.5 text-[13px] font-semibold text-[#6B5A64]">
      <IconOff /> Inactivo
    </span>
  )

// Botones de acciones (ver, editar, eliminar). size cambia entre escritorio y celular
const Acciones = ({ size = 'h-9 w-9', onView, onEdit }) => (
  <div className="flex gap-2">
    <button type="button" onClick={onView} title="Ver detalle" aria-label="Ver detalle" className={`${iconBtn} ${size}`}><IconEye /></button>
    <button type="button" onClick={onEdit} title="Editar" aria-label="Editar" className={`${iconBtn} ${size}`}><IconEdit /></button>
  </div>
)

const Users = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [activeModal, setActiveModal] = useState(null)
  const [usuarios, setUsuarios] = useState(usuariosIniciales)
  const [selectedUsuario, setSelectedUsuario] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState('')
  const [rolFiltro, setRolFiltro] = useState('Rol: Todos')
  const [estadoFiltro, setEstadoFiltro] = useState('Estado: Todos')
  const usuariosFiltrados = usuarios.filter((usuario) => {
    const coincideBusqueda = `${usuario.documento} ${usuario.nombres} ${usuario.apellidos}`
      .toLowerCase()
      .includes(search.toLowerCase())
    const coincideRol = rolFiltro === 'Rol: Todos' || usuario.rol === rolFiltro
    const coincideEstado =
      estadoFiltro === 'Estado: Todos' ||
      estaActivo(usuario.activo) === (estadoFiltro === 'Activo')
    return coincideBusqueda && coincideRol && coincideEstado
  })
  const totalPages = Math.max(1, Math.ceil(usuariosFiltrados.length / 10))
  const usuariosPagina = usuariosFiltrados.slice((currentPage - 1) * 10, currentPage * 10)
  const pagination = {
    page: currentPage,
    totalPages,
    total: usuariosFiltrados.length
  }
  const agregarUsuario = (datos) => {
    const nuevoUsuario = usuarioDesdeFormulario(datos)
    setUsuarios((actuales) => [...actuales, nuevoUsuario])
    setCurrentPage(1)
    setIsCreateModalOpen(false)
  }
  const actualizarUsuario = (usuarioActualizado) => {
    setUsuarios((actuales) =>
      actuales.map((usuario) =>
        usuario.documento === usuarioActualizado.documento
          ? usuarioActualizado
          : usuario
      )
    )
    setActiveModal(null)
  }

  return (
    <section className="mx-auto max-w-[1800px] space-y-6 px-6 py-8 text-[15px] text-[#3D2C33] md:px-10 md:py-10">
      {/* Encabezado */}
      <header>
        <h1 className="text-2xl font-bold leading-tight md:text-[28px]">Gestión de usuarios</h1>
        <p className="mt-1 max-w-[70ch] text-[#6B5A64]">
          Administra las cuentas del personal y de los clientes.
        </p>
      </header>

      <div className="rounded-xl border border-[#F4D4E0] bg-white">
        {/* Barra de herramientas */}
        <div className="flex flex-wrap gap-3 border-b border-[#F4D4E0] p-4">
          <div className="relative min-w-[200px] flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6B5A64]"><IconSearch /></span>
            <input type="search" value={search} onChange={(event) => { setSearch(event.target.value); setCurrentPage(1) }} placeholder="Buscar por nombre o documento" aria-label="Buscar por nombre o documento" className={`w-full pl-10 ${control}`} />
          </div>
          <select value={rolFiltro} onChange={(event) => { setRolFiltro(event.target.value); setCurrentPage(1) }} aria-label="Filtrar por rol" className={control}>
            <option>Rol: Todos</option>
            <option>Administrador</option>
            <option>Vendedor</option>
            <option>Auxiliar de compras</option>
            <option>Esteticista</option>
            <option>Cliente</option>
          </select>
          <select value={estadoFiltro} onChange={(event) => { setEstadoFiltro(event.target.value); setCurrentPage(1) }} aria-label="Filtrar por estado" className={control}>
            <option>Estado: Todos</option>
            <option>Activo</option>
            <option>Inactivo</option>
          </select>
          <button type="button" className={`inline-flex items-center gap-2 rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}>
            <IconReport /> Generar reporte
          </button>
          <button type="button" onClick={() => setIsCreateModalOpen(true)} className={`inline-flex items-center gap-2 rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}>
            <IconPlus /> Crear usuario
          </button>
        </div>

        {/* Tabla (pantallas medianas y grandes) */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-[13px] font-semibold text-[#6B5A64]">
                <th className="border-b border-[#F4D4E0] px-4 py-3">Documento</th>
                <th className="border-b border-[#F4D4E0] px-4 py-3">Nombre</th>
                <th className="border-b border-[#F4D4E0] px-4 py-3">Correo</th>
                
                <th className="border-b border-[#F4D4E0] px-4 py-3">Rol</th>
                
                <th className="border-b border-[#F4D4E0] px-4 py-3">Estado</th>
                <th className="border-b border-[#F4D4E0] px-4 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuariosPagina.map((u) => (
                <tr key={u.documento} className="hover:bg-[#FDF6F8]">
                  <td className="whitespace-nowrap border-b border-[#F4D4E0] px-4 py-3">
                    <code className="rounded-md bg-[#F4D4E0] px-1.5 py-0.5 font-mono text-[13px]">{u.documento}</code>
                  </td>
                  <td className="whitespace-nowrap border-b border-[#F4D4E0] px-4 py-3 font-semibold">{u.nombres} {u.apellidos}</td>
                  <td className="whitespace-nowrap border-b border-[#F4D4E0] px-4 py-3">{u.email}</td>
                  
                  <td className="whitespace-nowrap border-b border-[#F4D4E0] px-4 py-3">{u.rol}</td>
                 
                  <td className="whitespace-nowrap border-b border-[#F4D4E0] px-4 py-3">
                    <Estado activo={u.activo} />
                  </td>
                  <td className="whitespace-nowrap border-b border-[#F4D4E0] px-4 py-3"><Acciones onView={() => { setSelectedUsuario(u); setActiveModal('detail') }} onEdit={() => { setSelectedUsuario(u); setActiveModal('edit') }} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tarjetas (celular) */}
        <div className="space-y-3 p-3 md:hidden">
          {usuariosPagina.map((u) => (
            <article key={u.documento} className="rounded-xl border border-[#F4D4E0] bg-white p-3.5">
              <header className="mb-2 flex items-center justify-between gap-2 font-bold">
                <span>{u.nombres} {u.apellidos}</span>
              </header>
              <dl className="mb-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-[#6B5A64]">Documento</dt><dd className="text-right">{u.documento}</dd>
                <dt className="text-[#6B5A64]">Correo</dt><dd className="break-all text-right">{u.email}</dd>
                <dt className="text-[#6B5A64]">Teléfono</dt><dd className="text-right">{u.telefono}</dd>
                <dt className="text-[#6B5A64]">Rol</dt><dd className="text-right">{u.rol}</dd>
                <dt className="text-[#6B5A64]">Alergia</dt><dd className="text-right">{u.alergia}</dd>
                <dt className="text-[#6B5A64]">Estado</dt>
                <dd className="text-right"><Estado activo={u.activo} /></dd>
              </dl>
              <div className="flex justify-end"><Acciones size="h-11 w-11" onView={() => { setSelectedUsuario(u); setActiveModal('detail') }} onEdit={() => { setSelectedUsuario(u); setActiveModal('edit') }} /></div>
            </article>
          ))}
        </div>

        {/* Paginación */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm text-[#6B5A64]">
          <span>
            {pagination
              ? `Mostrando página ${pagination.page} de ${pagination.totalPages} (${pagination.total} usuarios)`
              : 'No hay información de paginación'}
          </span>
          <div className="flex gap-1">
            <button type="button" disabled={!pagination || currentPage === 1} onClick={() => setCurrentPage((page) => page - 1)} aria-label="Página anterior" className={`h-9 min-w-9 rounded-[10px] border border-[#F4D4E0] bg-white font-semibold disabled:opacity-45 ${focus}`}>‹</button>
            {pagination && Array.from(
              { length: pagination.totalPages },
              (_, index) => index + 1
            ).map((page) => (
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
        <Modal title="Crear usuario" onClose={() => setIsCreateModalOpen(false)}>
          <UserForm
            onCancel={() => setIsCreateModalOpen(false)}
            onSaved={agregarUsuario}
          />
        </Modal>
      )}
      {activeModal === 'detail' && <UsersDetailModal usuario={selectedUsuario} onClose={() => setActiveModal(null)} />}
      {activeModal === 'edit' && (
        <Modal title="Editar usuario" onClose={() => setActiveModal(null)}>
          <UserEdit usuario={selectedUsuario} onCancel={() => setActiveModal(null)} onSaved={actualizarUsuario} />
        </Modal>
      )}
    </section>
  )
}

export default Users