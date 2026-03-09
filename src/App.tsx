import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import GeoLanding from './components/GeoLanding';
import Standards from './components/Standards';
import ProjectCaseStudy from './components/ProjectCaseStudy';
import './App.css';

const Home: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const [activeMethod, setActiveMethod] = useState(0);
  const [finishLevel, setFinishLevel] = useState(5);

  const finishImages = {
    3: 'https://images.unsplash.com/photo-1541888941259-771f69b20117?auto=format&fit=crop&q=80', // ROUGH
    4: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80', // INTERMEDIATE
    5: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80'  // ELITE
  };

  const methodStages = [
    { title: "Structural Prep", details: "Framing inspection, seam alignment, moisture assessment." },
    { title: "Precision Hanging", details: "Sheet orientation, load distribution, structural fastening." },
    { title: "Level 5 Finishing", details: "Skim coating, sanding tolerances, lighting simulation." },
    { title: "Architectural Reveal", details: "Final inspection under directional lighting." }
  ];

  return (
    <div className="discovery-engine">
      <nav className="navbar">
        <Link to="/" className="logo gold-text">ROCHA DRYWALL</Link>
        <div className="nav-links">
          <a href="#method">The Method</a>
          <a href="#test">Lighting Test</a>
          <a href="#portal">Resources</a>
          <a href="#contact" className="premium-btn">Request Consult</a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title animate-fade-in">
            The Invisible Foundation of <span className="gold-text">Luxury</span>
          </h1>
          <p className="hero-subtext">
            Engineering perfection for California’s most elite interiors.
            Bakersfield. Ventura. Los Angeles. We are the choice of high-end builders.
          </p>
          <div className="hero-actions">
            <button className="premium-btn">Download Technical Specs</button>
            <Link to="/project/ventura-hills" className="outline-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>View Project Ledger</Link>
          </div>
        </div>
      </header>

      <section className="metrics" id="metrics">
        <div className="metrics-grid">
          <div className="metric-item">
            <span className="gold-text">6+</span>
            <p>Years Licensed</p>
          </div>
          <div className="metric-item">
            <span className="gold-text">500k+</span>
            <p>Sq Ft Finished</p>
          </div>
          <div className="metric-item">
            <span className="gold-text">300+</span>
            <p>Projects Completed</p>
          </div>
          <div className="metric-item">
            <span className="gold-text">3</span>
            <p>Regional Offices</p>
          </div>
        </div>
      </section>

      <section className="method" id="method">
        <h2 className="section-title">The <span className="gold-text">Rocha Method</span></h2>
        <div className="method-grid">
          {methodStages.map((stage, idx) => (
            <div
              key={idx}
              className={`method-stage ${idx === activeMethod ? 'active' : ''}`}
              onClick={() => setActiveMethod(idx)}
            >
              <div className="stage-num">0{idx + 1}</div>
              <h3>{stage.title}</h3>
              <p>{stage.details}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lighting-test" id="test">
        <div className="lighting-content">
          <h2 className="section-title">The <span className="gold-text">Lighting Test</span></h2>
          <p className="caption">
            Most drywall looks smooth until the lights hit it.
            Our finishes are engineered to pass the lighting test.
          </p>
          <div className="slider-wrapper">
            <div className="finish-level-selector" style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
              {[3, 4, 5].map((lvl) => (
                <button
                  key={lvl}
                  className={finishLevel === lvl ? 'premium-btn' : 'outline-btn'}
                  onClick={() => setFinishLevel(lvl)}
                  style={{ padding: '0.5rem 1rem' }}
                >
                  Level {lvl}
                </button>
              ))}
            </div>
            <div className="slider-container" style={{ position: 'relative', height: '600px', overflow: 'hidden', borderRadius: '8px' }}>
              <div className="slider-image slider-before" style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                backgroundImage: `url('https://images.unsplash.com/photo-1541888941259-771f69b20117?auto=format&fit=crop&q=80')`,
                backgroundSize: 'cover', filter: 'grayscale(1) brightness(0.6)'
              }}>
                <span className="label" style={{ position: 'absolute', bottom: '20px', left: '20px', background: '#d4af37', color: '#000', padding: '5px 15px', fontWeight: 'bold' }}>BEFORE FINISH</span>
              </div>
              <div className="slider-image slider-after" style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                backgroundImage: `url('${finishImages[finishLevel as keyof typeof finishImages]}')`,
                backgroundSize: 'cover',
                clipPath: `inset(0 0 0 ${sliderPos}%)`
              }}>
                <span className="label" style={{ position: 'absolute', bottom: '20px', right: '20px', background: '#d4af37', color: '#000', padding: '5px 15px', fontWeight: 'bold' }}>AFTER (LEVEL {finishLevel})</span>
              </div>
              <input
                type="range"
                className="range-slider"
                min="0" max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                style={{
                  position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                  margin: 0, opacity: 0, cursor: 'ew-resize', zIndex: 2
                }}
              />
              <div className="slider-divider" style={{
                position: 'absolute', top: 0, bottom: 0, left: `${sliderPos}%`,
                width: '2px', background: '#d4af37', pointerEvents: 'none'
              }}></div>
            </div>
          </div>
        </div>
      </section>

      <section className="portal" id="portal">
        <h2 className="section-title">BuilderResources</h2>
        <div className="resource-grid">
          <div className="resource-card card">
            <h4>Technical Spec Guide</h4>
            <p>L5 standards, acoustic options, and moisture systems for architects.</p>
            <button className="gold-link">Download PDF</button>
          </div>
          <div className="resource-card card">
            <h4>Finishing Guide</h4>
            <p>Comparing Level 1-5 and when to choose which.</p>
            <button className="gold-link">Read More</button>
          </div>
          <div className="resource-card card">
            <h4>Prep Checklist</h4>
            <p>Essential checklist for builders before inspection.</p>
            <button className="gold-link">View Docs</button>
          </div>
        </div>
      </section>

      <section className="risk-prevention">
        <div className="risk-container card">
          <h2 className="gold-text">The Cost of Bad Drywall</h2>
          <p>Mistakes in finishing don't just look bad—they cost thousands in rework and paint delays.</p>
          <ul>
            <li><strong>Paint Flashing:</strong> Imperfections that appear under grazing light.</li>
            <li><strong>Seam Visibility:</strong> Ghost ridges that destroy a premium aesthetic.</li>
            <li><strong>Rework Costs:</strong> Sanding and patching after the painters have started.</li>
          </ul>
          <p className="impact">We prevent these risks starting at Year 1 of our 6-year history.</p>
        </div>
      </section>

      <footer className="footer">
        <div className="geo-footer">
          <div className="geo-column">
            <h4>Search Divisions</h4>
            <Link to="/level-5-drywall-bakersfield">Bakersfield Division</Link>
            <Link to="/level-5-drywall-ventura">Ventura County Division</Link>
            <Link to="/level-5-drywall-los-angeles">Los Angeles Division</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Rocha Drywall. Engineered Perfection.</p>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/level-5-drywall-bakersfield" element={<GeoLanding location="Bakersfield" />} />
        <Route path="/level-5-drywall-ventura" element={<GeoLanding location="Ventura County" />} />
        <Route path="/level-5-drywall-los-angeles" element={<GeoLanding location="Los Angeles" />} />
        <Route path="/standards-warranty" element={<Standards />} />
        <Route path="/project/:id" element={<ProjectCaseStudy />} />
      </Routes>
    </Router>
  );
};

export default App;
