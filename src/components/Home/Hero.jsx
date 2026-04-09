import { useState, useEffect, useRef } from 'react'
import './Hero.css'

const photos1 = [
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/18.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/17.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/23.png',
  'https://codeforgoodtech.in/wp-content/uploads/2025/01/WhatsApp-Image-2024-12-13-at-16.55.34.jpeg',
  'https://codeforgoodtech.in/wp-content/uploads/2025/01/Z2.jpeg',
  'https://codeforgoodtech.in/wp-content/uploads/2025/01/Harsh-sEN.jpeg',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/16.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/21.png',
  'https://codeforgoodtech.in/wp-content/uploads/2025/01/Hasham-Younas.jpeg',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/20.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/30.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/28.png',
]

const photos2 = [
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/09.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/03.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/05.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/12.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/01.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/14.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/10.png',
  'https://codeforgoodtech.in/wp-content/uploads/2025/01/Barkha.jpeg',
  'https://codeforgoodtech.in/wp-content/uploads/2025/01/Harish-Lukare.jpeg',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/15.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/08.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/06.png',
]

const photos3 = [
  'https://codeforgoodtech.in/wp-content/uploads/2025/01/Z123.jpeg',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/37.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/33.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/39.png',
  'https://codeforgoodtech.in/wp-content/uploads/2025/01/Z8.jpeg',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/45.png',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/38.png',
  'https://codeforgoodtech.in/wp-content/uploads/2025/01/Z3.jpeg',
  'https://codeforgoodtech.in/wp-content/uploads/2024/03/44.png',
  'https://codeforgoodtech.in/wp-content/uploads/2025/01/Aman-Raj.jpeg',
  'https://codeforgoodtech.in/wp-content/uploads/2025/01/Z12.jpeg',
  'https://codeforgoodtech.in/wp-content/uploads/2025/01/Anushka.jpeg',
]

function PhotoColumn({ photos, direction = 'up', speed = 25 }) {
  const doubled = [...photos, ...photos]
  return (
    <div className="photo-column">
      <div className={`photo-strip photo-strip--${direction}`} style={{ '--speed': `${speed}s` }}>
        {doubled.map((src, i) => (
          <div key={i} className="photo-item">
            <img src={src} alt="" loading={i < 6 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>
    </div>
  )
}

const rotatingTexts = ['Create Impact', 'Build for Good', 'Drive Change', 'Shape the Future']

export default function Hero() {
  const [textIndex, setTextIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setTextIndex(i => (i + 1) % rotatingTexts.length)
        setVisible(true)
      }, 400)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="hero-section">
      {/* Decorative patterns */}
      <img
        src="https://codeforgoodtech.in/wp-content/uploads/2024/03/Pattern.svg"
        alt=""
        className="hero-pattern hero-pattern--1"
      />
      <img
        src="https://codeforgoodtech.in/wp-content/uploads/2024/03/Pattern-1.svg"
        alt=""
        className="hero-pattern hero-pattern--2"
      />

      <div className="hero-inner container">
        {/* Left: text content */}
        <div className="hero-content">
          <h2 className="hero-title">
            <span className="hero-title__line">Contribute</span>
            <span className="hero-title__line">Collaborate &amp;</span>
            <span className={`hero-title__line hero-title__animated ${visible ? 'text-visible' : 'text-hidden'}`}>
              {rotatingTexts[textIndex]}
            </span>
          </h2>

          <p className="hero-desc">
            Code for Good Tech (C4GT) is an ecosystem initiative that connects skilled technical talent with Digital Public Infrastructure (DPI), Digital Public Goods (DPGs), and tech-for-good organizations to build robust, population-scale solutions for social good.
          </p>

          <div className="hero-socials">
            <a href="https://bit.ly/c4gtdiscord1" className="social-icon social-icon--discord" aria-label="Discord">
              <i className="fab fa-discord"></i>
            </a>
            <a href="https://www.linkedin.com/company/code-for-govtech/" className="social-icon social-icon--linkedin" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>

        {/* Right: scrolling photo columns */}
        <div className="hero-gallery">
          <PhotoColumn photos={photos1} direction="up" speed={30} />
          <PhotoColumn photos={photos2} direction="down" speed={35} />
          <PhotoColumn photos={photos3} direction="up" speed={28} />
        </div>
      </div>
    </section>
  )
}
