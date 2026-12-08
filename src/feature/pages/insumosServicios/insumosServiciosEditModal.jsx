import Modal from '../../../routers/utils/modal'
import InsumosServiciosForm from './insumosServiciosForm'

export const InsumosServiciosEditModal = ({
  registro,
  citasDisponibles,
  productosDisponibles,
  onClose,
  onSaved,
}) => {
  const citasParaEditar = citasDisponibles.some(
    (cita) => cita.id === registro.citaId
  )
    ? citasDisponibles
    : [...citasDisponibles, registro.cita]

  return (
    <Modal
      title="Editar insumos de la cita"
      onClose={onClose}
    >
      <InsumosServiciosForm
        citasDisponibles={citasParaEditar}
        productosDisponibles={productosDisponibles}
        registroInicial={registro}
        onCancel={onClose}
        onSaved={onSaved}
      />
    </Modal>
  )
}