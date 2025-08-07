import React from 'react';

const Rating: React.FC = () => {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12">
          <h2 className="text-center mb-5 hero-title">Ügyfélértékelések</h2>
        </div>
      </div>
      <div className="row g-4">
        <div className="col-lg-4 col-md-6 col-12">
          <div className="card card-modern">
            <div className="card-body p-4">
              <div className="d-flex align-items-center mb-3">
                <div className="text-warning" style={{fontSize: '1.2rem'}}>
                  ★★★★★
                </div>
                <span className="ms-2" style={{color: 'var(--medium-grey)'}}>5/5</span>
              </div>
              <p className="card-text" style={{color: 'var(--medium-grey)', fontStyle: 'italic'}}>
                "Alex professionális munkát végzett, pontosan időre készült el a weboldalunk. 
                A design modern és a funkcionalitás tökéletes. Csak ajánlani tudom!"
              </p>
              <footer className="blockquote-footer mt-3">
                <cite title="Source Title" style={{color: 'var(--charcoal)', fontWeight: '600'}}>Kovács János - ABC Kft.</cite>
              </footer>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-12">
          <div className="card card-modern">
            <div className="card-body p-4">
              <div className="d-flex align-items-center mb-3">
                <div className="text-warning" style={{fontSize: '1.2rem'}}>
                  ★★★★★
                </div>
                <span className="ms-2" style={{color: 'var(--medium-grey)'}}>5/5</span>
              </div>
              <p className="card-text" style={{color: 'var(--medium-grey)', fontStyle: 'italic'}}>
                "Kiváló kommunikáció és szakértelem! A weboldalunk minden eszközön 
                tökéletesen működik. Alex türelmes volt és minden kérésünket teljesítette."
              </p>
              <footer className="blockquote-footer mt-3">
                <cite title="Source Title" style={{color: 'var(--charcoal)', fontWeight: '600'}}>Nagy Mária - Virágbolt</cite>
              </footer>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-12">
          <div className="card card-modern">
            <div className="card-body p-4">
              <div className="d-flex align-items-center mb-3">
                <div className="text-warning" style={{fontSize: '1.2rem'}}>
                  ★★★★★
                </div>
                <span className="ms-2" style={{color: 'var(--medium-grey)'}}>5/5</span>
              </div>
              <p className="card-text" style={{color: 'var(--medium-grey)', fontStyle: 'italic'}}>
                "Gyors, megbízható és eredményes munkavégzés. Az új weboldal 
                segítségével jelentősen megnőtt az online forgalmunk."
              </p>
              <footer className="blockquote-footer mt-3">
                <cite title="Source Title" style={{color: 'var(--charcoal)', fontWeight: '600'}}>Szabó Péter - Étterem</cite>
              </footer>
            </div>
          </div>
        </div>
      </div>
      
      <div className="row mt-5">
        <div className="col-12">
          <div className="card card-modern">
            <div className="card-body p-4 text-center">
              <h4 className="mb-3" style={{color: 'var(--charcoal)', fontWeight: '600'}}>Elégedett ügyfelek statisztikái</h4>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <h2 style={{color: 'var(--charcoal)'}}>50+</h2>
                  <p style={{color: 'var(--medium-grey)'}}>Elkészült projekt</p>
                </div>
                <div className="col-md-4 mb-3">
                  <h2 style={{color: 'var(--charcoal)'}}>100%</h2>
                  <p style={{color: 'var(--medium-grey)'}}>Elégedett ügyfél</p>
                </div>
                <div className="col-md-4 mb-3">
                  <h2 style={{color: 'var(--charcoal)'}}>24/7</h2>
                  <p style={{color: 'var(--medium-grey)'}}>Támogatás</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rating;