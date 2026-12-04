import React, { useState } from "react";

// DATOS INICIALES
const datosIniciales = [
  {
    id: 1,
    producto_id: "1",
    producto: "Serum facial",
    proveedor_id: "1",
    proveedor: "Belleza Natural",
    codigo_lote: "LOT-001",
    fecha_fabricacion: "2026-01-10",
    fecha_vencimiento: "2027-01-10",
    cantidad_inicial: 50,
    cantidad_disponible: 50,
    observaciones: "",
    estado: "Activo",
  },
  {
    id: 2,
    producto_id: "2",
    producto: "Crema hidratante",
    proveedor_id: "2",
    proveedor: "Cosméticos Doris",
    codigo_lote: "LOT-002",
    fecha_fabricacion: "2026-02-15",
    fecha_vencimiento: "2027-02-15",
    cantidad_inicial: 30,
    cantidad_disponible: 20,
    observaciones: "",
    estado: "Activo",
  },
  {
    id: 3,
    producto_id: "3",
    producto: "Aceite corporal",
    proveedor_id: "1",
    proveedor: "Belleza Natural",
    codigo_lote: "LOT-003",
    fecha_fabricacion: "2026-03-12",
    fecha_vencimiento: "2027-03-12",
    cantidad_inicial: 40,
    cantidad_disponible: 35,
    observaciones: "Almacenar en lugar fresco y seco.",
    estado: "Activo",
  },
  {
    id: 4,
    producto_id: "1",
    producto: "Serum facial",
    proveedor_id: "2",
    proveedor: "Cosméticos Doris",
    codigo_lote: "LOT-004",
    fecha_fabricacion: "2026-04-08",
    fecha_vencimiento: "2027-04-08",
    cantidad_inicial: 60,
    cantidad_disponible: 42,
    observaciones: "Revisar el sello antes de distribuir.",
    estado: "Activo",
  },
  {
    id: 5,
    producto_id: "2",
    producto: "Crema hidratante",
    proveedor_id: "1",
    proveedor: "Belleza Natural",
    codigo_lote: "LOT-005",
    fecha_fabricacion: "2026-05-20",
    fecha_vencimiento: "2027-05-20",
    cantidad_inicial: 25,
    cantidad_disponible: 18,
    observaciones: "Mantener el envase cerrado.",
    estado: "Inactivo",
  },
];

// PRODUCTOS
const productos = [
  { id: "1", nombre: "Serum facial" },
  { id: "2", nombre: "Crema hidratante" },
  { id: "3", nombre: "Aceite corporal" },
];

// PROVEEDORES
const proveedores = [
  { id: "1", nombre: "Belleza Natural" },
  { id: "2", nombre: "Cosméticos Doris" },
];

// FORMULARIO VACÍO
const formularioVacio = {
  producto_id: "",
  proveedor_id: "",
  codigo_lote: "",
  fecha_fabricacion: "",
  fecha_vencimiento: "",
  cantidad_inicial: "",
  cantidad_disponible: "",
  observaciones: "",
  estado: "Activo",
};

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

