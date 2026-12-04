const Svg = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
    aria-hidden="true"
  >
    {children}
  </svg>
)

const IconoVer = () => (
  <Svg>
    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </Svg>
)

const IconoEditar = () => (
  <Svg>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
  </Svg>
)

const IconoDesactivar = () => (
  <Svg>
    <path d="M18.36 6.64a9 9 0 1 1-12.72 0" />
    <path d="M12 2v10" />
  </Svg>
)

export const AccionesIconos = ({
  active,
  label,
  onView,
  onEdit,
  onDeactivate,
  mobile = false,
}) => {
  const buttonSize = mobile ? 'h-11 w-11' : 'h-10 w-10'
  const buttonStyle =
    `grid ${buttonSize} place-items-center rounded-[10px] border border-[#F4D4E0] bg-white text-[#3D2C33] hover:bg-[#F4D4E0] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#6B4FA8]`

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={onView}
        title={`Ver ${label}`}
        aria-label={`Ver ${label}`}
        className={buttonStyle}
      >
        <IconoVer />
      </button>

      <button
        type="button"
        onClick={onEdit}
        title={`Editar ${label}`}
        aria-label={`Editar ${label}`}
        className={buttonStyle}
      >
        <IconoEditar />
      </button>

      {active && onDeactivate && (
        <button
          type="button"
          onClick={onDeactivate}
          title={`Desactivar ${label}`}
          aria-label={`Desactivar ${label}`}
          className={`${buttonStyle} !text-[#B3261E]`}
        >
          <IconoDesactivar />
        </button>
      )}
    </div>
  )
}