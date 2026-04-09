import React, { useState, useEffect } from 'react';
import './Workshops.css';

// --- DATA ARRAYS ---

const galleryImages = [
  "https://codeforgoodtech.in/wp-content/uploads/2026/01/workshop3.jpeg",
  "https://codeforgoodtech.in/wp-content/uploads/2026/01/workshop7.jpeg",
  "https://codeforgoodtech.in/wp-content/uploads/2026/01/workshop8.png",
  "https://codeforgoodtech.in/wp-content/uploads/2026/01/workshop2.jpeg",
  "https://codeforgoodtech.in/wp-content/uploads/2026/01/workshop5.png",
  "https://codeforgoodtech.in/wp-content/uploads/2026/01/workshop6.png",
  "https://codeforgoodtech.in/wp-content/uploads/2026/01/workshop4.png"
];

const partnerLogos = [
  { id: "piramal", url: "https://codeforgoodtech.in/wp-content/uploads/2025/12/piramal-bg.png", alt: "Piramal" },
  { id: "medplat", url: "https://codeforgoodtech.in/wp-content/uploads/2026/03/medplat-removebg-preview.png", alt: "Medplat" },
  { id: "mifos", url: "https://codeforgoodtech.in/wp-content/uploads/2025/12/mifos_logo_icon_170951.webp", alt: "Mifos" },
  { id: "medic", url: "https://codeforgoodtech.in/wp-content/uploads/2026/01/Medic_Logo.png", alt: "Medic" }
];

const Workshops = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide effect for the workshop images gallery
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
    }, 4000); // Changes image every 4 seconds
    return () => clearInterval(slideInterval);
  }, []);

  return (
    <main className="workshops-page">
      
      {/* HEADER BANNER */}
      <section className="workshops-banner">
        <div className="workshops-container">
          <h1 className="workshops-title">Workshops</h1>
          <div className="workshops-breadcrumbs">
            <a href="https://codeforgoodtech.in/">Home</a>
            <span className="divider">/</span>
            <span className="current">Workshops</span>
          </div>
        </div>
      </section>

      {/* INTRO & GALLERY SECTION */}
      <section className="workshops-intro workshops-container">
        <div className="intro-text">
          <h2 className="section-heading">Workshops</h2>
          <p>
            We conduct <strong>hands-on workshops</strong> to introduce students and early-career developers to open source, the DPG/DPI ecosystem, and career pathways in tech for social impact.
          </p>
          <p>
            As part of this, <strong>SheCodes</strong> is a women-focused initiative designed to foster diversity and inclusion by building confidence, skills, and community among aspiring women developers. The quarterly SheCodes workshops are led by women leaders in tech and offer participants foundational exposure to open-source tools and practices, along with guided support for making their first real-world contributions, supported by a strong peer and mentor network that enables continued learning and career progression.
          </p>
        </div>

        {/* Auto-sliding Image Gallery */}
        <div className="intro-gallery">
          <div className="slider-wrapper">
            {galleryImages.map((img, idx) => (
              <img 
                key={idx} 
                src={img} 
                alt={`Workshop activity ${idx + 1}`} 
                className={`slider-image ${idx === currentSlide ? 'active' : ''}`} 
              />
            ))}
            
            {/* Slider Dots */}
            <div className="slider-dots">
              {galleryImages.map((_, idx) => (
                <span 
                  key={idx} 
                  className={`dot ${idx === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(idx)}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY FOCUS SECTION */}
      <section className="workshops-details workshops-container">
        <div className="details-text">
          <p>
            We believe that building a strong community of young students and professionals is essential for the long-term sustenance of Tech-for-Good products and for bringing more talent into this space. As part of C4GT, we conduct periodic workshops to introduce students to the open-source ecosystem and the DPG and Tech-for-good landscape.
          </p>
          <p>
            For example, our <i>SheCodes</i> workshops are a focused effort to introduce women in STEM to open source, Digital Public Goods, and the broader Tech-for-good ecosystem.
          </p>
        </div>
        <div className="details-image">
          <img src="https://codeforgoodtech.in/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-23-at-6.12.31-PM.jpeg" alt="SheCodes Workshop Group" />
        </div>
      </section>

      {/* HIGHLIGHT SECTION */}
      <section className="workshops-highlight workshops-container">
        <div className="highlight-image">
          <img src="https://codeforgoodtech.in/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-23-at-6.20.04-PM-1024x615.jpeg" alt="SheCodes Mentorship Session" />
        </div>
        <div className="highlight-text">
          <p>
            This workshop successfully created an inclusive, supportive space for 50 women to begin their open-source and public tech journeys. Over two days of expert-led sessions, participants gained foundational understanding of open source, DPGs, DPIs, and hands-on GitHub skills. In the following week, they applied this learning by contributing to good-first issues from @Mifos and @Medic with mentor support. Many made their first-ever open-source contributions, boosting their confidence and reinforcing the value of dedicated spaces for women in tech. #SheCodes has set a strong foundation for a growing community of women contributors in the Tech-for-Good ecosystem.
          </p>
        </div>
      </section>

      {/* PARTNER LOGOS */}
      <section className="workshops-partners">
        <div className="workshops-container">
          <div className="partner-carousel-wrapper">
            <div className="partner-carousel-track">
              {/* Render twice for infinite smooth scroll illusion */}
              {[...partnerLogos, ...partnerLogos, ...partnerLogos].map((logo, idx) => (
                <div className="partner-logo-slide" key={`${logo.id}-${idx}`}>
                  <img src={logo.url} alt={logo.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Workshops;