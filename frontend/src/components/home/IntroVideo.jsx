import './IntroVideo.css'

const IntroVideo = () => {
  return (
    <section className="video-section">
      <div className="video-container">
        <div className="section-header">
          <span className="section-tag">Welcome</span>
          <h2 className="section-title">See Us in Action</h2>
          <p className="section-subtitle">
            Watch our founder explain the SAQSM Academy mission and what you will learn.
          </p>
        </div>

        <div className="video-wrapper">
          <div className="video-glow"></div>
          <iframe
            className="video-frame"
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
            title="SAQSM Academy Introduction"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  )
}

export default IntroVideo