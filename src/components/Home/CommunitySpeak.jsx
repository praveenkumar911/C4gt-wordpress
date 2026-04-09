import { useState, useEffect } from 'react'
import './CommunitySpeak.css'

const testimonials = [
  {
    quote: "C4GT has become synonymous with collaboration and co-creation. It has provided an excellent opportunity for knowledge sharing, mentoring, learning and leveraging the talent pool to co-create DPGs.",
    name: "Vijayashree Urs",
    role: "CTO, ShikshaLokam | C4GT Supermentor",
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2024/03/Untitled-presentation-2.jpg',
    type: "video"
  },
  {
    quote: "Code for Good Tech has been a transformational chapter in my professional life. To say I am thrilled to be a part of it would be an understatement.",
    name: "Rishit Gupta",
    role: "Kalinga Institute of Industrial Technology, Bhubaneswar | C4GT Contributor",
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/01/Hasham-Younas.jpeg',
    type: "photo"
  },
  {
    quote: "Initiatives like C4GT will greatly help DPG and DPI builders to accelerate the pace at which they are trying to enable a particular ecosystem.",
    name: "Ravi Prakash",
    role: "Head of Architecture and Technology Ecosystem, FIDE | C4GT Supermentor",
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2024/03/Untitled-presentation-3.jpg',
    type: "video"
  },
  {
    quote: "A significant outcome of programs like C4GT is that they push the organizations to think how they can start getting open source contributions, creating value for the contributors at the same time.",
    name: "Ashwin Date",
    role: "Co-founder & CTO, Tekdi | C4GT Supermentor",
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/01/Harish-Lukare.jpeg',
    type: "photo"
  },
  {
    quote: "I used to put myself in a box and learn from a restricted environment. But C4GT changed that for me, and I would cherish that for the rest of my life!",
    name: "Manika Jain",
    role: "Delhi Technological University | C4GT Contributor",
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/01/Barkha.jpeg',
    type: "photo"
  },
  {
    quote: "C4GT is a great platform to accelerate the growth of DPGs and for contributors to start working on population scale projects.",
    name: "Amar Tumballi",
    role: "Co-Founder, VP - Engineering, Dhiway | C4GT Mentor",
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2024/03/Untitled-presentation-5.jpg',
    type: "video"
  }
]

export default function CommunitySpeak() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length)
        setFading(false)
      }, 400)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const handleDot = (i) => {
    setFading(true)
    setTimeout(() => {
      setActiveIndex(i)
      setFading(false)
    }, 300)
  }

  const current = testimonials[activeIndex]

  return (
    <>
      {/* Community Speaks Testimonial */}
      <section className="community-section section-padding">
        <div className="container community-slider-container">

          <div className={`slider-media ${fading ? 'fade-out' : 'fade-in'}`}>
            <div className="media-bg-img">
              <img src={current.photo} alt={current.name} className="media-bg-photo" />
              {current.type === 'video' && (
                <div className="video-overlay">
                  <div className="play-btn">
                    <i className="fas fa-play"></i>
                  </div>
                  <div className="video-tag">CODE 4<br />GovTech</div>
                </div>
              )}
            </div>
            <div className="media-person-badge">
              <img src={current.photo} alt={current.name} />
            </div>
          </div>

          <div className={`slider-content ${fading ? 'fade-out' : 'fade-in'}`}>
            <span className="testimonial-label">TESTIMONIALS</span>
            <h2 className="community-header">Community Speaks</h2>

            <div className="quote-box">
              <span className="big-quote open">&ldquo;</span>
              <p className="testimonial-quote-text">{current.quote}</p>
              <span className="big-quote close">&rdquo;</span>

              <div className="testimonial-meta">
                <h4 className="meta-name">{current.name}</h4>
                <p className="meta-role">{current.role}</p>
              </div>
            </div>

            <div className="slider-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`dot ${activeIndex === i ? 'active' : ''}`}
                  onClick={() => handleDot(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>

        </div>

        <div className="community-cta">
          <a href="https://pl-app.iiit.ac.in/c4gt/signup" className="btn-community-join">
            Join the Community
          </a>
        </div>
      </section>

      {/* Final CTA */}
      {/* <section className="final-cta-section">
        <div className="container">
          <div className="final-cta-inner">
            <div className="final-cta-profile">
              <img
                src="https://codeforgoodtech.in/wp-content/uploads/2025/01/Hasham-Younas.jpeg"
                alt="C4GT Community Member"
                className="cta-profile-img"
              />
              <div className="cta-profile-badge">
                <i className="fas fa-star"></i>
              </div>
            </div>
            <div className="final-cta-content">
              <p className="final-cta-eyebrow">
                <span className="dot-live"></span>
                JOIN OUR COMMUNITY OF 30,000+ CHANGE-MAKERS
              </p>
              <h2 className="final-cta-heading">
                Ready to Build for <span className="cta-highlight">Digital Public Good?</span>
              </h2>
              <p className="final-cta-desc">
                Code for Good Tech (C4GT) is an ecosystem initiative with a mission to enable inspired pathways that foster meaningful and participatory contributions to Digital Tech available publicly for Good.
              </p>
              <div className="final-cta-buttons">
                <a href="https://pl-app.iiit.ac.in/c4gt/signup" target="_blank" rel="noopener" className="cta-btn cta-btn--outline">
                  Join the Community
                </a>
                <a href="https://codeforgovtech.in/dpg_score2025/" target="_blank" rel="noopener" className="cta-btn cta-btn--primary">
                  <i className="fas fa-rocket"></i>
                  DPG SCoRe 2025
                </a>
              </div>
            </div>
          </div>
        </div>
      </section> */}
    </>
  )
}
