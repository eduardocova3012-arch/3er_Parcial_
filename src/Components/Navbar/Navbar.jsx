import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo">🎮 GameZone</Link>
        
        <button className="menu-boton" onClick={() => setMenuAbierto(!menuAbierto)}>
          ☰
        </button>

        <div className={`menu-enlaces ${menuAbierto ? 'abierto' : ''}`}>
          <Link to="/" onClick={() => setMenuAbierto(false)}>Inicio</Link>
          <Link to="/about" onClick={() => setMenuAbierto(false)}>Nosotros</Link>
          <Link to="/services" onClick={() => setMenuAbierto(false)}>Servicios</Link>
          <Link to="/gallery" onClick={() => setMenuAbierto(false)}>Galería</Link>
          <Link to="/contact" onClick={() => setMenuAbierto(false)}>Contacto</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar