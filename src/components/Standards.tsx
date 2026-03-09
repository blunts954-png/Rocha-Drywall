import React from 'react';
import { Link } from 'react-router-dom';

const Standards: React.FC = () => {
    return (
        <div className="standards-page">
            <nav className="navbar">
                <Link to="/" className="logo gold-text">ROCHA DRYWALL</Link>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <button className="premium-btn">Get Quote</button>
                </div>
            </nav>

            <header className="geo-hero">
                <h1 className="section-title">Our <span className="gold-text">Standards & Warranty</span></h1>
                <p className="hero-subtext">The Reputation Shield: Disarming risk through engineering precision.</p>
            </header>

            <section className="standards-content">
                <div className="container">
                    <div className="method-grid">
                        <div className="card">
                            <h3>Inspection Process</h3>
                            <p>Triple-layer audit: Framing verification, seam integrity check, and the Rocha Lighting simulation.</p>
                        </div>
                        <div className="card">
                            <h3>Quality Guarantee</h3>
                            <p>We guarantee zero flashing and zero seam visibility under 500-watt grazing light tests.</p>
                        </div>
                        <div className="card">
                            <h3>Communication Policy</h3>
                            <p>Daily progress logs and immediate supervisor access for all site developers.</p>
                        </div>
                        <div className="card">
                            <h3>Project Checklist</h3>
                            <p>A 50-point completion checklist signed off by Luis Rocha personally.</p>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <p>&copy; {new Date().getFullYear()} Rocha Drywall. Standards Division.</p>
            </footer>
        </div>
    );
};

export default Standards;
