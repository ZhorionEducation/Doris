const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'

const IconClose = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

const formatearMoneda = (valor) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor)

export const ProductosDetailModal = ({ producto, categoriaNombre, onClose }) => {
  const stockBajo = producto.stock <= producto.stock_minimo

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#3D2C33]/60 p-3 sm:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="producto-titulo"
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[#F4D4E0] bg-white text-[15px] text-[#3D2C33] shadow-xl"
      >
        <header className="flex items-start justify-between gap-3 border-b border-[#F4D4E0] p-4 md:p-6">
          <div>
            <p className="text-[13px] text-[#6B5A64]">
              Detalle del producto · SKU {producto.sku}
            </p>
            <h2 id="producto-titulo" className="text-xl font-bold md:text-2xl">
              {producto.nombre}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            title="Cerrar"
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-[10px] border border-[#F4D4E0] bg-white hover:bg-[#F4D4E0] ${focus}`}
          >
            <IconClose />
          </button>
        </header>

        <div className="space-y-5 overflow-y-auto p-4 md:p-6">
          <dl className="grid grid-cols-2 gap-4">
            <div>
              <dt className="text-[13px] text-[#6B5A64]">Categoría</dt>
              <dd className="font-semibold">{categoriaNombre}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-[#6B5A64]">Unidad de medida</dt>
              <dd className="font-semibold">{producto.unidad_medida}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-[#6B5A64]">Costo unitario</dt>
              <dd className="font-semibold">{formatearMoneda(producto.costo_unitario)}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-[#6B5A64]">Precio de venta</dt>
              <dd className="font-semibold">{formatearMoneda(producto.precio_venta)}</dd>
            </div>
          </dl>

          <hr className="border-0 border-t border-[#F4D4E0]" />

          <section aria-label="Inventario y estado" className="flex flex-wrap gap-2">
            <span className="rounded-md bg-[#F9E8EE] px-2.5 py-1 text-sm">
              Stock actual: <strong>{producto.stock}</strong>
            </span>
            <span className="rounded-md bg-[#F9E8EE] px-2.5 py-1 text-sm">
              Stock mínimo: <strong>{producto.stock_minimo}</strong>
            </span>
            <span
              className={`rounded-md px-2.5 py-1 text-sm font-semibold ${
                producto.estado === 'Activo'
                  ? 'bg-[#E6F4EA] text-[#1E7E34]'
                  : 'bg-[#F3ECEF] text-[#6B5A64]'
              }`}
            >
              {producto.estado}
            </span>
            {stockBajo && (
              <span className="rounded-md bg-[#FDE8EC] px-2.5 py-1 text-sm font-semibold text-[#B3261E]">
                Requiere reposición
              </span>
            )}
          </section>
        </div>

        <footer className="flex flex-col-reverse gap-3 border-t border-[#F4D4E0] p-4 sm:flex-row sm:justify-end md:p-6">
          <button
            type="button"
            onClick={onClose}
            className={`min-h-11 rounded-[10px] border border-[#F4D4E0] bg-white px-5 text-sm font-semibold hover:bg-[#F4D4E0] ${focus}`}
          >
            Cerrar
          </button>
        </footer>
      </div>
    </div>
  )
}