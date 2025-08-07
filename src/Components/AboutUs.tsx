import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-lg-8 col-12 mx-auto">
          <h2 className="text-center mb-4 hero-title">Rólam</h2>
          <p className="lead text-center hero-subtitle">
            Klein Alex vagyok, webfejlesztő, aki szenvedéllyel készít gyönyörű és funkcionális weboldalakat. 
            Specializálódtam a reszponzív és felhasználóbarát webalkalmazások készítésére, 
            amelyek segítik a vállalkozások online növekedését.
          </p>
          <div className="row mt-5 g-4">
            <div className="col-md-6 col-12">
              <div className="card card-modern h-100">
                <div className="card-body p-4">
                  <div className="text-center mb-3">
                    <div style={{fontSize: '2.5rem', color: 'var(--medium-grey)'}}>🎯</div>
                  </div>
                  <h4 style={{color: 'var(--charcoal)', fontWeight: '600'}}>Küldetésem</h4>
                  <p style={{color: 'var(--medium-grey)'}}>
                    Olyan weboldalakat és alkalmazásokat fejlesztek, amelyek nemcsak szépek, 
                    hanem gyakorlatiak is. Célom, hogy ügyfeleimnek olyan digitális megoldásokat 
                    nyújtsak, amelyek valóban segítik vállalkozásuk növekedését.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-12">
              <div className="card card-modern h-100">
                <div className="card-body p-4">
                  <div className="text-center mb-3">
                    <div style={{fontSize: '2.5rem', color: 'var(--medium-grey)'}}>�</div>
                  </div>
                  <h4 style={{color: 'var(--charcoal)', fontWeight: '600'}}>Víziom</h4>
                  <p style={{color: 'var(--medium-grey)'}}>
                    A legmodernebb technológiák felhasználásával olyan weboldalakat készíteni, 
                    amelyek kiválóan teljesítenek minden eszközön, és segítik ügyfeleimet 
                    abban, hogy kiemelkedjenek a digitális térben.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="row mt-4">
            <div className="col-12">
              <div className="card card-modern">
                <div className="card-body p-4 text-center">
                  <h4 className="mb-3" style={{color: 'var(--charcoal)', fontWeight: '600'}}>Miért válasszon engem?</h4>
                  <div className="row">
                    <div className="col-md-4 mb-3">
                      <h6 style={{color: 'var(--dark-grey)'}}>🎨 Modern Design</h6>
                      <p style={{color: 'var(--medium-grey)', fontSize: '0.9rem'}}>
                        Minden projekt egyedi, modern és felhasználóbarát design-nal készül
                      </p>
                    </div>
                    <div className="col-md-4 mb-3">
                      <h6 style={{color: 'var(--dark-grey)'}}>📱 Reszponzív</h6>
                      <p style={{color: 'var(--medium-grey)', fontSize: '0.9rem'}}>
                        Minden weboldal tökéletesen működik mobil, tablet és desktop eszközökön
                      </p>
                    </div>
                    <div className="col-md-4 mb-3">
                      <h6 style={{color: 'var(--dark-grey)'}}>⚡ Gyors betöltés</h6>
                      <p style={{color: 'var(--medium-grey)', fontSize: '0.9rem'}}>
                        Optimalizált kód és modern technológiák a legjobb teljesítményért
                      </p>
                    </div>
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

export default AboutUs;