import ContactForm from '../../Components/ContactForm/ContactForm'
import './Contact.css'

function Contact() {
  return (
    <div className="contact">
      <h1>📞 Contáctanos</h1>
      <div className="contact-container">
        <div className="contact-info">
          <h3>Información de contacto</h3>
          <p>📍 Av. Los Videojuegos 123, Santiago</p>
          <p>📧 contacto@gamezone.com</p>
          <p>📱 +56 9 1234 5678</p>
          <p>🕒 Lun-Vie: 9:00 - 18:00</p>
        </div>
        <ContactForm />
      </div>
    </div>
  )
}

export default Contact