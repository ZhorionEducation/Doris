import Modal from '../../../routers/utils/modal'

const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'

export const CategoriaProveedorDetailModal = ({ categoria, onClose }) => {
  return (
    <Modal title="Detalle de categoría" onClose={onClose}>
      <div className="space-y-4 p-2 text-[15px] text-[#3D2C33]">
        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-[#6B5A64]">ID de categoría</dt>
            <dd className="mt-1">
              <code className="rounded-md bg-[#F4D4E0] px-2 py-0.5 font-mono text-xs font-semibold text-[#3D2C33]">
                #{categoria.id}
              </code>
            </dd>
          </div>

          <div>
            <dt className="text-sm text-[#6B5A64]">Estado</dt>
            <dd className="mt-1">
              <span
                className={`inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold ${
                  categoria.estado === 'Activo'
                    ? 'bg-[#E3F3EA] text-[#1F5A43]'
                    : 'bg-[#FCE4E7] text-[#8E1F2B]'
                }`}
              >
                {categoria.estado}
              </span>
            </dd>
          </div>

          <div>
            <dt className="text-sm text-[#6B5A64]">Nombre</dt>
            <dd className="mt-1 font-semibold text-[#3D2C33]">{categoria.nombre}</dd>
          </div>

          <div>
            <dt className="text-sm text-[#6B5A64]">Proveedores activos asociados</dt>
            <dd className="mt-1 font-semibold text-[#3D2C33]">
              {categoria.proveedoresActivos ?? 0}{' '}
              {(categoria.proveedoresActivos ?? 0) === 1 ? 'proveedor activo' : 'proveedores activos'}
            </dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-sm text-[#6B5A64]">Descripción</dt>
            <dd className="mt-1 font-semibold leading-relaxed text-[#3D2C33]">
              {categoria.descripcion}
            </dd>
          </div>
        </dl>

        <div className="flex justify-end border-t border-[#F4D4E0] pt-4">
          <button
            type="button"
            onClick={onClose}
            className={`rounded-[10px] border border-[#F4D4E0] bg-white px-5 py-2 text-sm font-semibold text-[#3D2C33] hover:bg-[#FDF6F8] ${focus}`}
          >
            Cerrar
          </button>
        </div>
      </div>
    </Modal>
  )
}