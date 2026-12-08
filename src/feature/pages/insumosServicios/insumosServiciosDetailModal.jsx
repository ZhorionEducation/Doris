import Modal from '../../../routers/utils/modal'

const Dato = ({ etiqueta, children }) => (
  <div>
    <dt className="text-[13px] text-[#6B5A64]">{etiqueta}</dt>
    <dd className="font-semibold">{children}</dd>
  </div>
)

export const InsumosServiciosDetailModal = ({ registro, onClose }) => (
  <Modal title="Detalle de insumos de la cita" onClose={onClose}>
    <div className="space-y-5 p-4 text-[15px] text-[#3D2C33] md:p-6">
      <dl className="grid gap-4 sm:grid-cols-2">
        <Dato etiqueta="Cliente">{registro.cita.cliente}</Dato>
        <Dato etiqueta="Fecha">{registro.cita.fecha}</Dato>
        <Dato etiqueta="Hora">{registro.cita.horaInicio}</Dato>
        <Dato etiqueta="Servicio de la cita">{registro.cita.servicio}</Dato>
        <Dato etiqueta="Estado">
          {registro.activo ? 'Activo' : 'Inactivo'}
        </Dato>

        <div className="sm:col-span-2">
          <dt className="mb-1 text-[13px] text-[#6B5A64]">Productos e insumos</dt>
          <dd>
            <ul className="list-inside list-disc space-y-1">
              {registro.productos.map((producto) => (
                <li key={producto.productoId}>
                  {producto.nombre} · Cantidad: {producto.cantidad}
                </li>
              ))}
            </ul>
          </dd>
        </div>

        <div className="sm:col-span-2">
          <Dato etiqueta="Ficha técnica">
            {registro.fichaTecnica || 'Sin ficha técnica'}
          </Dato>
        </div>
      </dl>

      <div className="flex justify-end border-t border-[#F4D4E0] pt-4">
        <button
          type="button"
          onClick={onClose}
          className="min-h-11 rounded-[10px] border border-[#F4D4E0] bg-white px-5 text-sm font-semibold hover:bg-[#F4D4E0] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]"
        >
          Cerrar
        </button>
      </div>
    </div>
  </Modal>
)