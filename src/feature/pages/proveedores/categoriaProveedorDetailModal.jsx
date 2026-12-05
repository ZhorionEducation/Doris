import Modal from '../../../routers/utils/modal'

const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'

export const CategoriaProveedorDetailModal = ({ categoria, onClose }) => {
  return (
    <Modal title="Detalle de categoría de proveedor" onClose={onClose}>
      <div className="space-y-4 p-1 text-[15px] text-[#3D2C33]">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B5A64]">
              ID de categoría
            </dt>
            <dd className="mt-1">
              <code className="rounded-md bg-[#F4D4E0] px-2 py-0.5 font-mono text-sm">
                #{categoria.id}
              </code>
            </dd>
          </div>

          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B5A64]">
              Estado
            </dt>
            <dd className="mt-1">
              <span
                className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-semibold ${
                  categoria.estado === 'Activo'
                    ? 'bg-[#E6F4EA] text-[#1E7E34]'
                    : 'bg-[#F3ECEF] text-[#6B5A64]'
                }`}
              >
                {categoria.estado}
              </span>
            </dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B5A64]">
              Nombre
            </dt>
            <dd className="mt-1 font-semibold">{categoria.nombre}</dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B5A64]">
              Descripción
            </dt>
            <dd className="mt-1 text-[#6B5A64]">{categoria.descripcion}</dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B5A64]">
              Proveedores activos asociados
            </dt>
            <dd className="mt-1 font-semibold">
              {categoria.proveedoresActivos ?? 0}{' '}
              {(categoria.proveedoresActivos ?? 0) === 1 ? 'proveedor activo' : 'proveedores activos'}
            </dd>
          </div>
        </dl>

        <div className="flex justify-end border-t border-[#F4D4E0] pt-3">
          <button
            type="button"
            onClick={onClose}
            className={`rounded-[10px] bg-[#B83A6E] px-4 py-2 text-sm font-semibold text-white hover:brightness-90 ${focus}`}
          >
            Cerrar
          </button>
        </div>
      </div>
    </Modal>
  )
}