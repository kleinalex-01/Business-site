import React from 'react';
import { useNavigate } from 'react-router-dom';

const Pricing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pricing-page">
      {/* Header */}
      <section className="pricing-header">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <h1 className="pricing-title">Árajánlat</h1>
              <p className="pricing-subtitle">
                Átlátható árazás, minőségi szolgáltatás
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pricing-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4 col-md-6 col-12">
              <div className="pricing-card">
                <div className="pricing-icon">🌐</div>
                <h3>Statikus Weboldal</h3>
                <div className="pricing-price">50.000 Ft</div>
                <div className="pricing-features">
                  <ul>
                    <li>✅ Reszponzív design</li>
                    <li>✅ Modern megjelenés</li>
                    <li>✅ SEO optimalizálás</li>
                    <li>✅ Gyors betöltés</li>
                    <li>✅ 5 aloldal</li>
                    <li>✅ Kapcsolati űrlap</li>
                    <li>✅ 1 év garancia</li>
                  </ul>
                </div>
                <div className="pricing-ideal">
                  <strong>Ideális:</strong> Kisvállalkozások, bemutatkozó oldalak
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-12">
              <div className="pricing-card featured">
                <div className="featured-badge">Népszerű</div>
                <div className="pricing-icon">⚡</div>
                <h3>Dinamikus Weboldal</h3>
                <div className="pricing-price">75.000 Ft</div>
                <div className="pricing-features">
                  <ul>
                    <li>✅ Minden statikus funkció</li>
                    <li>✅ Adatbázis integráció</li>
                    <li>✅ Admin felület</li>
                    <li>✅ Tartalom szerkesztés</li>
                    <li>✅ Felhasználói regisztráció</li>
                    <li>✅ Keresési funkciók</li>
                    <li>✅ Automatikus mentések</li>
                  </ul>
                </div>
                <div className="pricing-ideal">
                  <strong>Ideális:</strong> Webshopok, blogok, közösségi oldalak
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-12">
              <div className="pricing-card">
                <div className="pricing-icon">🚀</div>
                <h3>Egyedi Fejlesztés</h3>
                <div className="pricing-price">Egyedi ár</div>
                <div className="pricing-features">
                  <ul>
                    <li>✅ Teljesen egyedi funkciók</li>
                    <li>✅ API integrációk</li>
                    <li>✅ Komplex adatbázis</li>
                    <li>✅ Mobilalkalmazás</li>
                    <li>✅ Fizetési rendszerek</li>
                    <li>✅ Analitika dashboard</li>
                    <li>✅ Folyamatos támogatás</li>
                  </ul>
                </div>
                <div className="pricing-ideal">
                  <strong>Ideális:</strong> Nagyvállalatok, speciális igények
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="row mt-5">
            <div className="col-12">
              <div className="pricing-info">
                <h3>További információk</h3>
                <div className="row g-4">
                  <div className="col-md-6">
                    <div className="info-card">
                      <h4>🕒 Átfutási idő</h4>
                      <ul>
                        <li>Statikus oldal: 1-2 hét</li>
                        <li>Dinamikus oldal: 2-4 hét</li>
                        <li>Egyedi fejlesztés: egyeztetés szerint</li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="info-card">
                      <h4>💳 Fizetési feltételek</h4>
                      <ul>
                        <li>50% előleg projekt kezdéskor</li>
                        <li>50% kész projekt átadásakor</li>
                        <li>Bankkártya és átutalás elfogadva</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="row mt-5">
            <div className="col-12 text-center">
              <div className="pricing-cta">
                <h3>Kérdésed van?</h3>
                <p>Hívj fel telefonon, vagy térj vissza a főoldalra további információkért!</p>
                <div className="cta-buttons">
                  <a href="tel:+36305718139" className="btn-cta primary">
                    📞 Hívás most
                  </a>
                  <button 
                    className="btn-cta tertiary"
                    onClick={() => navigate('/')}
                  >
                    ← Vissza a főoldalra
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
