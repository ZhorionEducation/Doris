const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'

const IconClose = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

export const AsignacionDetailModal = ({ asignacion, empleado, servicio, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#3D2C33]/60 p-3 sm:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="asignacion-titulo"
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[#F4D4E0] bg-white text-[15px] text-[#3D2C33] shadow-xl"
      >
        <header className="flex items-start justify-between gap-3 border-b border-[#F4D4E0] p-4 md:p-6">
          <div>
            <p className="text-[13px] text-[#6B5A64]">
              Detalle de asignación N.º {asignacion.id}
            </p>
            <h2 id="asignacion-titulo" className="text-xl font-bold md:text-2xl">
              {empleado.nombre}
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
              <dt className="text-[13px] text-[#6B5A64]">Documento empleado</dt>
              <dd className="font-semibold">CC {asignacion.empleado_documento}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-[#6B5A64]">Servicio asignado</dt>
              <dd className="font-semibold">
                {servicio.nombre} ({asignacion.servicio_codigo})
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-[#6B5A64]">Turno / Agenda</dt>
              <dd className="font-semibold">{asignacion.turno}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-[#6B5A64]">Fecha de asignación</dt>
              <dd className="font-semibold">{asignacion.fecha_asignacion}</dd>
            </div>
          </dl>

          <hr className="border-0 border-t border-[#F4D4E0]" />

          <div>
            <span className="block text-[13px] text-[#6B5A64]">Estado de la asignación</span>
            <span
              className={`mt-1 inline-block rounded-md px-2.5 py-1 text-xs font-semibold ${
                asignacion.estado === 'Activo'
                  ? 'bg-[#E6F4EA] text-[#1E7E34]'
                  : 'bg-[#F3ECEF] text-[#6B5A64]'
              }`}
            >
              {asignacion.estado}
            </span>
          </div>

          <div>
            <span className="block text-[13px] text-[#6B5A64]">Observaciones</span>
            <p className="mt-1 whitespace-pre-line rounded-xl bg-[#FDF6F8] p-3 text-sm">
              {asignacion.observaciones || 'Ninguna observación registrada.'}
            </p>
          </div>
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