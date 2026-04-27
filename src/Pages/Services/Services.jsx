import ServiceCard from '../../Components/ServiceCard/ServiceCard'
import './Services.css'

const servicios = [
  { id: 1, titulo: 'Suscripción Premium', descripcion: 'Acceso ilimitado a todos los juegos', precio: 29 },
  { id: 2, titulo: 'Asesoría Personalizada', descripcion: 'Te ayudamos a elegir los mejores juegos', precio: 49 },
  { id: 3, titulo: 'Soporte 24/7', descripcion: 'Atención al cliente las 24 horas', precio: 19 },
]

function Services() {
  const handleContratar = (servicio) => {
    alert(`Contratando: ${servicio.titulo}`)
  }

  return (
    <div className="services">
      <h1>🎯 Nuestros Servicios</h1>
      <div className="services-grid">
        {servicios.map(serv => (
          <ServiceCard
            key={serv.id}
            titulo={serv.titulo}
            descripcion={serv.descripcion}
            precio={serv.precio}
            onClick={() => handleContratar(serv)}
          />
        ))}
      </div>
    </div>
  )
}

export default Services