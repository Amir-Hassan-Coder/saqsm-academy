import { useState, useEffect } from 'react'
import './NewsTicker.css'

const newsItems = [
  "🔬 New paper published on Electronic Properties of 2D Materials!",
  "📚 Course enrollment open — DFT & MD Simulations Fundamentals",
  "🏆 SAQSM Scholar accepted at UEC University, Japan",
  "🎓 Advanced Spectroscopy course starting next month — Limited seats!",
  "🌐 New international collaboration with researchers in China",
]

const NewsTicker = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % newsItems.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="ticker-wrapper">
      <div className="ticker-label">
        <span className="ticker-dot"></span>
        LIVE NEWS
      </div>
      <div className="ticker-track">
        <p className="ticker-text" key={current}>
          {newsItems[current]}
        </p>
      </div>
      <div className="ticker-controls">
        {newsItems.map((_, i) => (
          <button
            key={i}
            className={`ticker-dot-btn ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  )
}

export default NewsTicker