
import React, { useState } from "react";

// Datos de prueba. Después se reemplazarán por la API.
const productos = [
  { id: 1, nombre: "Sérum facial", precio: 65000 },
  { id: 2, nombre: "Crema hidratante", precio: 45000 },
  { id: 3, nombre: "Protector solar", precio: 55000 },
];

const servicios = [
  { id: 1, nombre: "Limpieza facial", precio: 90000 },
  { id: 2, nombre: "Tratamiento hidratante", precio: 120000 },
];

const usuarios = [
  { id: 1, nombre: "María González", documento: "1001234567" },
  { id: 2, nombre: "Carlos Ramírez", documento: "1007654321" },
];

const vendedores = [
  { id: 1, nombre: "Administrador" },
  { id: 2, nombre: "Recepción" },
];

const fechaActual = () => new Date().toLocaleDateString("en-CA");

const nuevoFormulario = () => ({
  usuario_id: "",
  vendedor_id: "",
  tipo_documento: "CC",
  numero_documento: "",
  fecha_documento: fechaActual(),
  observaciones: "",
  estado: "Pendiente",
  items: [],
});

const formatoCOP = (valor) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(valor);

const calcularTotales = (items) => {
  const subtotal = items.reduce(
    (total, item) => total + item.cantidad * item.valor_unitario,
    0
  );

  // IVA de ejemplo, configurable según el tratamiento tributario.
  const iva = Math.round(subtotal * 0.19);

  return {
    subtotal,
    iva,
    total: subtotal + iva,
  };
};

// Cinco cotizaciones de prueba; conservan la misma estructura del formulario.
const cotizacionesIniciales = [
  { id: 1, usuario_id: "1", vendedor_id: "1", tipo_documento: "CC", numero_documento: "1001234567", fecha_documento: "2026-11-10", observaciones: "Cotización de cuidado facial.", estado: "Pendiente", nombre_usuario: "María González", items: [{ uid: "demo-1", producto_id: 1, servicio_id: null, tipo: "producto", nombre: "Sérum facial", cantidad: 2, valor_unitario: 65000 }] },
  { id: 2, usuario_id: "2", vendedor_id: "2", tipo_documento: "CC", numero_documento: "1007654321", fecha_documento: "2026-11-11", observaciones: "Servicio de limpieza facial.", estado: "Aprobada", nombre_usuario: "Carlos Ramírez", items: [{ uid: "demo-2", producto_id: null, servicio_id: 1, tipo: "servicio", nombre: "Limpieza facial", cantidad: 1, valor_unitario: 90000 }] },
  { id: 3, usuario_id: "1", vendedor_id: "2", tipo_documento: "CC", numero_documento: "1001234567", fecha_documento: "2026-11-12", observaciones: "Productos para rutina diaria.", estado: "Pendiente", nombre_usuario: "María González", items: [{ uid: "demo-3a", producto_id: 2, servicio_id: null, tipo: "producto", nombre: "Crema hidratante", cantidad: 1, valor_unitario: 45000 }, { uid: "demo-3b", producto_id: 3, servicio_id: null, tipo: "producto", nombre: "Protector solar", cantidad: 1, valor_unitario: 55000 }] },
  { id: 4, usuario_id: "2", vendedor_id: "1", tipo_documento: "CC", numero_documento: "1007654321", fecha_documento: "2026-11-13", observaciones: "Tratamiento de hidratación.", estado: "Rechazada", nombre_usuario: "Carlos Ramírez", items: [{ uid: "demo-4", producto_id: null, servicio_id: 2, tipo: "servicio", nombre: "Tratamiento hidratante", cantidad: 1, valor_unitario: 120000 }] },
  { id: 5, usuario_id: "1", vendedor_id: "1", tipo_documento: "CC", numero_documento: "1001234567", fecha_documento: "2026-11-14", observaciones: "Paquete de productos y servicio.", estado: "Aprobada", nombre_usuario: "María González", items: [{ uid: "demo-5a", producto_id: 3, servicio_id: null, tipo: "producto", nombre: "Protector solar", cantidad: 2, valor_unitario: 55000 }, { uid: "demo-5b", producto_id: null, servicio_id: 1, tipo: "servicio", nombre: "Limpieza facial", cantidad: 1, valor_unitario: 90000 }] },
].map((cotizacion) => ({ ...cotizacion, ...calcularTotales(cotizacion.items) }));

