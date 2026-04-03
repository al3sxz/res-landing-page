function Reservation() {

const handleSubmit = (e) => {
  e.preventDefault()
  alert("This page is only a prototype.")
}

  return (
    <section id="reservation" >
      <div className="reservation-section">
        <div className="reservation-grid">
          <div>
            <p className="section-tag reveal">Reservas</p>
            <h2 className="section-title ">
              Reserve su <em>mesa</em> ahora
            </h2>
            <p
              className="section-body "
            >
              Garantice su lugar en nuestra mesa y disfrute de una experiencia
              culinaria inigualable. Para grupos mayores de 10 personas,
              contáctenos directamente.
            </p>
            <div className="reservation-info">
              <div className="info-block">
                <h4 className="info-block-title">Horario de Atención</h4>
                <div className="hours-grid">
                  <div className="hour-row">
                    <span>Lun – Vie</span>
                    <span>13:00 – 23:00</span>
                  </div>
                  <div className="hour-row">
                    <span>Sábado</span>
                    <span>12:00 – 00:00</span>
                  </div>
                  <div className="hour-row">
                    <span>Domingo</span>
                    <span>12:00 – 22:00</span>
                  </div>
                </div>
              </div>
              <div className="info-block">
                <h4 className="info-block-title">Contacto Directo</h4>
                <p className="info-block-text">
                  +34 912 345 678
                  <br />
                  reservas@lacasadelsabor.com
                  <br />
                  Calle Gran Vía 45, Madrid
                </p>
              </div>
            </div>
          </div>

          <form
            className="reservation-form "
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Nombre</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Tu nombre"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Teléfono</label>
                <input type="tel" className="form-input" placeholder="+34 600..." />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Correo electrónico</label>
              <input
                type="email"
                className="form-input"
                placeholder="tu@email.com"
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Fecha</label>
                <input type="date" className="form-input" required />
              </div>
              <div className="form-group">
                <label className="form-label">Hora</label>
                <select className="form-select">
                  <option>13:00</option>
                  <option>13:30</option>
                  <option>14:00</option>
                  <option>14:30</option>
                  <option>20:00</option>
                  <option>20:30</option>
                  <option>21:00</option>
                  <option>21:30</option>
                  <option>22:00</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Número de personas</label>
              <select className="form-select">
                <option>1 persona</option>
                <option>2 personas</option>
                <option>3 personas</option>
                <option>4 personas</option>
                <option>5-6 personas</option>
                <option>7-10 personas</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Ocasión especial (opcional)</label>
              <input
                type="text"
                className="form-input"
                placeholder="Cumpleaños, aniversario..."
              />
            </div>
            <button type="submit" className="btn-submit">
              Confirmar Reserva
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Reservation;