const EstadoLote = ({ estado }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
      estado === "Activo"
        ? "bg-[#E8F3EC] text-[#2A6A4B]"
        : "bg-[#F5DEE6] text-[#8F5068]"
    }`}
  >
    {estado === "Activo" ? <IconCheck /> : <IconInactive />}
    {estado}
  </span>
);

export const Lotes = () => {
  const [lotes, setLotes] = useState(datosIniciales);
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [formulario, setFormulario] = useState(formularioVacio);
  const [mensaje, setMensaje] = useState("");
  const [loteSeleccionado, setLoteSeleccionado] = useState(null);

  const verLote = (lote) => {
    setLoteSeleccionado(lote);
  };

  const cerrarDetalle = () => {
    setLoteSeleccionado(null);
  };

  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  };

  const nuevoLote = () => {
    setFormulario({ ...formularioVacio });
    setEditando(null);
    setMensaje("");
    setModalAbierto(true);
  };

  const editarLote = (lote) => {
    setFormulario({
      producto_id: lote.producto_id,
      proveedor_id: lote.proveedor_id,
      codigo_lote: lote.codigo_lote,
      fecha_fabricacion: lote.fecha_fabricacion,
      fecha_vencimiento: lote.fecha_vencimiento,
      cantidad_inicial: lote.cantidad_inicial,
      cantidad_disponible: lote.cantidad_disponible,
      observaciones: lote.observaciones,
      estado: lote.estado,
    });

    setEditando(lote.id);
    setMensaje("");
    setModalAbierto(true);
  };

  const guardarLote = (e) => {
    e.preventDefault();

    const inicial = Number(formulario.cantidad_inicial);
    const disponible = Number(formulario.cantidad_disponible);

    if (formulario.fecha_vencimiento < formulario.fecha_fabricacion) {
      setMensaje(
        "La fecha de vencimiento no puede ser anterior a la fabricación."
      );
      return;
    }

    if (
      !Number.isInteger(inicial) ||
      !Number.isInteger(disponible) ||
      inicial < 0 ||
      disponible < 0 ||
      disponible > inicial
    ) {
      setMensaje("Verifica las cantidades del lote.");
      return;
    }

    const producto = productos.find((p) => p.id === formulario.producto_id);
    const proveedor = proveedores.find((p) => p.id === formulario.proveedor_id);

    const datos = {
      ...formulario,
      cantidad_inicial: inicial,
      cantidad_disponible: disponible,
      producto: producto?.nombre || "",
      proveedor: proveedor?.nombre || "",
    };

    if (editando !== null) {
      setLotes((anteriores) =>
        anteriores.map((lote) =>
          lote.id === editando ? { ...datos, id: editando } : lote
        )
      );
    } else {
      const nuevoId = Math.max(0, ...lotes.map((lote) => lote.id)) + 1;

      setLotes((anteriores) => [...anteriores, { ...datos, id: nuevoId }]);
    }

    setModalAbierto(false);
    setEditando(null);
    setMensaje("");
  };

  const eliminarLote = (id) => {
    const confirmar = window.confirm("¿Estás seguro de eliminar este lote?");

    if (confirmar) {
      setLotes((anteriores) => anteriores.filter((lote) => lote.id !== id));
    }
  };

  const lotesFiltrados = lotes.filter((lote) => {
    const texto = [lote.codigo_lote, lote.producto, lote.proveedor]
      .join(" ")
      .toLowerCase();

    const coincideBusqueda = texto.includes(busqueda.toLowerCase());
    const coincideEstado =
      filtroEstado === "Todos" || lote.estado === filtroEstado;

    return coincideBusqueda && coincideEstado;
  });

  const renderAcciones = (lote, movil = false) => (
    <div className={`flex gap-2 ${movil ? "justify-end" : ""}`}>
      <button
        type="button"
        onClick={() => verLote(lote)}
        title="Ver detalles"
        aria-label={`Ver detalles del lote ${lote.codigo_lote}`}
        className={iconBtn}
      >
        <IconEye />
      </button>

      <button
        type="button"
        onClick={() => editarLote(lote)}
        title="Editar"
        aria-label={`Editar lote ${lote.codigo_lote}`}
        className={iconBtn}
      >
        <IconEdit />
      </button>

      <button
        type="button"
        onClick={() => eliminarLote(lote.id)}
        title="Eliminar"
        aria-label={`Eliminar lote ${lote.codigo_lote}`}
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
            Gestión de lotes
          </h1>
          <p className="mt-2 text-base text-[#76656E] sm:text-[28px] sm:leading-tight md:text-lg">
            Controla los productos, cantidades y fechas de vencimiento.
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
                  placeholder="Buscar lote, producto o proveedor"
                  aria-label="Buscar lotes"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className={`${control} w-full pl-12`}
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row xl:shrink-0">
                <select
                  aria-label="Filtrar por estado"
                  value={filtroEstado}
                  onChange={(e) => setFiltroEstado(e.target.value)}
                  className={`${control} min-w-[170px]`}
                >
                  <option value="Todos">Estado: Todos</option>
                  <option value="Activo">Activos</option>
                  <option value="Inactivo">Inactivos</option>
                </select>

                <button
                  type="button"
                  onClick={nuevoLote}
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#B83A6E] px-5 text-sm font-semibold text-white transition hover:bg-[#A12F61] ${focus}`}
                >
                  <IconPlus />
                  Nuevo lote
                </button>
              </div>
            </div>
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[980px] border-collapse text-left">
              <thead>
                <tr className="text-[15px] font-semibold text-[#645059]">
                  {[
                    "Código",
                    "Producto",
                    "Proveedor",
                    "Fabricación",
                    "Vencimiento",
                    "Disponible",
                    "Estado",
                    "Acciones",
                  ].map((titulo) => (
                    <th key={titulo} className="px-5 py-4">
                      {titulo}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {lotesFiltrados.map((lote) => (
                  <tr key={lote.id} className="transition hover:bg-[#FCF8FA]">
                    <td className={celda}>
                      <code className="rounded-md bg-[#F1D6E0] px-2 py-1 font-mono text-[13px] text-[#6B5060]">
                        {lote.codigo_lote}
                      </code>
                    </td>

                    <td className={`${celda} font-semibold text-[#403338]`}>
                      {lote.producto}
                    </td>

                    <td className={celda}>{lote.proveedor}</td>
                    <td className={celda}>{lote.fecha_fabricacion}</td>
                    <td className={celda}>{lote.fecha_vencimiento}</td>
                    <td className={`${celda} tabular-nums`}>
                      {lote.cantidad_disponible}
                    </td>
                    <td className={celda}>
                      <EstadoLote estado={lote.estado} />
                    </td>
                    <td className={celda}>{renderAcciones(lote)}</td>
                  </tr>
                ))}

                {lotesFiltrados.length === 0 && (
                  <tr>
                    <td colSpan="8" className="border-t border-[#F0E6EA] p-10 text-center text-[#7A6871]">
                      No se encontraron lotes.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 p-3 md:hidden">
            {lotesFiltrados.map((lote) => (
              <article
                key={lote.id}
                className="rounded-2xl border border-[#EEE2E7] bg-white p-4"
              >
                <header className="mb-3 flex items-center justify-between gap-3">
                  <code className="rounded-md bg-[#F1D6E0] px-2 py-1 font-mono text-[13px] text-[#6B5060]">
                    {lote.codigo_lote}
                  </code>
                  <EstadoLote estado={lote.estado} />
                </header>

                <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm">
                  <dt className="text-[#76656E]">Producto</dt>
                  <dd className="text-right font-semibold text-[#403338]">{lote.producto}</dd>

                  <dt className="text-[#76656E]">Proveedor</dt>
                  <dd className="text-right">{lote.proveedor}</dd>

                  <dt className="text-[#76656E]">Fabricación</dt>
                  <dd className="text-right">{lote.fecha_fabricacion}</dd>

                  <dt className="text-[#76656E]">Vencimiento</dt>
                  <dd className="text-right">{lote.fecha_vencimiento}</dd>

                  <dt className="text-[#76656E]">Disponible</dt>
                  <dd className="text-right font-semibold">{lote.cantidad_disponible}</dd>
                </dl>

                <div className="mt-4">{renderAcciones(lote, true)}</div>
              </article>
            ))}

            {lotesFiltrados.length === 0 && (
              <p className="py-8 text-center text-[#7A6871]">
                No se encontraron lotes.
              </p>
            )}
          </div>

          <div className="flex flex-col gap-4 border-t border-[#F0E6EA] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-sm text-[#76656E]">
              Mostrando página 1 de 1 ({lotesFiltrados.length} lotes)
            </p>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                disabled
                className="grid h-10 w-10 place-items-center rounded-xl border border-[#EFE5E9] bg-white text-[#CDBCC5]"
              >
                ‹
              </button>
              <button
                type="button"
                className="grid h-10 min-w-[40px] place-items-center rounded-xl bg-[#B83A6E] px-3 text-sm font-semibold text-white"
              >
                1
              </button>
              <button
                type="button"
                disabled
                className="grid h-10 w-10 place-items-center rounded-xl border border-[#EFE5E9] bg-white text-[#CDBCC5]"
              >
                ›
              </button>
            </div>
          </div>
        </div>

        {loteSeleccionado && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1722]/60 p-3 backdrop-blur-[2px] sm:p-5">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="titulo-detalle-lote"
              className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#EADDE4] bg-white p-5 shadow-2xl sm:p-7"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[#F0E6EA] pb-4">
                <div>
                  <h2 id="titulo-detalle-lote" className="text-2xl font-bold text-[#352A30]">
                    Detalles del lote
                  </h2>
                  <p className="mt-1 text-sm text-[#76656E]">
                    Consulta la información del lote seleccionado.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={cerrarDetalle}
                  aria-label="Cerrar detalles"
                  className="grid h-9 w-9 place-items-center rounded-lg bg-[#FFF1F6] text-2xl text-[#B83A6E] transition hover:bg-[#F4D4E0]"
                >
                  ×
                </button>
              </div>

              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  ["Código de lote", loteSeleccionado.codigo_lote],
                  ["Producto", loteSeleccionado.producto],
                  ["Proveedor", loteSeleccionado.proveedor],
                  ["Estado", <EstadoLote estado={loteSeleccionado.estado} />],
                  ["Fecha de fabricación", loteSeleccionado.fecha_fabricacion],
                  ["Fecha de vencimiento", loteSeleccionado.fecha_vencimiento],
                  ["Cantidad inicial", loteSeleccionado.cantidad_inicial],
                  ["Cantidad disponible", loteSeleccionado.cantidad_disponible],
                ].map(([titulo, valor]) => (
                  <div key={titulo} className="rounded-xl border border-[#F0E3E8] bg-[#FFFBFD] p-4">
                    <dt className="text-sm font-semibold text-[#694353]">{titulo}</dt>
                    <dd className="mt-1 break-words text-[#3D2C33]">{valor}</dd>
                  </div>
                ))}

                <div className="rounded-xl border border-[#F0E3E8] bg-[#FFFBFD] p-4 sm:col-span-2">
                  <dt className="text-sm font-semibold text-[#694353]">Observaciones</dt>
                  <dd className="mt-1 whitespace-pre-wrap break-words text-[#3D2C33]">
                    {loteSeleccionado.observaciones || "Sin observaciones."}
                  </dd>
                </div>
              </dl>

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

        {modalAbierto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1722]/60 p-3 backdrop-blur-[2px] sm:p-5">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="titulo-lote"
              className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#EADDE4] bg-white p-5 shadow-2xl sm:p-7"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[#F0E6EA] pb-4">
                <h2 id="titulo-lote" className="text-2xl font-bold text-[#352A30]">
                  {editando !== null ? "Editar lote" : "Registrar nuevo lote"}
                </h2>

                <button
                  type="button"
                  aria-label="Cerrar formulario"
                  onClick={() => setModalAbierto(false)}
                  className="grid h-9 w-9 place-items-center rounded-lg bg-[#FFF1F6] text-2xl text-[#B83A6E] transition hover:bg-[#F4D4E0]"
                >
                  ×
                </button>
              </div>

              {mensaje && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {mensaje}
                </div>
              )}

              <form onSubmit={guardarLote}>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <label className={etiqueta}>
                    Producto
                    <select
                      name="producto_id"
                      value={formulario.producto_id}
                      onChange={manejarCambio}
                      required
                      className={campo}
                    >
                      <option value="">Seleccionar producto</option>
                      {productos.map((producto) => (
                        <option key={producto.id} value={producto.id}>
                          {producto.nombre}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className={etiqueta}>
                    Proveedor
                    <select
                      name="proveedor_id"
                      value={formulario.proveedor_id}
                      onChange={manejarCambio}
                      required
                      className={campo}
                    >
                      <option value="">Seleccionar proveedor</option>
                      {proveedores.map((proveedor) => (
                        <option key={proveedor.id} value={proveedor.id}>
                          {proveedor.nombre}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className={etiqueta}>
                    Código de lote
                    <input
                      name="codigo_lote"
                      value={formulario.codigo_lote}
                      onChange={manejarCambio}
                      placeholder="Ej: LOT-003"
                      required
                      className={campo}
                    />
                  </label>

                  <label className={etiqueta}>
                    Estado
                    <select
                      name="estado"
                      value={formulario.estado}
                      onChange={manejarCambio}
                      className={campo}
                    >
                      <option value="Activo">Activo</option>
                      <option value="Inactivo">Inactivo</option>
                    </select>
                  </label>

                  <label className={etiqueta}>
                    Fecha de fabricación
                    <input
                      type="date"
                      name="fecha_fabricacion"
                      value={formulario.fecha_fabricacion}
                      onChange={manejarCambio}
                      required
                      className={campo}
                    />
                  </label>

                  <label className={etiqueta}>
                    Fecha de vencimiento
                    <input
                      type="date"
                      name="fecha_vencimiento"
                      value={formulario.fecha_vencimiento}
                      onChange={manejarCambio}
                      required
                      className={campo}
                    />
                  </label>

                  <label className={etiqueta}>
                    Cantidad inicial
                    <input
                      type="number"
                      min="0"
                      step="1"
                      name="cantidad_inicial"
                      value={formulario.cantidad_inicial}
                      onChange={manejarCambio}
                      required
                      className={campo}
                    />
                  </label>

                  <label className={etiqueta}>
                    Cantidad disponible
                    <input
                      type="number"
                      min="0"
                      step="1"
                      name="cantidad_disponible"
                      value={formulario.cantidad_disponible}
                      onChange={manejarCambio}
                      required
                      className={campo}
                    />
                  </label>

                  <label className={`${etiqueta} md:col-span-2`}>
                    Observaciones
                    <textarea
                      name="observaciones"
                      value={formulario.observaciones}
                      onChange={manejarCambio}
                      rows="3"
                      placeholder="Observaciones del lote..."
                      className={`${campo} resize-y`}
                    />
                  </label>
                </div>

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
                    {editando !== null ? "Guardar cambios" : "Registrar lote"}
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