const Svg = ({ children, className = "h-5 w-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const IconPlus = () => (
  <Svg>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);

const IconEye = () => (
  <Svg>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
    <circle cx="12" cy="12" r="3" />
  </Svg>
);

const IconEdit = () => (
  <Svg>
    <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />
  </Svg>
);

const IconTrash = () => (
  <Svg>
    <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
  </Svg>
);

const IconSearch = () => (
  <Svg>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-4-4" />
  </Svg>
);

const IconCheck = () => (
  <Svg className="h-3.5 w-3.5">
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12l3 3 5-6" />
  </Svg>
);

const IconInactive = () => (
  <Svg className="h-3.5 w-3.5">
    <circle cx="12" cy="12" r="9" />
    <path d="M9 9l6 6M15 9l-6 6" />
  </Svg>
);

// ==========================================
// ESTILOS GENERALES
// ==========================================

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83A6E]";

const control = `
  h-12 rounded-xl border border-[#E8DDE2]
  bg-white px-4 text-[15px] text-[#514249]
  outline-none transition
  focus:border-[#D5B1C0] focus:ring-2 focus:ring-[#F3DCE6]
`;

const campo =
  "mt-2 w-full rounded-xl border border-[#E8DDE2] bg-white p-3 text-[#3D2C33] outline-none transition focus:border-[#D5B1C0] focus:ring-2 focus:ring-[#F3DCE6]";

const iconBtn = `
  grid h-10 w-10 shrink-0 place-items-center
  rounded-xl border border-[#E9DDE3]
  bg-white text-[#B83A6E]
  transition hover:bg-[#FBF3F7]
  ${focus}
`;

const celda = "border-t border-[#F0E6EA] px-4 py-4 align-middle text-[15px] text-[#514249]";

const etiqueta = "block text-sm font-semibold text-[#694353]";

const IconClock = () => (
  <Svg className="h-3.5 w-3.5">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Svg>
);

