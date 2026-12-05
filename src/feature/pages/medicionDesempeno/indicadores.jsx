import { useState } from 'react'

const DATOS_POR_PERIODO = {
  hoy: {
    etiqueta: 'Hoy',
    ventas: { total: 485000, citasFacturadas: 6, ticketPromedio: 80833, variacion: '+8%' },
    productos: { stockBajo: 2, unidadesConsumidas: 14, masUsado: 'Aceite de almendras 500 ml' },
    clientes: { atendidos: 6, nuevos: 2, recurrentes: 4 },
    servicios: { realizados: 6, topServicio: 'Limpieza facial profunda', ocupacion: '75%' },
    empleados: { activos: 2, topEmpleado: 'Valentina Arango Gil', serviciosTop: 4 },
    desgloseServicios: [
      { nombre: 'Limpieza facial profunda', cantidad: 3, ingresos: 270000 },
      { nombre: 'Masaje relajante', cantidad: 2, ingresos: 150000 },
      { nombre: 'Hidratación corporal', cantidad: 1, ingresos: 65000 },
    ],
    rendimientoEmpleados: [
      { nombre: 'Valentina Arango Gil', rol: 'Esteticista', servicios: 4, ingresos: 335000, meta: 80 },
      { nombre: 'Natalia Pérez Zapata', rol: 'Esteticista', servicios: 2, ingresos: 150000, meta: 50 },
    ],
  },
  semana: {
    etiqueta: 'Esta semana',
    ventas: { total: 2840000, citasFacturadas: 34, ticketPromedio: 83529, variacion: '+12%' },
    productos: { stockBajo: 2, unidadesConsumidas: 78, masUsado: 'Crema hidratante facial 250 ml' },
    clientes: { atendidos: 29, nuevos: 8, recurrentes: 21 },
    servicios: { realizados: 34, topServicio: 'Limpieza facial profunda', ocupacion: '82%' },
    empleados: { activos: 2, topEmpleado: 'Valentina Arango Gil', serviciosTop: 20 },
    desgloseServicios: [
      { nombre: 'Limpieza facial profunda', cantidad: 14, ingresos: 1260000 },
      { nombre: 'Masaje relajante', cantidad: 10, ingresos: 750000 },
      { nombre: 'Masaje descontracturante', cantidad: 6, ingresos: 570000 },
      { nombre: 'Hidratación corporal', cantidad: 4, ingresos: 260000 },
    ],
    rendimientoEmpleados: [
      { nombre: 'Valentina Arango Gil', rol: 'Esteticista', servicios: 20, ingresos: 1710000, meta: 88 },
      { nombre: 'Natalia Pérez Zapata', rol: 'Esteticista', servicios: 14, ingresos: 1130000, meta: 72 },
    ],
  },
  mes: {
    etiqueta: 'Este mes',
    ventas: { total: 11450000, citasFacturadas: 138, ticketPromedio: 82971, variacion: '+15%' },
    productos: { stockBajo: 2, unidadesConsumidas: 312, masUsado: 'Aceite de almendras 500 ml' },
    clientes: { atendidos: 96, nuevos: 24, recurrentes: 72 },
    servicios: { realizados: 138, topServicio: 'Limpieza facial profunda', ocupacion: '86%' },
    empleados: { activos: 2, topEmpleado: 'Valentina Arango Gil', serviciosTop: 79 },
    desgloseServicios: [
      { nombre: 'Limpieza facial profunda', cantidad: 54, ingresos: 4860000 },
      { nombre: 'Masaje relajante', cantidad: 42, ingresos: 3150000 },
      { nombre: 'Masaje descontracturante', cantidad: 24, ingresos: 2280000 },
      { nombre: 'Hidratación corporal', cantidad: 18, ingresos: 1160000 },
    ],
    rendimientoEmpleados: [
      { nombre: 'Valentina Arango Gil', rol: 'Esteticista', servicios: 79, ingresos: 6620000, meta: 92 },
      { nombre: 'Natalia Pérez Zapata', rol: 'Esteticista', servicios: 59, ingresos: 4830000, meta: 78 },
    ],
  },
  trimestre: {
    etiqueta: 'Último trimestre',
    ventas: { total: 33920000, citasFacturadas: 410, ticketPromedio: 82731, variacion: '+19%' },
    productos: { stockBajo: 2, unidadesConsumidas: 920, masUsado: 'Crema hidratante facial 250 ml' },
    clientes: { atendidos: 245, nuevos: 68, recurrentes: 177 },
    servicios: { realizados: 410, topServicio: 'Limpieza facial profunda', ocupacion: '84%' },
    empleados: { activos: 2, topEmpleado: 'Valentina Arango Gil', serviciosTop: 232 },
    desgloseServicios: [
      { nombre: 'Limpieza facial profunda', cantidad: 162, ingresos: 14580000 },
      { nombre: 'Masaje relajante', cantidad: 124, ingresos: 9300000 },
      { nombre: 'Masaje descontracturante', cantidad: 72, ingresos: 6840000 },
      { nombre: 'Hidratación corporal', cantidad: 52, ingresos: 3200000 },
    ],
    rendimientoEmpleados: [
      { nombre: 'Valentina Arango Gil', rol: 'Esteticista', servicios: 232, ingresos: 19450000, meta: 94 },
      { nombre: 'Natalia Pérez Zapata', rol: 'Esteticista', servicios: 178, ingresos: 14470000, meta: 81 },
    ],
  },
}

