
function Footer() {
  return (
       <footer>
    <div className="footer-inner">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="#" className="nav-logo" >
            <div className="nav-logo-icon">🍽</div>
            La Casa del Sabor
          </a>
          <p>Una experiencia gastronómica única donde la tradición se encuentra con la innovación culinaria desde 2008.</p>
        </div>
        <div>
          <p className="footer-col-title">Navegar</p>
          <ul className="footer-links">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#menu">Menú</a></li>
            <li><a href="#nosotros">Nosotros</a></li>
            <li><a href="#reservar">Reservar</a></li>
          </ul>
        </div>
        <div>
          <p className="footer-col-title">Horario</p>
          <ul className="footer-links">
            <li><a href="#">Lun–Vie: 13–23h</a></li>
            <li><a href="#">Sábado: 12–00h</a></li>
            <li><a href="#">Domingo: 12–22h</a></li>
          </ul>
        </div>
        <div>
          <p className="footer-col-title">Contacto</p>
          <ul className="footer-links">
            <li><a href="#">+34 912 345 678</a></li>
            <li><a href="#">reservas@lacasadelsabor.com</a></li>
            <li><a href="#">Gran Vía 45, Madrid</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">© 2025 La Casa del Sabor. Todos los derechos reservados.</span>
        <div className="footer-socials">
          <a href="#" className="social-link">IG</a>
          <a href="#" className="social-link">FB</a>
          <a href="#" className="social-link">TW</a>
        </div>
      </div>
    </div>
  </footer>
  )
}

export default Footer