const EstadoCotizacion = ({ estado }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
      estado === "Aprobada"
        ? "bg-[#E8F3EC] text-[#2A6A4B]"
        : estado === "Pendiente"
        ? "bg-yellow-100 text-yellow-800"
        : "bg-[#F5DEE6] text-[#8F5068]"
    }`}
  >
    {estado === "Aprobada" ? <IconCheck /> : estado === "Pendiente" ? <IconClock /> : <IconInactive />}
    {estado}
  </span>
);

export const Cotizaciones = () => {
  const [cotizaciones, setCotizaciones] = useState(cotizacionesIniciales);
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("Todos");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [formulario, setFormulario] = useState(nuevoFormulario());
  const [cotizacionSeleccionada, setCotizacionSeleccionada] = useState(null);

  const [tipoItem, setTipoItem] = useState("producto");
  const [itemSeleccionado, setItemSeleccionado] = useState("");
  const [cantidad, setCantidad] = useState(1);

  const catalogo = tipoItem === "producto" ? productos : servicios;

  const cambiarCampo = (e) => {
    const { name, value } = e.target;

    if (name === "usuario_id") {
      const usuario = usuarios.find((u) => String(u.id) === value);

      setFormulario((anterior) => ({
        ...anterior,
        usuario_id: value,
        numero_documento: usuario?.documento || "",
      }));
      return;
    }

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  };

  const abrirNuevo = () => {
    setFormulario(nuevoFormulario());
    setEditando(null);
    setTipoItem("producto");
    setItemSeleccionado("");
    setCantidad(1);
    setModalAbierto(true);
  };

  const abrirDetalle = (cotizacion) => {
    setCotizacionSeleccionada(cotizacion);
  };

  const cerrarDetalle = () => {
    setCotizacionSeleccionada(null);
  };

  const abrirEditar = (cotizacion) => {
    setFormulario({
      usuario_id: String(cotizacion.usuario_id),
      vendedor_id: String(cotizacion.vendedor_id),
      tipo_documento: cotizacion.tipo_documento,
      numero_documento: cotizacion.numero_documento,
      fecha_documento: cotizacion.fecha_documento,
      observaciones: cotizacion.observaciones,
      estado: cotizacion.estado,
      items: cotizacion.items.map((item) => ({ ...item })),
    });

    setEditando(cotizacion.id);
    setModalAbierto(true);
  };

  const agregarItem = () => {
    const seleccionado = catalogo.find(
      (item) => String(item.id) === itemSeleccionado
    );

    const cantidadNumero = Number(cantidad);

    if (
      !seleccionado ||
      !Number.isInteger(cantidadNumero) ||
      cantidadNumero <= 0
    ) {
      alert("Selecciona un producto o servicio y una cantidad válida.");
      return;
    }

    const nuevoItem = {
      uid: crypto.randomUUID(),
      producto_id: tipoItem === "producto" ? seleccionado.id : null,
      servicio_id: tipoItem === "servicio" ? seleccionado.id : null,
      tipo: tipoItem,
      nombre: seleccionado.nombre,
      cantidad: cantidadNumero,
      valor_unitario: seleccionado.precio,
    };

    setFormulario((anterior) => ({
      ...anterior,
      items: [...anterior.items, nuevoItem],
    }));

    setItemSeleccionado("");
    setCantidad(1);
  };

  const eliminarItem = (uid) => {
    setFormulario((anterior) => ({
      ...anterior,
      items: anterior.items.filter((item) => item.uid !== uid),
    }));
  };

  const guardarCotizacion = (e) => {
    e.preventDefault();

    if (!formulario.usuario_id || !formulario.vendedor_id) {
      alert("Selecciona el cliente y el vendedor.");
      return;
    }

    if (formulario.items.length === 0) {
      alert("Agrega al menos un producto o servicio.");
      return;
    }

    const totales = calcularTotales(formulario.items);

    const cliente = usuarios.find(
      (u) => String(u.id) === formulario.usuario_id
    );

    const datos = {
      ...formulario,
      ...totales,
      nombre_usuario: cliente?.nombre || "",
    };

    if (editando !== null) {
      setCotizaciones((anteriores) =>
        anteriores.map((cotizacion) =>
          cotizacion.id === editando
            ? { ...datos, id: editando }
            : cotizacion
        )
      );
    } else {
      const nuevoId =
        Math.max(0, ...cotizaciones.map((c) => c.id)) + 1;

      setCotizaciones((anteriores) => [
        ...anteriores,
        { ...datos, id: nuevoId },
      ]);
    }

    setModalAbierto(false);
    setEditando(null);
  };

  const eliminarCotizacion = (id) => {
    if (window.confirm("¿Deseas eliminar esta cotización?")) {
      setCotizaciones((anteriores) =>
        anteriores.filter((cotizacion) => cotizacion.id !== id)
      );
    }
  };

  const cotizacionesFiltradas = cotizaciones.filter((cotizacion) => {
    const texto =
      `${cotizacion.id} ${cotizacion.nombre_usuario} ${cotizacion.numero_documento}`
        .toLowerCase();

    return (
      texto.includes(busqueda.toLowerCase()) &&
      (filtro === "Todos" || cotizacion.estado === filtro)
    );
  });

  const totalesFormulario = calcularTotales(formulario.items);

  const renderAcciones = (cotizacion, movil = false) => (
    <div className={`flex gap-2 ${movil ? "justify-end" : ""}`}>
      <button
        type="button"
        onClick={() => abrirDetalle(cotizacion)}
        title="Ver detalles"
        aria-label={`Ver cotización ${cotizacion.id}`}
        className={iconBtn}
      >
        <IconEye />
      </button>

      <button
        type="button"
        onClick={() => abrirEditar(cotizacion)}
        title="Editar"
        aria-label={`Editar cotización ${cotizacion.id}`}
        className={iconBtn}
      >
        <IconEdit />
      </button>

      <button
        type="button"
        onClick={() => eliminarCotizacion(cotizacion.id)}
        title="Eliminar"
        aria-label={`Eliminar cotización ${cotizacion.id}`}
        className={`${iconBtn} !text-[#B3261E]`}
      >
        <IconTrash />
      </button>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#F5F6F8] p-4 text-[#3D2C33] sm:p-6 lg:p-8">
      <section className="mx-auto w-full max-w-7xl">
        <header className="mb-7">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#352A30] sm:text-[42px]">
            Gestión de cotizaciones
          </h1>
          <p className="mt-2 text-base text-[#76656E] sm:text-[28px] sm:leading-tight md:text-lg">
            Registra cotizaciones de productos y servicios.
          </p>
        </header>

        <div className="overflow-hidden rounded-2xl border border-[#E7DDE2] bg-white shadow-sm">
          <div className="border-b border-[#EFE5E9] p-4 sm:p-5">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
              <div className="relative min-w-0 flex-1">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#7A6871]">
                  <IconSearch />
                </span>

                <input
                  type="search"
                  placeholder="Buscar cotización..."
                  aria-label="Buscar cotizaciones"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className={`${control} w-full pl-12`}
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row xl:shrink-0">
                <select
                  aria-label="Filtrar por estado"
                  value={filtro}
                  onChange={(e) => setFiltro(e.target.value)}
                  className={`${control} min-w-[170px]`}
                >
                  <option value="Todos">Estado: Todos</option>
                  <option value="Pendiente">Pendientes</option>
                  <option value="Aprobada">Aprobadas</option>
                  <option value="Rechazada">Rechazadas</option>
                </select>

                <button
                  type="button"
                  onClick={abrirNuevo}
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#B83A6E] px-5 text-sm font-semibold text-white transition hover:bg-[#A12F61] ${focus}`}
                >
                  <IconPlus />
                  Nueva cotización
                </button>
              </div>
            </div>
          </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[1100px] border-collapse text-left">
            <thead>
              <tr className="text-[15px] font-semibold text-[#645059]">
                {["ID", "Cliente", "Documento", "Fecha", "Subtotal", "IVA", "Total", "Estado", "Acciones"].map((titulo) => (
                  <th key={titulo} className="px-4 py-4">
                    {titulo}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cotizacionesFiltradas.map((cotizacion) => (
                <tr key={cotizacion.id} className="transition hover:bg-[#FCF8FA]">
                  <td className={celda}>
                    <code className="rounded-md bg-[#F1D6E0] px-2 py-1 font-mono text-[13px] text-[#6B5060]">
                      {cotizacion.id}
                    </code>
                  </td>
                  <td className={`${celda} font-semibold text-[#403338]`}>{cotizacion.nombre_usuario}</td>
                  <td className={celda}>{cotizacion.numero_documento}</td>
                  <td className={celda}>{cotizacion.fecha_documento}</td>
                  <td className={`${celda} tabular-nums`}>{formatoCOP(cotizacion.subtotal)}</td>
                  <td className={`${celda} tabular-nums`}>{formatoCOP(cotizacion.iva)}</td>
                  <td className={`${celda} tabular-nums font-bold text-[#B83A6E]`}>{formatoCOP(cotizacion.total)}</td>
                  <td className={celda}><EstadoCotizacion estado={cotizacion.estado} /></td>
                  <td className={celda}>{renderAcciones(cotizacion)}</td>
                </tr>
              ))}
              {cotizacionesFiltradas.length === 0 && (
                <tr>
                  <td colSpan="9" className="border-t border-[#F0E6EA] p-10 text-center text-[#7A6871]">
                    No se encontraron cotizaciones.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* TARJETAS PARA CELULARES */}
        <div className="space-y-3 p-3 md:hidden">
          {cotizacionesFiltradas.map((cotizacion) => (
            <article key={cotizacion.id} className="rounded-2xl border border-[#EEE2E7] bg-white p-4">
              <header className="mb-3 flex items-center justify-between gap-3 font-bold">
                <code className="rounded-md bg-[#F1D6E0] px-2 py-1 font-mono text-[13px] text-[#6B5060]">ID: {cotizacion.id}</code>
                <EstadoCotizacion estado={cotizacion.estado} />
              </header>
              <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm">
                <dt className="text-[#76656E]">Cliente</dt>
                <dd className="text-right font-semibold text-[#403338]">{cotizacion.nombre_usuario}</dd>
                <dt className="text-[#76656E]">Documento</dt>
                <dd className="text-right">{cotizacion.numero_documento}</dd>
                <dt className="text-[#76656E]">Fecha</dt>
                <dd className="text-right">{cotizacion.fecha_documento}</dd>
                <dt className="text-[#76656E]">Subtotal</dt>
                <dd className="text-right">{formatoCOP(cotizacion.subtotal)}</dd>
                <dt className="text-[#76656E]">IVA</dt>
                <dd className="text-right">{formatoCOP(cotizacion.iva)}</dd>
                <dt className="text-[#76656E]">Total</dt>
                <dd className="text-right font-semibold text-[#B83A6E]">{formatoCOP(cotizacion.total)}</dd>
              </dl>
              <div className="mt-4">{renderAcciones(cotizacion, true)}</div>
            </article>
          ))}
          {cotizacionesFiltradas.length === 0 && (
            <p className="py-8 text-center text-[#7A6871]">No se encontraron cotizaciones.</p>
          )}
        </div>

          <div className="flex flex-col gap-4 border-t border-[#F0E6EA] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-sm text-[#76656E]">
              Mostrando página 1 de 1 ({cotizacionesFiltradas.length} cotizaciones)
            </p>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                aria-label="Página anterior"
                disabled
                className="grid h-10 w-10 place-items-center rounded-xl border border-[#EFE5E9] bg-white text-[#CDBCC5]"
              >
                ‹
              </button>
              <span
                aria-current="page"
                className="grid h-10 min-w-[40px] place-items-center rounded-xl bg-[#B83A6E] px-3 text-sm font-semibold text-white"
              >
                1
              </span>
              <button
                type="button"
                aria-label="Página siguiente"
                disabled
                className="grid h-10 w-10 place-items-center rounded-xl border border-[#EFE5E9] bg-white text-[#CDBCC5]"
              >
                ›
              </button>
            </div>
          </div>
        </div>

      {/* MODAL DE CONSULTA DE COTIZACIÓN */}
      {cotizacionSeleccionada && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1722]/60 p-3 backdrop-blur-[2px] sm:p-5">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-detalle-cotizacion"
            className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#EADDE4] bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#F0E6EA] pb-4">
              <h2 id="titulo-detalle-cotizacion" className="text-2xl font-bold text-[#352A30]">
                Detalles de la cotización #{cotizacionSeleccionada.id}
              </h2>
              <button
                type="button"
                aria-label="Cerrar detalles"
                onClick={cerrarDetalle}
                className={`grid h-9 w-9 place-items-center rounded-lg bg-[#FFF1F6] text-2xl text-[#B83A6E] transition hover:bg-[#F4D4E0] ${focus}`}
              >
                ×
              </button>
            </div>

            <dl className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                ["Cliente / Usuario", cotizacionSeleccionada.nombre_usuario],
                ["Vendedor", vendedores.find((v) => String(v.id) === String(cotizacionSeleccionada.vendedor_id))?.nombre || "No registrado"],
                ["Tipo de documento", cotizacionSeleccionada.tipo_documento],
                ["Número de documento", cotizacionSeleccionada.numero_documento],
                ["Fecha de cotización", cotizacionSeleccionada.fecha_documento],
                ["Estado", cotizacionSeleccionada.estado],
              ].map(([titulo, valor]) => (
                <div key={titulo} className="rounded-xl border border-[#F0E3E8] bg-[#FFFBFD] p-4">
                  <dt className="text-sm font-semibold text-[#694353]">{titulo}</dt>
                  <dd className="mt-1 break-words text-[#3D2C33]">{valor}</dd>
                </div>
              ))}
            </dl>

            <div className="mb-6 rounded-xl border border-[#F0E3E8] bg-[#FFFBFD] p-5">
              <h3 className="mb-4 text-lg font-bold text-[#3D2C33]">Productos y servicios</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead className="text-[13px] font-semibold text-[#6B5A64]">
                    <tr>
                      <th className="p-3">Tipo</th>
                      <th className="p-3">Descripción</th>
                      <th className="p-3">Cantidad</th>
                      <th className="p-3">Valor unitario</th>
                      <th className="p-3">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cotizacionSeleccionada.items.map((item) => (
                      <tr key={item.uid} className="border-t border-[#F4D4E0]">
                        <td className="p-3 capitalize">{item.tipo}</td>
                        <td className="p-3">{item.nombre}</td>
                        <td className="p-3">{item.cantidad}</td>
                        <td className="p-3">{formatoCOP(item.valor_unitario)}</td>
                        <td className="p-3">{formatoCOP(item.cantidad * item.valor_unitario)}</td>
                      </tr>
                    ))}
                    {cotizacionSeleccionada.items.length === 0 && (
                      <tr><td colSpan="5" className="p-5 text-center text-gray-500">No hay productos o servicios.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6 ml-auto max-w-sm space-y-3 rounded-xl border border-[#F0E3E8] bg-[#FFFBFD] p-5">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <strong>{formatoCOP(cotizacionSeleccionada.subtotal)}</strong>
              </div>
              <div className="flex justify-between">
                <span>IVA (19% de ejemplo):</span>
                <strong>{formatoCOP(cotizacionSeleccionada.iva)}</strong>
              </div>
              <div className="flex justify-between border-t border-[#E9A9C2] pt-3 text-xl">
                <strong>Total:</strong>
                <strong className="text-[#B83A6E]">{formatoCOP(cotizacionSeleccionada.total)}</strong>
              </div>
            </div>

            <div className="mb-6 rounded-xl border border-[#F0E3E8] bg-[#FFFBFD] p-4">
              <h3 className="text-sm font-semibold text-[#694353]">Observaciones</h3>
              <p className="mt-2 whitespace-pre-wrap break-words">{cotizacionSeleccionada.observaciones || "Sin observaciones."}</p>
            </div>

            <div className="mt-6 flex justify-end border-t border-[#F0E6EA] pt-5">
              <button
                type="button"
                onClick={cerrarDetalle}
                className="rounded-xl bg-[#B83A6E] px-5 py-3 font-semibold text-white transition hover:bg-[#A12F61]"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE COTIZACIÓN */}
      {modalAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1722]/60 p-3 backdrop-blur-[2px] sm:p-5">

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-cotizacion"
            className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#EADDE4] bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#F0E6EA] pb-4">
              <h2 id="titulo-cotizacion" className="text-2xl font-bold text-[#352A30]">
                {editando !== null
                  ? "Editar cotización"
                  : "Nueva cotización"}
              </h2>

              <button
                type="button"
                aria-label="Cerrar formulario"
                onClick={() => setModalAbierto(false)}
                className={`grid h-9 w-9 place-items-center rounded-lg bg-[#FFF1F6] text-2xl text-[#B83A6E] transition hover:bg-[#F4D4E0] ${focus}`}
              >
                ×
              </button>
            </div>

            <form onSubmit={guardarCotizacion} className="space-y-6">

              {/* DATOS PRINCIPALES */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                <label className={etiqueta}>
                  Cliente / Usuario
                  <select
                    name="usuario_id"
                    value={formulario.usuario_id}
                    onChange={cambiarCampo}
                    required
                    className={campo}
                  >
                    <option value="">Seleccionar cliente</option>

                    {usuarios.map((usuario) => (
                      <option key={usuario.id} value={usuario.id}>
                        {usuario.nombre}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={etiqueta}>
                  Vendedor
                  <select
                    name="vendedor_id"
                    value={formulario.vendedor_id}
                    onChange={cambiarCampo}
                    required
                    className={campo}
                  >
                    <option value="">Seleccionar vendedor</option>

                    {vendedores.map((vendedor) => (
                      <option key={vendedor.id} value={vendedor.id}>
                        {vendedor.nombre}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={etiqueta}>
                  Tipo de documento
                  <select
                    name="tipo_documento"
                    value={formulario.tipo_documento}
                    onChange={cambiarCampo}
                    className={campo}
                  >
                    <option value="CC">Cédula de ciudadanía</option>
                    <option value="CE">Cédula de extranjería</option>
                    <option value="NIT">NIT</option>
                  </select>
                </label>

                <label className={etiqueta}>
                  Número de documento
                  <input
                    type="text"
                    name="numero_documento"
                    value={formulario.numero_documento}
                    onChange={cambiarCampo}
                    required
                    className={campo}
                  />
                </label>

                <label className={etiqueta}>
                  Fecha de cotización
                  <input
                    type="date"
                    name="fecha_documento"
                    value={formulario.fecha_documento}
                    onChange={cambiarCampo}
                    required
                    className={campo}
                  />
                </label>

                <label className={etiqueta}>
                  Estado
                  <select
                    name="estado"
                    value={formulario.estado}
                    onChange={cambiarCampo}
                    className={campo}
                  >
                    <option value="Pendiente">Pendiente</option>
                    <option value="Aprobada">Aprobada</option>
                    <option value="Rechazada">Rechazada</option>
                  </select>
                </label>
              </div>

              {/* DETALLE DE PRODUCTOS Y SERVICIOS */}
              <div className="rounded-xl border border-[#F0E3E8] bg-[#FFFBFD] p-5">
                <h3 className="mb-4 text-lg font-bold text-[#3D2C33]">
                  Productos y servicios
                </h3>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-4">

                  <select
                    value={tipoItem}
                    onChange={(e) => {
                      setTipoItem(e.target.value);
                      setItemSeleccionado("");
                    }}
                    className={campo}
                  >
                    <option value="producto">Producto</option>
                    <option value="servicio">Servicio</option>
                  </select>

                  <select
                    value={itemSeleccionado}
                    onChange={(e) => setItemSeleccionado(e.target.value)}
                    className={`${campo} md:col-span-1`}
                  >
                    <option value="">Seleccionar</option>

                    {catalogo.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.nombre} - {formatoCOP(item.precio)}
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                    placeholder="Cantidad"
                    className={campo}
                  />

                  <button
                    type="button"
                    onClick={agregarItem}
                    className="mt-2 rounded-xl bg-[#B83A6E] px-4 py-3 font-semibold text-white transition hover:bg-[#A12F61]"
                  >
                    + Agregar
                  </button>
                </div>

                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left text-sm">
                    <thead className="text-[13px] font-semibold text-[#6B5A64]">
                      <tr>
                        <th className="p-3">Tipo</th>
                        <th className="p-3">Descripción</th>
                        <th className="p-3">Cantidad</th>
                        <th className="p-3">Valor unitario</th>
                        <th className="p-3">Subtotal</th>
                        <th className="p-3">Acción</th>
                      </tr>
                    </thead>

                    <tbody>
                      {formulario.items.map((item) => (
                        <tr key={item.uid} className="border-t border-[#F4D4E0]">
                          <td className="p-3 capitalize">
                            {item.tipo}
                          </td>
                          <td className="p-3">{item.nombre}</td>
                          <td className="p-3">{item.cantidad}</td>
                          <td className="p-3">
                            {formatoCOP(item.valor_unitario)}
                          </td>
                          <td className="p-3">
                            {formatoCOP(
                              item.cantidad * item.valor_unitario
                            )}
                          </td>
                          <td className="p-3">
                            <button
                              type="button"
                              onClick={() => eliminarItem(item.uid)}
                              className="font-semibold text-red-600 hover:underline"
                            >
                              Quitar
                            </button>
                          </td>
                        </tr>
                      ))}

                      {formulario.items.length === 0 && (
                        <tr>
                          <td
                            colSpan="6"
                            className="p-5 text-center text-gray-500"
                          >
                            Agrega productos o servicios a la cotización.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* TOTALES */}
              <div className="ml-auto max-w-sm space-y-3 rounded-xl border border-[#F0E3E8] bg-[#FFFBFD] p-5">

                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <strong>
                    {formatoCOP(totalesFormulario.subtotal)}
                  </strong>
                </div>

                <div className="flex justify-between">
                  <span>IVA (19% de ejemplo):</span>
                  <strong>
                    {formatoCOP(totalesFormulario.iva)}
                  </strong>
                </div>

                <div className="flex justify-between border-t border-[#E9A9C2] pt-3 text-xl">
                  <strong>Total:</strong>
                  <strong className="text-[#B83A6E]">
                    {formatoCOP(totalesFormulario.total)}
                  </strong>
                </div>
              </div>

              <label className={etiqueta}>
                Observaciones
                <textarea
                  name="observaciones"
                  value={formulario.observaciones}
                  onChange={cambiarCampo}
                  rows="3"
                  className={campo}
                />
              </label>

              {/* BOTONES */}
              <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-[#F0E6EA] pt-5">
                <button
                  type="button"
                  onClick={() => setModalAbierto(false)}
                  className="rounded-xl border border-[#B83A6E] px-5 py-3 font-semibold text-[#B83A6E] transition hover:bg-[#FFF1F6]"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#B83A6E] px-5 py-3 font-semibold text-white transition hover:bg-[#A12F61]"
                >
                  {editando !== null
                    ? "Guardar cambios"
                    : "Guardar cotización"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      </section>
    </main>
  );
};
