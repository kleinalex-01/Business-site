import React from 'react';

const Services: React.FC = () => {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12">
          <h2 className="text-center mb-5 hero-title">Szolgáltatásaim</h2>
        </div>
      </div>
      <div className="row g-4">
        <div className="col-lg-4 col-md-6 col-12">
          <div className="card card-modern h-100">
            <div className="card-body text-center p-4">
              <div className="mb-3">
                <div style={{fontSize: '3rem', color: 'var(--medium-grey)'}}>🌐</div>
              </div>
              <h5 className="card-title" style={{color: 'var(--charcoal)', fontWeight: '600'}}>Weboldal Fejlesztés</h5>
              <p className="card-text" style={{color: 'var(--medium-grey)'}}>
                Modern, reszponzív weboldalak készítése HTML, CSS, JavaScript és React technológiákkal. 
                Minden eszközön tökéletesen működő megoldások.
              </p>
              <a href="#" className="btn btn-modern-primary">Részletek</a>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-12">
          <div className="card card-modern h-100">
            <div className="card-body text-center p-4">
              <div className="mb-3">
                <div style={{fontSize: '3rem', color: 'var(--medium-grey)'}}>⚙️</div>
              </div>
              <h5 className="card-title" style={{color: 'var(--charcoal)', fontWeight: '600'}}>Webalkalmazások</h5>
              <p className="card-text" style={{color: 'var(--medium-grey)'}}>
                Interaktív webalkalmazások fejlesztése React és Node.js használatával. 
                Felhasználóbarát és hatékony megoldások vállalkozások számára.
              </p>
              <a href="#" className="btn btn-modern-primary">Részletek</a>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-12">
          <div className="card card-modern h-100">
            <div className="card-body text-center p-4">
              <div className="mb-3">
                <div style={{fontSize: '3rem', color: 'var(--medium-grey)'}}>�</div>
              </div>
              <h5 className="card-title" style={{color: 'var(--charcoal)', fontWeight: '600'}}>Karbantartás & Támogatás</h5>
              <p className="card-text" style={{color: 'var(--medium-grey)'}}>
                Folyamatos technikai támogatás és karbantartás. 
                Weboldala mindig naprakész és biztonságosan működik.
              </p>
              <a href="#" className="btn btn-modern-primary">Részletek</a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="row mt-5">
        <div className="col-12">
          <div className="card card-modern">
            <div className="card-body p-4 text-center">
              <h4 className="mb-3" style={{color: 'var(--charcoal)', fontWeight: '600'}}>Technológiai Készségeim</h4>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <span className="badge bg-secondary p-2" style={{fontSize: '1rem'}}>HTML</span>
                <span className="badge bg-secondary p-2" style={{fontSize: '1rem'}}>CSS</span>
                <span className="badge bg-secondary p-2" style={{fontSize: '1rem'}}>JavaScript</span>
                <span className="badge bg-secondary p-2" style={{fontSize: '1rem'}}>React</span>
                <span className="badge bg-secondary p-2" style={{fontSize: '1rem'}}>Node.js</span>
                <span className="badge bg-secondary p-2" style={{fontSize: '1rem'}}>TypeScript</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;