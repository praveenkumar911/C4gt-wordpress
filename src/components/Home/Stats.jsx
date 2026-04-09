import { useEffect, useRef, useState } from 'react'
import './Stats.css'

function StatCard({ icon, end, suffix = '+', label, sublabel, delay = 0 }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    const duration = 1800
    const step = end / (duration / 16)
    let start = 0
    const timer = setInterval(() => {
      start += step
      if (start >= end) { setCount(end); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [started, end])

  return (
    <div className="stats-card" ref={ref} style={{ animationDelay: `${delay}s` }}>
      <div className="stats-card__icon">
        <i className={`fas ${icon}`}></i>
      </div>
      <div className="stats-card__number">
        <span className="stats-card__value">{count.toLocaleString()}</span>
        <span className="stats-card__suffix">{suffix}</span>
      </div>
      <p className="stats-card__label">{label}</p>
      {sublabel && <p className="stats-card__sublabel">{sublabel}</p>}
    </div>
  )
}

const statsData = [
  {
    icon: 'fa-check-circle',
    end: 800,
    suffix: '+',
    label: 'Successfully Delivered Projects',
    sublabel: 'across all C4GT programs',
  },
  {
    icon: 'fa-laptop-code',
    end: 100,
    suffix: '+',
    label: 'Projects',
    sublabel: 'DMP 2025',
  },
  {
    icon: 'fa-users',
    end: 30000,
    suffix: '+',
    label: 'Community Members',
    sublabel: 'developers & mentors',
  },
  {
    icon: 'fa-building',
    end: 70,
    suffix: '+',
    label: 'Tech-for-Good Organizations',
    sublabel: 'including 10+ global orgs',
  },
]

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {statsData.map((s, i) => (
            <StatCard key={i} {...s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
