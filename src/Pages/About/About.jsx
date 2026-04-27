import Button from '../../Components/Button/Button'
import './About.css'

function About() {
  return (
    <div className="about">
      <h1>🎮 Sobre GameZone</h1>
      <p>
        Somos una comunidad apasionada por los videojuegos, fundada en 2024 con la misión
        de conectar a jugadores de todo el mundo.
      </p>
      <p>
        En GameZone encontrarás reseñas, noticias y los mejores precios en videojuegos
        para PC, PlayStation, Xbox y Nintendo Switch.
      </p>
      <Button variant="primary">Únete a la comunidad</Button>
    </div>
  )
}

export default About