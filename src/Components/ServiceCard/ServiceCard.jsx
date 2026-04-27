import Button from '../Button/Button'
import './ServiceCard.css'

function ServiceCard({ titulo, descripcion, precio, onClick }) {
  return (
    <div className="service-card">
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      <span className="precio">${precio}</span>
      <Button variant="primary" onClick={onClick}>
        Contratar
      </Button>
    </div>
  )
}

export default ServiceCard