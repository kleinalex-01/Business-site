import React, { useState, useEffect, useMemo } from 'react';

const Home: React.FC = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const textArray = useMemo(() => [
    'Weboldalakat készítek',
    'Modern oldalakat fejlesztek',
    'Online megjelenést biztosítok'
  ], []);

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const message = formData.get('message') as string;
    
    // Construct mailto link
    const subject = `Weboldal megrendelés - ${name}`;
    const body = `Név: ${name}
Email: ${email}
Telefon: ${phone || 'Nincs megadva'}

Üzenet:
${message}`;
    
    const mailtoLink = `mailto:kleinalex215@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
    
    // Reset form
    form.reset();
  };

  useEffect(() => {
    const handleType = () => {
      const current = loopNum % textArray.length;
      const fullText = textArray[current];

      setDisplayedText(
        isDeleting
          ? fullText.substring(0, displayedText.length - 1)
          : fullText.substring(0, displayedText.length + 1)
      );

      setTypingSpeed(isDeleting ? 75 : 150);

      if (!isDeleting && displayedText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, loopNum, typingSpeed, textArray]);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="grid-pattern"></div>
        </div>
        <div className="container-fluid">
          <div className="row vh-100 align-items-start justify-content-center">
            <div className="col-12">
              <div className="hero-content">
                <p className="greeting">Szia! Klein Alex vagyok 👋</p>
                <h1 className="main-title">
                  <span className="typing-text">{displayedText}</span>
                  <span className="cursor">|</span>
                  <br />
                  vállalkozások számára
                </h1>
                <p className="description">
                  Modern, reszponzív és felhasználóbarát weboldalakat fejlesztek, 
                  amelyek segítik vállalkozásod online növekedését.
                </p>
                <div className="scroll-down-container">
                  <button 
                    className="scroll-down-btn"
                    onClick={() => {
                      document.querySelector('.portfolio-section')?.scrollIntoView({ 
                        behavior: 'smooth' 
                      });
                    }}
                    aria-label="Scroll to portfolio"
                  >
                    <span className="scroll-text">Kész oldalak megtekintése</span>
                    <div className="scroll-arrow">
                      <span>↓</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="portfolio-section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h2 className="portfolio-title">Kész weboldalak</h2>
              <p className="portfolio-subtitle">Amik csak rád várnak</p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-lg-4 col-md-6 col-12">
              <div className="portfolio-item">
                <div className="portfolio-image">
                  <div className="portfolio-preview">
                    {/* Watchlist App Preview */}
                    <div className="preview-browser">
                      <div className="browser-header">
                        <div className="browser-dots">
                          <span></span><span></span><span></span>
                        </div>
                        <div className="browser-url">alex-watchlist.netlify.app</div>
                      </div>
                      <div className="browser-content">
                        <div className="preview-nav watchlist">
                          <div className="nav-logo">📺 WATCHLIST</div>
                          <div className="nav-search"></div>
                        </div>
                        <div className="preview-watchlist">
                          <div className="watchlist-header"></div>
                          <div className="movie-grid">
                            <div className="movie-card">
                              <div className="movie-poster"></div>
                              <div className="movie-info">
                                <div className="movie-title"></div>
                                <div className="movie-rating">⭐⭐⭐⭐⭐</div>
                              </div>
                            </div>
                            <div className="movie-card">
                              <div className="movie-poster"></div>
                              <div className="movie-info">
                                <div className="movie-title"></div>
                                <div className="movie-rating">⭐⭐⭐⭐</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="portfolio-info">
                  <h4>Watchlist App</h4>
                  <p>Film és sorozat követő alkalmazás értékelésekkel és keresési funkcióval</p>
                  <span className="portfolio-tech">React • JavaScript • API</span>
                  <a href="https://alex-watchlist.netlify.app" target="_blank" rel="noopener noreferrer" className="portfolio-link">
                    Megtekintés →
                  </a>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 col-12">
              <div className="portfolio-item">
                <div className="portfolio-image">
                  <div className="portfolio-preview">
                    {/* Tenzies Game Preview */}
                    <div className="preview-browser">
                      <div className="browser-header">
                        <div className="browser-dots">
                          <span></span><span></span><span></span>
                        </div>
                        <div className="browser-url">alex-tenzie.netlify.app</div>
                      </div>
                      <div className="browser-content">
                        <div className="preview-nav tenzie">
                          <div className="nav-logo">🎲 TENZIES</div>
                          <div className="nav-score">Score: 0</div>
                        </div>
                        <div className="preview-game">
                          <div className="game-title"></div>
                          <div className="dice-grid">
                            <div className="dice active">⚀</div>
                            <div className="dice">⚁</div>
                            <div className="dice active">⚀</div>
                            <div className="dice">⚂</div>
                            <div className="dice">⚃</div>
                            <div className="dice active">⚀</div>
                            <div className="dice">⚄</div>
                            <div className="dice">⚅</div>
                          </div>
                          <div className="game-button"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="portfolio-info">
                  <h4>Tenzies Játék</h4>
                  <p>Interaktív kockajáték React-tel, pontszám követéssel</p>
                  <span className="portfolio-tech">React • JavaScript • CSS</span>
                  <a href="https://alex-tenzie.netlify.app" target="_blank" rel="noopener noreferrer" className="portfolio-link">
                    Megtekintés →
                  </a>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 col-12">
              <div className="portfolio-item">
                <div className="portfolio-image">
                  <div className="portfolio-preview">
                    {/* Lead Tracker Preview */}
                    <div className="preview-browser">
                      <div className="browser-header">
                        <div className="browser-dots">
                          <span></span><span></span><span></span>
                        </div>
                        <div className="browser-url">alex-lead-tracker.netlify.app</div>
                      </div>
                      <div className="browser-content">
                        <div className="preview-nav tracker">
                          <div className="nav-logo">📊 LEAD TRACKER</div>
                          <div className="nav-add">+ Add</div>
                        </div>
                        <div className="preview-tracker">
                          <div className="tracker-header"></div>
                          <div className="leads-list">
                            <div className="lead-item">
                              <div className="lead-info">
                                <div className="lead-name"></div>
                                <div className="lead-url"></div>
                              </div>
                              <div className="lead-status">🟢</div>
                            </div>
                            <div className="lead-item">
                              <div className="lead-info">
                                <div className="lead-name"></div>
                                <div className="lead-url"></div>
                              </div>
                              <div className="lead-status">🟡</div>
                            </div>
                            <div className="lead-item">
                              <div className="lead-info">
                                <div className="lead-name"></div>
                                <div className="lead-url"></div>
                              </div>
                              <div className="lead-status">🟢</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="portfolio-info">
                  <h4>Lead Tracker</h4>
                  <p>Ügyfélkapcsolatok követésére szolgáló alkalmazás adatmentéssel</p>
                  <span className="portfolio-tech">JavaScript • LocalStorage • CSS</span>
                  <a href="https://alex-lead-tracker.netlify.app" target="_blank" rel="noopener noreferrer" className="portfolio-link">
                    Megtekintés →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <h2 className="contact-title">Lépj kapcsolatba velem</h2>
              <p className="contact-subtitle">
                Van egy projekt ötleted? Beszéljük meg együtt!
              </p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-lg-6 col-12">
              <div className="contact-info">
                <h3>Elérhetőségeim</h3>
                <div className="contact-item">
                  <div className="contact-icon">📞</div>
                  <div className="contact-details">
                    <strong>Telefon</strong>
                    <a href="tel:+36305718139">+36 30 571 8139</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📧</div>
                  <div className="contact-details">
                    <strong>Email</strong>
                    <a href="mailto:kleinalex215@gmail.com">kleinalex215@gmail.com</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">👤</div>
                  <div className="contact-details">
                    <strong>Facebook</strong>
                    <a href="https://facebook.com/klein.alex" target="_blank" rel="noopener noreferrer">Klein Alex</a>
                  </div>
                </div>
                <div className="contact-cta">
                  <a href="/arajanlat" className="btn-quote">
                    💰 Árajánlat kérése
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-12">
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <h3>Üzenet küldése</h3>
                <div className="form-group">
                  <label htmlFor="name">Név *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    className="form-control"
                    placeholder="Teljes neved"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email cím *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    className="form-control"
                    placeholder="email@example.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Telefonszám</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    className="form-control"
                    placeholder="+36 30 123 4567"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Üzenet *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required 
                    className="form-control"
                    rows={5}
                    placeholder="Írd le a projekt részleteit..."
                  ></textarea>
                </div>
                <button type="submit" className="btn-submit">
                  📨 Üzenet küldése
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
