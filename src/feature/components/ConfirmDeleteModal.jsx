const focus = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]'

const IconTrashAlert = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
    <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
    <path d="M10 11v6M14 11v6" />
  </svg>
)

const IconClose = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

export const ConfirmDeleteModal = ({
  titulo = 'Confirmar eliminación',
  mensaje,
  nombreElemento,
  textoConfirmar = 'Sí, eliminar',
  onCancel,
  onConfirm,
}) => {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#3D2C33]/60 p-3 sm:p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-delete-title"
        aria-describedby="confirm-delete-desc"
        className="w-full max-w-md overflow-hidden rounded-2xl border border-[#F4D4E0] bg-white text-[15px] text-[#3D2C33] shadow-xl"
      >
        <header className="flex items-start justify-between gap-3 border-b border-[#F4D4E0] p-4 md:p-6">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#FDF2F4] text-[#B3261E]">
              <IconTrashAlert />
            </span>
            <div>
              <p className="text-[13px] text-[#6B5A64]">Acción irreversible</p>
              <h2 id="confirm-delete-title" className="text-lg font-bold md:text-xl">
                {titulo}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Cerrar"
            title="Cerrar"
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-[#F4D4E0] bg-white hover:bg-[#F4D4E0] ${focus}`}
          >
            <IconClose />
          </button>
        </header>

        <div id="confirm-delete-desc" className="space-y-2 p-4 md:p-6">
          <p className="text-[#3D2C33]">
            {mensaje || '¿De verdad deseas eliminar este registro? Esta acción no se puede deshacer.'}
          </p>
          {nombreElemento && (
            <p className="rounded-xl border border-[#F4D4E0] bg-[#FDF6F8] px-3.5 py-2.5 text-sm font-semibold text-[#3D2C33]">
              {nombreElemento}
            </p>
          )}
        </div>

        <footer className="flex flex-col-reverse gap-3 border-t border-[#F4D4E0] p-4 sm:flex-row sm:justify-end md:p-6">
          <button
            type="button"
            onClick={onCancel}
            className={`min-h-11 rounded-[10px] border border-[#F4D4E0] bg-white px-5 text-sm font-semibold hover:bg-[#F4D4E0] ${focus}`}
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-11 rounded-[10px] bg-[#B3261E] px-5 text-sm font-semibold text-white hover:brightness-90 ${focus}`}
          >
            {textoConfirmar}
          </button>
        </footer>
      </div>
    </div>
  )
}