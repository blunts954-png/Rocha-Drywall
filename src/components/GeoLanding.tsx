import React from 'react';

interface GeoLandingProps {
    location: string;
}

const GeoLanding: React.FC<GeoLandingProps> = ({ location }) => {
    return (
        <div className="geo-landing">
            <nav className="navbar">
                <div className="logo gold-text">ROCHA DRYWALL</div>
                <div className="nav-links">
                    <a href="/">Home</a>
                    <a href="#portfolio">Our Work in {location}</a>
                    <button className="premium-btn">Get {location} Quote</button>
                </div>
            </nav>

            <section className="geo-hero">
                <h1 className="section-title">Level 5 Drywall <span className="gold-text">{location}</span></h1>
                <p className="hero-subtext">
                    Bringing elite finishing standards to {location}-area developers and architects.
                    Our Level 5 process is the gold standard for high-end residential and commercial projects.
                </p>
            </section>

            <section className="geo-content">
                <div className="container">
                    <h2>Why Professionals in {location} Choose Rocha</h2>
                    <div className="method-grid">
                        <div className="card">
                            <h3>Technical Dominance</h3>
                            <p>We don't just hang Rock. We engineer surfaces for architectural lighting compatibility.</p>
                        </div>
                        <div className="card">
                            <h3>Reliable Scheduling</h3>
                            <p>Developers in {location} trust our 300+ project track record for on-time delivery.</p>
                        </div>
                        <div className="card">
                            <h3>Mistake Prevention</h3>
                            <p>Our Level 5 finish prevents paint flashing and seam visibility—the silent killers of luxury interiors.</p>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <p>&copy; {new Date().getFullYear()} Rocha Drywall. {location} Division.</p>
            </footer>
        </div>
    );
};

export default GeoLanding;
