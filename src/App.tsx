import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Home from './Components/Home';
import Services from './Components/Services';
import AboutUs from './Components/AboutUs';
import Rating from './Components/Rating';
import Contact from './Components/Contact';
import Pricing from './Components/Pricing';
import ThemeToggle from './Components/ThemeToggle';
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <div className="theme-toggle-container">
            <ThemeToggle />
          </div>
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/rating" element={<Rating />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/arajanlat" element={<Pricing />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App
