import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-md navbar-custom">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Klein Alex
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Főoldal
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/services">
                Szolgáltatások
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                Rólam
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/rating">
                Értékelések
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Kapcsolat
              </Link>
            </li>
          </ul>
          
          <div className="d-flex">
            <a href="tel:+36305718139" className="btn btn-modern-success">
              📞 <span className="d-none d-sm-inline">Hívjon most</span><span className="d-sm-none">Hívás</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
