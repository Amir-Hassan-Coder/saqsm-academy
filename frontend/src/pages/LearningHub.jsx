import './LearningHub.css'

const courses = [
  {
    id: 'A',
    level: 'Beginner',
    levelColor: '#68d391',
    title: 'Fundamentals of DFT & MD Simulations',
    subtitle: 'Foundation course for beginners and MS students',
    topics: [
      'Atomistic Modeling: 3D crystals, 2D sheets & nanostructures',
      'DFT Basics: K-point convergence, Energy cutoff & XC functionals',
      'Geometry Optimization: Energy minimization & force relaxation',
      'Electronic Properties: Band Structure, DOS & PDOS',
      'Charge Dynamics: ELF, Charge Density Difference & Population Analysis',
      'Potential Analysis: Electrostatic Potential & Work Function',
      'Basic Optical Properties: Refractive Index, Absorption & Reflectivity',
      'Introduction to MD: Velocity Verlet, Ensembles (NVT/NPT)',
      'Basic Mechanical Analysis: Stress-Strain & Lattice parameters',
    ],
    software: ['CASTEP', 'DMol³', 'Materials Studio'],
    icon: '⚛',
    color: '#63b3ed',
  },
  {
    id: 'B',
    level: 'Advanced',
    levelColor: '#f6ad55',
    title: 'Advanced Computational Spectroscopy & Phonon Physics',
    subtitle: 'Advanced predictive modeling and spectroscopic verification',
    topics: [
      'XRD Simulation: Full pattern via DFT for structural verification',
      'Vibrational Spectroscopy: IR & Raman spectra simulation',
      'Phonon Analysis: Dispersion curves & Phonon DOS',
      'Thermal Properties: Enthalpy, Entropy, Free Energy & Heat Capacity',
      'Mechanical & Elastic: Elastic Constants, Young\'s & Shear Modulus',
      'Reaction Kinetics: Transition State (TS) Search',
      'Nudged Elastic Band (NEB) method',
    ],
    software: ['CASTEP', 'DMol³', 'Forcite'],
    icon: '🔬',
    color: '#f6ad55',
  },
]

const LearningHub = () => {
  return (
    <main className="lh-page">
      {/* Hero */}
      <section className="lh-hero">
        <div className="lh-container">
          <span className="section-tag">Education</span>
          <h1 className="lh-hero-title">Learning Hub</h1>
          <p className="lh-hero-subtitle">
            Professional courses designed for MS students, PhD researchers,
            and computational scientists. Learn by doing — real simulations,
            real results.
          </p>
        </div>
      </section>

      {/* Courses */}
      <section className="lh-courses">
        <div className="lh-container">
          {courses.map((course, index) => (
            <div className="course-card" key={course.id}>
              <div className="course-left">
                <div className="course-icon" style={{ color: course.color, borderColor: `${course.color}30`, background: `${course.color}10` }}>
                  {course.icon}
                </div>
                <span className="course-level" style={{ color: course.levelColor, background: `${course.levelColor}15`, borderColor: `${course.levelColor}30` }}>
                  {course.level}
                </span>
                <div className="course-number">Course {course.id}</div>
                <div className="course-software">
                  <h4>Software Used</h4>
                  <div className="software-tags">
                    {course.software.map((s) => (
                      <span key={s} className="software-tag">{s}</span>
                    ))}
                  </div>
                </div>
                
                <a
                  href="https://wa.me/923700186755"
                  target="_blank"
                  rel="noreferrer"
                  className="enroll-btn"
                  style={{ background: `linear-gradient(135deg, ${course.color}cc, ${course.color})` }}
                >
                  💬 Enroll via WhatsApp
                </a>
              </div>

              <div className="course-right">
                <h2 className="course-title">{course.title}</h2>
                <p className="course-subtitle">{course.subtitle}</p>
                <div className="course-divider" style={{ background: course.color }}></div>
                <h3 className="syllabus-heading">Course Syllabus</h3>
                <ul className="syllabus-list">
                  {course.topics.map((topic, i) => (
                    <li key={i} className="syllabus-item">
                      <span className="syllabus-dot" style={{ background: course.color }}></span>
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default LearningHub;