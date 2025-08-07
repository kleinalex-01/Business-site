import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12">
          <h2 className="text-center mb-5 hero-title">Kapcsolat</h2>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-10 col-12 mx-auto">
          <div className="row g-4">
            <div className="col-md-6 col-12">
              <div className="card card-modern">
                <div className="card-body p-4">
                  <h5 className="card-title mb-4" style={{color: 'var(--charcoal)', fontWeight: '600'}}>Üzenet küldése</h5>
                  <form>
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label" style={{color: 'var(--dark-grey)', fontWeight: '500'}}>Név</label>
                      <input type="text" className="form-control" id="name" required style={{border: '2px solid var(--light-grey)', borderRadius: '8px'}} />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label" style={{color: 'var(--dark-grey)', fontWeight: '500'}}>E-mail cím</label>
                      <input type="email" className="form-control" id="email" required style={{border: '2px solid var(--light-grey)', borderRadius: '8px'}} />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="message" className="form-label" style={{color: 'var(--dark-grey)', fontWeight: '500'}}>Üzenet</label>
                      <textarea className="form-control" id="message" rows={4} required style={{border: '2px solid var(--light-grey)', borderRadius: '8px'}} placeholder="Írja le projektjét részletesen..."></textarea>
                    </div>
                    <button type="submit" className="btn btn-modern-primary w-100">Üzenet küldése</button>
                  </form>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-12">
              <div className="card card-modern">
                <div className="card-body p-4">
                  <h5 className="card-title mb-4" style={{color: 'var(--charcoal)', fontWeight: '600'}}>Kapcsolati információ</h5>
                  <div className="mb-4">
                    <strong style={{color: 'var(--dark-grey)'}}>Telefon:</strong>
                    <br />
                    <a href="tel:+36305718139" className="btn btn-modern-success mt-2 w-100">
                      📞 Hívjon most: +36 30 571 8139
                    </a>
                  </div>
                  <div className="mb-3">
                    <strong style={{color: 'var(--dark-grey)'}}>E-mail:</strong>
                    <br />
                    <a href="mailto:kleinalex215@gmail.com" style={{color: 'var(--medium-grey)', textDecoration: 'none'}}>kleinalex215@gmail.com</a>
                  </div>
                  <div className="mb-3">
                    <strong style={{color: 'var(--dark-grey)'}}>Facebook:</strong>
                    <br />
                    <a href="https://www.facebook.com/alex.klein.9250595/" target="_blank" rel="noopener noreferrer" style={{color: 'var(--medium-grey)', textDecoration: 'none'}}>
                      facebook.com/alex.klein.9250595
                    </a>
                  </div>
                  <div className="mb-3">
                    <strong style={{color: 'var(--dark-grey)'}}>Munkaidő:</strong>
                    <br />
                    <span style={{color: 'var(--medium-grey)'}}>
                      Hétfő - Péntek: 9:00 - 18:00<br />
                      Szombat: 10:00 - 16:00<br />
                      Vasárnap: Zárva
                    </span>
                  </div>
                  <div className="mb-3">
                    <strong style={{color: 'var(--dark-grey)'}}>Gyors válasz:</strong>
                    <br />
                    <span style={{color: 'var(--medium-grey)'}}>
                      Általában 24 órán belül válaszolok minden megkeresésre
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;