const ALERTAS_INVENTARIO = [
  { sku: 'ACE-001', nombre: 'Aceite de almendras 500 ml', stock: 6, minimo: 10 },
  { sku: 'DES-002', nombre: 'Toallas desechables x50', stock: 5, minimo: 15 },
]

const Svg = ({ children, className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {children}
  </svg>
)
const IconDownload = () => <Svg><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></Svg>
const IconCalendar = () => <Svg><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></Svg>
const IconCash = () => <Svg><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></Svg>
const IconBox = () => <Svg><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" /><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" /></Svg>
const IconUsers = () => <Svg><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></Svg>
const IconSparkles = () => <Svg><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" /></Svg>
const IconBadge = () => <Svg><circle cx="12" cy="8" r="4" /><path d="M6 20v-1a6 6 0 0112 0v1" /></Svg>

const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'
const control = `rounded-[10px] border-[1.5px] border-[#D9BCC8] bg-white px-3 py-2.5 text-[15px] text-[#3D2C33] ${focus}`

const formatearMoneda = (valor) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor)

export const Indicadores = () => {
  const [periodo, setPeriodo] = useState('mes')
  const [fechaInicio, setFechaInicio] = useState('2026-11-01')
  const [fechaFin, setFechaFin] = useState('2026-12-04')

  const data = DATOS_POR_PERIODO[periodo]
  const maxIngresoServicio = Math.max(...data.desgloseServicios.map((s) => s.ingresos), 1)

  // CU06.7 Exportar reporte de indicadores
  const handleExportarReporte = () => {
    const filas = [
      ['Módulo', 'Indicador', 'Valor', 'Detalle / Período'],
      ['Ventas (CU06.1)', 'Total facturado', data.ventas.total, `${data.etiqueta} (${fechaInicio} a ${fechaFin})`],
      ['Ventas (CU06.1)', 'Ticket promedio', data.ventas.ticketPromedio, `${data.ventas.citasFacturadas} citas facturadas`],
      ['Productos (CU06.2)', 'Productos con stock bajo', data.productos.stockBajo, `Más usado: ${data.productos.masUsado}`],
      ['Productos (CU06.2)', 'Unidades consumidas', data.productos.unidadesConsumidas, data.etiqueta],
      ['Clientes (CU06.3)', 'Clientes atendidos', data.clientes.atendidos, `${data.clientes.nuevos} nuevos / ${data.clientes.recurrentes} recurrentes`],
      ['Servicios (CU06.4)', 'Servicios realizados', data.servicios.realizados, `Top: ${data.servicios.topServicio} (Ocupación ${data.servicios.ocupacion})`],
      ['Empleados (CU06.5)', 'Esteticista destacada', `"${data.empleados.topEmpleado}"`, `${data.empleados.serviciosTop} servicios realizados`],
    ]

    const csv = '\uFEFF' + filas.map((f) => f.join(';')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `reporte_indicadores_${periodo}_${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <section className="space-y-6 p-4 text-[15px] text-[#3D2C33] md:p-6">
      {/* Encabezado y controles (CU06, CU06.6, CU06.7) */}
      <header className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h1 className="text-2xl font-bold leading-tight md:text-[28px]">
            Indicadores de gestión y desempeño
          </h1>
          <p className="mt-1 max-w-[70ch] text-[#6B5A64]">
            Monitorea el rendimiento comercial, operativo y de inventario del SPA por período de tiempo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[#6B5A64]" aria-hidden="true"><IconCalendar /></span>
            <select
              value={periodo}
              onChange={(e) => setPeriodo(e.target.value)}
              aria-label="Filtrar indicadores por período"
              className={control}
            >
              <option value="hoy">Hoy</option>
              <option value="semana">Esta semana</option>
              <option value="mes">Este mes</option>
              <option value="trimestre">Último trimestre</option>
            </select>
          </div>

          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            aria-label="Fecha inicial"
            className={control}
          />
          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            aria-label="Fecha final"
            className={control}
          />

          <button
            type="button"
            onClick={handleExportarReporte}
            className={`inline-flex items-center gap-2 rounded-[10px] bg-[#B83A6E] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}
          >
            <IconDownload /> Descargar reporte
          </button>
        </div>
      </header>

      {/* Grid de 5 KPIs principales (CU06.1 a CU06.5) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {/* CU06.1 Ventas */}
        <article className="rounded-xl border border-[#F4D4E0] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#6B5A64]">
              Ventas ({data.etiqueta})
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#FDF6F8] text-[#B83A6E]">
              <IconCash />
            </span>
          </div>
          <p className="mt-3 text-xl font-bold text-[#3D2C33]">
            {formatearMoneda(data.ventas.total)}
          </p>
          <p className="mt-1 text-xs text-[#6B5A64]">
            <span className="font-semibold text-[#1E7E34]">{data.ventas.variacion}</span> · Ticket prom.{' '}
            {formatearMoneda(data.ventas.ticketPromedio)}
          </p>
        </article>

        {/* CU06.2 Productos */}
        <article className="rounded-xl border border-[#F4D4E0] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#6B5A64]">
              Productos
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#FDF6F8] text-[#B83A6E]">
              <IconBox />
            </span>
          </div>
          <p className="mt-3 text-xl font-bold text-[#3D2C33]">
            {data.productos.unidadesConsumidas} und.
          </p>
          <p className="mt-1 text-xs text-[#6B5A64]">
            <span className="font-semibold text-[#B3261E]">{data.productos.stockBajo} en alerta</span> ·{' '}
            {data.productos.masUsado}
          </p>
        </article>

        {/* CU06.3 Clientes */}
        <article className="rounded-xl border border-[#F4D4E0] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#6B5A64]">
              Clientes
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#FDF6F8] text-[#B83A6E]">
              <IconUsers />
            </span>
          </div>
          <p className="mt-3 text-xl font-bold text-[#3D2C33]">
            {data.clientes.atendidos} atendidos
          </p>
          <p className="mt-1 text-xs text-[#6B5A64]">
            <span className="font-semibold text-[#B83A6E]">{data.clientes.nuevos} nuevos</span> ·{' '}
            {data.clientes.recurrentes} recurrentes
          </p>
        </article>

        {/* CU06.4 Servicios */}
        <article className="rounded-xl border border-[#F4D4E0] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#6B5A64]">
              Servicios
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#FDF6F8] text-[#B83A6E]">
              <IconSparkles />
            </span>
          </div>
          <p className="mt-3 text-xl font-bold text-[#3D2C33]">
            {data.servicios.realizados} realizados
          </p>
          <p className="mt-1 text-xs text-[#6B5A64]">
            Ocupación cabina: <strong className="text-[#3D2C33]">{data.servicios.ocupacion}</strong>
          </p>
        </article>

        {/* CU06.5 Empleados */}
        <article className="rounded-xl border border-[#F4D4E0] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#6B5A64]">
              Empleados
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#FDF6F8] text-[#B83A6E]">
              <IconBadge />
            </span>
          </div>
          <p className="mt-3 truncate text-lg font-bold text-[#3D2C33]" title={data.empleados.topEmpleado}>
            {data.empleados.topEmpleado}
          </p>
          <p className="mt-1 text-xs text-[#6B5A64]">
            Líder con <strong className="text-[#3D2C33]">{data.empleados.serviciosTop} servicios</strong>
          </p>
        </article>
      </div>

      {/* Desglose detallado */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Ingresos por servicio */}
        <div className="rounded-xl border border-[#F4D4E0] bg-white p-5 lg:col-span-2">
          <header className="mb-4 flex items-center justify-between border-b border-[#F4D4E0] pb-3">
            <div>
              <h2 className="text-base font-bold text-[#3D2C33]">
                Desempeño por servicio ({data.etiqueta})
              </h2>
              <p className="text-xs text-[#6B5A64]">
                Comparativa de citas ejecutadas e ingresos generados
              </p>
            </div>
            <span className="rounded-md bg-[#FDF6F8] px-2.5 py-1 text-xs font-semibold text-[#B83A6E]">
              {data.servicios.realizados} citas
            </span>
          </header>

          <div className="space-y-4">
            {data.desgloseServicios.map((srv) => {
              const porcentaje = Math.round((srv.ingresos / maxIngresoServicio) * 100)
              return (
                <div key={srv.nombre} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-[#3D2C33]">{srv.nombre}</span>
                    <span className="text-[#6B5A64]">
                      {srv.cantidad} citas ·{' '}
                      <strong className="text-[#3D2C33]">{formatearMoneda(srv.ingresos)}</strong>
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#FDF6F8]">
                    <div
                      className="h-full rounded-full bg-[#B83A6E] transition-all duration-300"
                      style={{ width: `${porcentaje}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Columna derecha: Rendimiento empleados + Alertas inventario */}
        <div className="space-y-6">
          <div className="rounded-xl border border-[#F4D4E0] bg-white p-5">
            <h2 className="border-b border-[#F4D4E0] pb-3 text-base font-bold text-[#3D2C33]">
              Productividad por empleado
            </h2>
            <div className="mt-4 space-y-4">
              {data.rendimientoEmpleados.map((emp) => (
                <div key={emp.nombre} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-semibold text-[#3D2C33]">{emp.nombre}</p>
                      <p className="text-xs text-[#6B5A64]">
                        {emp.servicios} servicios · {formatearMoneda(emp.ingresos)}
                      </p>
                    </div>
                    <span className="rounded-md bg-[#E6F4EA] px-2 py-0.5 text-xs font-semibold text-[#1E7E34]">
                      {emp.meta}% meta
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3ECEF]">
                    <div
                      className="h-full rounded-full bg-[#6B4FA8]"
                      style={{ width: `${emp.meta}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#F4D4E0] bg-white p-5">
            <h2 className="border-b border-[#F4D4E0] pb-3 text-base font-bold text-[#3D2C33]">
              Productos críticos en inventario
            </h2>
            <ul className="mt-3 divide-y divide-[#F4D4E0] text-sm">
              {ALERTAS_INVENTARIO.map((item) => (
                <li key={item.sku} className="flex items-center justify-between py-2.5">
                  <div>
                    <p className="font-semibold text-[#3D2C33]">{item.nombre}</p>
                    <span className="font-mono text-xs text-[#6B5A64]">{item.sku}</span>
                  </div>
                  <span className="rounded-md bg-[#FDE8EC] px-2.5 py-1 text-xs font-semibold text-[#B3261E]">
                    {item.stock} / {item.minimo} mín.
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Indicadores