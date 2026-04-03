import { features } from "../data/features";

function Hero() {
  return (
    <section className="hero">
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>
      <div className="deco-circle deco-circle-1"></div>
      <div className="deco-circle deco-circle-2"></div>

      <div className="hero-divider">
        <div className="hero-divider-line"></div>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11 3H9V13.1C7.3 13.6 6 15.1 6 17C6 19.2 7.8 21 10 21C12.2 21 14 19.2 14 17C14 15.1 12.7 13.6 11 13.1V3M15 3V7H17V3H19V7.5C19 9.1 17.9 10.4 16.5 10.8V21H14.5V10.8C13.1 10.4 12 9.1 12 7.5V3H15Z" />
        </svg>
        <div className="hero-divider-line"></div>
      </div>

      <h1 className="hero-title">
        <span className="line1">Sabores que</span>
        <span className="line2">Conquistan</span>
      </h1>
      <p className="hero-sub">
        Una experiencia gastronómica única donde la{" "}
        <strong>tradición se encuentra</strong> con la innovación culinaria
      </p>

      <div className="hero-btns">
        <a href="#reservar" className="btn-primary">
          Reservar Mesa
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
        <a href="#menu" className="btn-secondary">
          Ver Menú
        </a>
      </div>

      <div className="features">
        {
          features.map(feature => (
        <div className="feature-item" key={feature.id}>
          <div className="feature-icon">
            {feature.svg}
          </div>
          <span className="feature-label">{ feature.name }</span>
        </div>
          )) 
        }

      </div>
    </section>
  );
}

export default Hero;
