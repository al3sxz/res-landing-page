import { cards } from "../data/cards";

function Menu() {
  return (
    <section className="menu-section" id="menu">
      <div className="menu-inner">
        <div className="menu-header">
          <div>
            <p className="section-tag ">Nuestra Carta</p>
            <h2 className="section-title">
              Los platos <em>más amados</em>
            </h2>
          </div>
          <a
            href="#"
            className="btn-secondary "
          >
            Ver carta completa
          </a>
        </div>
        <div className="menu-cards">

          {
            cards.map(card => (
         <div className="menu-card " key={card.id}>
            <div className="menu-card-tag">{ card.tag }</div>
            <h3 className="menu-card-title">{ card.title }</h3>
            <p className="menu-card-desc">
               { card.description }
            </p>
            <span className="menu-card-price">${ card.price }</span>
          </div>
            ))
          }

        </div>
      </div>
    </section>
  );
}

export default Menu;
