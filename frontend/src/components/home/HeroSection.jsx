import './HeroSection.css'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <section className="hero">
      
      {/* Animated Background Particles */}
      <div className="hero-bg">
        <div className="particle p1"></div>
        <div className="particle p2"></div>
        <div className="particle p3"></div>
        <div className="particle p4"></div>
        <div className="particle p5"></div>
        <div className="grid-overlay"></div>
      </div>

      <div className="hero-content">

        {/* Badge */}
        <div className="hero-badge">
          <span className="badge-dot"></span>
          Computational Materials Science Academy
        </div>

        {/* Headline */}
        <h1 className="hero-title">
          Amir SHAN Academy of Quantum Simulation and Materials
          <span className="hero-title-highlight"> Innovate.</span>
        </h1>

        {/* Subheadline */}
        <p className="hero-subtitle">
          A  Virtual Laboratory for Simulation-Based Research in Advanced Materials and Interdisciplinary Science

SHAN Academy is a virtual research environment focused on quantum and computational simulation methods applied to materials science and related interdisciplinary fields.
It provides a structured platform for training, collaboration, and research in modern simulation-driven science.
        </p>

        {/* Buttons */}
        <div className="hero-buttons">
          <a
            href="https://wa.me/923700186755"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            💬 Join Training
          </a>

          <Link to="/research" className="btn-secondary">
            View Research →
          </Link>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">20+</span>
            <span className="stat-label">Active Scholars</span>
          </div>

          <div className="stat-divider"></div>

          <div className="stat">
            <span className="stat-number">3</span>
            <span className="stat-label">Expert Softwares</span>
          </div>

          <div className="stat-divider"></div>

          <div className="stat">
            <span className="stat-number">100%</span>
            <span className="stat-label">Online Training</span>
          </div>
        </div>

      </div>

      {/* Floating Molecule Visual */}
      <div className="hero-visual">
        <div className="molecule">
          <div className="nucleus"></div>

          <div className="orbit orbit-1">
            <div className="electron"></div>
          </div>

          <div className="orbit orbit-2">
            <div className="electron"></div>
          </div>

          <div className="orbit orbit-3">
            <div className="electron"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span>Scroll to explore</span>
      </div>

    </section>
  )
}

export default HeroSection