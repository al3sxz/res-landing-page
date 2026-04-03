import { stats } from "../data/stats";

function About() {
  return (
    <section id="about">
      <div className="section about-grid">
        <div className="about-img ">
          <div className="about-img-frame">🍷</div>
          <div className="about-img-accent"></div>
        </div>
        <div className="about-content">
          <p className="section-tag">Nuestra Historia</p>
          <h2 className="section-title">
            Pasión por la <em>gastronomía</em> auténtica
          </h2>
          <p className="section-body">
            Fundada en 2008, La Casa del Sabor nació del sueño de traer a la
            mesa los sabores más auténticos de nuestra tierra. Cada plato es una
            obra de arte que nuestro chef ejecutivo prepara con ingredientes
            locales seleccionados diariamente.
          </p>
          <div className="about-stat-row">
            {stats.map((stat) => (
              <div className="stat" key={stat.id}>
                <div className="stat-num">{stat.num}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
