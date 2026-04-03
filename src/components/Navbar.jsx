import { useEffect } from "react";

function Navbar() {

  useEffect(() => {
    const navbar = document.getElementById('navbar');

    const handleScroll = () => {     
       navbar.classList.toggle('scrolled', window.scrollY > 50);
    }

    window.addEventListener('scroll', handleScroll);

  },[])


  return (
    <nav id="navbar">
      <a href="#" className="nav-logo">
        <div className="nav-logo-icon">🍽</div>
        La Casa del Sabor
      </a>
      <ul className="nav-links">
        <li>
          <a href="#home">Inicio</a>
        </li>
        <li>
          <a href="#menu">Menú</a>
        </li>
        <li>
          <a href="#about">Nosotros</a>
        </li>
        <li>
          <a href="#reservation">Contacto</a>
        </li>
      </ul>
      <button
        className="btn-reservar-nav"
      >
        Reservar
      </button>
    </nav>
  );
}

export default Navbar;
