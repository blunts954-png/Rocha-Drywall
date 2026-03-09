import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCaseStudy: React.FC = () => {

    // Mock data for a cinematic project
    const project = {
        name: "Ventura Hills Modern Residence",
        location: "Ventura, CA",
        sqft: "12,500",
        finishLevel: "Level 5 Elite",
        projectType: "Luxury Residential",
        completionStatus: "Completed June 2025",
        heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
        beforePhotos: [
            "https://images.unsplash.com/photo-1541888941259-771f69b20117?auto=format&fit=crop&q=80"
        ],
        processPhotos: [
            "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80"
        ],
        revealPhotos: [
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80"
        ]
    };

    return (
        <div className="case-study-page">
            <nav className="navbar">
                <Link to="/" className="logo gold-text">ROCHA DRYWALL</Link>
                <div className="nav-links">
                    <Link to="/">Back to Ledger</Link>
                    <button className="premium-btn">Inquire for Similiar Project</button>
                </div>
            </nav>

            <header className="project-hero" style={{
                height: '80vh',
                background: `linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.9)), url(${project.heroImage}) center/cover`
            }}>
                <div className="hero-content">
                    <h1 className="hero-title">{project.name}</h1>
                    <div className="project-meta-grid">
                        <div className="meta-item"><span>Location</span><p>{project.location}</p></div>
                        <div className="meta-item"><span>Scale</span><p>{project.sqft} SQ FT</p></div>
                        <div className="meta-item"><span>Finish</span><p>{project.finishLevel}</p></div>
                        <div className="meta-item"><span>Status</span><p>{project.completionStatus}</p></div>
                    </div>
                </div>
            </header>

            <section className="evidence-grid">
                <div className="container">
                    <h2 className="section-title">The <span className="gold-text">Evidence</span></h2>

                    <div className="evidence-row">
                        <div className="evidence-text">
                            <h3>Structural Foundation</h3>
                            <p>Raw framing and substrate alignment before sheetrock installation.</p>
                        </div>
                        <div className="evidence-image">
                            <img src={project.beforePhotos[0]} alt="Before" style={{ width: '100%', borderRadius: '8px' }} />
                        </div>
                    </div>

                    <div className="evidence-row reverse">
                        <div className="evidence-text">
                            <h3>Level 5 Transformation</h3>
                            <p>Full skim coat under critical lighting simulation to ensure zero defects.</p>
                        </div>
                        <div className="evidence-image">
                            <img src={project.processPhotos[0]} alt="Process" style={{ width: '100%', borderRadius: '8px' }} />
                        </div>
                    </div>

                    <div className="evidence-row">
                        <div className="evidence-text">
                            <h3>The Final Reveal</h3>
                            <p>Sovereign light response. Flawless transitions between architectural planes.</p>
                        </div>
                        <div className="evidence-image">
                            <img src={project.revealPhotos[0]} alt="Final" style={{ width: '100%', borderRadius: '8px' }} />
                        </div>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <p>&copy; {new Date().getFullYear()} Rocha Drywall. {project.name} Case Study.</p>
            </footer>
        </div>
    );
};

export default ProjectCaseStudy;
