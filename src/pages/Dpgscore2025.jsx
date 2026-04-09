import React, { useState, useEffect } from 'react';
import './Dpgscore2025.css';

const sliderImages = [
  "https://codeforgoodtech.in/wp-content/uploads/2024/10/Screenshot-2024-10-06-at-6.18.08%E2%80%AFPM.png",
  "https://codeforgoodtech.in/wp-content/uploads/2025/12/IMG_20251215_164108-e1772432128222.jpg",
  "https://codeforgoodtech.in/wp-content/uploads/2024/10/DSC02307-scaled-e1772431889136.jpg"
];

const Dpgscore2025 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide effect for the image carousel
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 4500); // Changes image every 4.5 seconds
    return () => clearInterval(slideInterval);
  }, []);

  return (
    <main className="dpgscore-page">
      
      {/* HEADER BANNER */}
      <section className="dpg-banner">
        <div className="dpg-container">
          <h1 className="banner-title">DPG State of the Community Report 2025</h1>
          <div className="breadcrumbs">
            <a href="https://codeforgoodtech.in/">Home</a>
            <span className="divider">/</span>
            <span className="current">DPG State of the Community Report 2025</span>
          </div>
        </div>
      </section>

      {/* TOP SECTION: Carousel & Reports */}
      <section className="dpg-top-section dpg-container">
        <div className="split-section">
          
          {/* Left: Image Carousel */}
          <div className="carousel-col">
            <div className="slider-wrapper">
              {sliderImages.map((img, idx) => (
                <img 
                  key={idx} 
                  src={img} 
                  alt={`Report Preview ${idx + 1}`} 
                  className={`slider-image ${idx === currentSlide ? 'active' : ''}`} 
                />
              ))}
              {/* Slider Dots */}
              <div className="slider-dots">
                {sliderImages.map((_, idx) => (
                  <span 
                    key={idx} 
                    className={`dot ${idx === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(idx)}
                  ></span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Download Buttons */}
          <div className="download-col text-center">
            <h4 className="sub-heading">DOWNLOAD THE REPORTS</h4>
            <div className="btn-group">
              <a 
                href="https://drive.google.com/file/d/1dMzsYGFMnjPWtdMCrcJCJZuZwsY-Yy7Z/view?usp=drive_link" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-primary"
              >
                2025 Report
              </a>
              <a 
                href="https://drive.google.com/file/d/1zAiXMRIHRQJRUXar7PMzrwcIY1OMk_U2/view?usp=sharing" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-primary"
              >
                2024 Report
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* BOTTOM SECTION: Video & Description */}
      <section className="dpg-bottom-section bg-light">
        <div className="dpg-container">
          <div className="split-section">
            
            {/* Left: Video Placeholder */}
            <div className="video-col">
              <div className="video-wrapper">
                <a 
                  href="https://www.youtube.com/watch?v=ROEihwaLJUs" 
                  target="_blank" 
                  rel="noreferrer"
                  className="video-link"
                >
                  <img 
                    src="https://codeforgoodtech.in/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-17-at-1.58.31-PM.jpeg" 
                    alt="Video Thumbnail" 
                    className="video-thumbnail"
                  />
                  <div className="play-button">
                    <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                      <path d="M838 162C746 71 633 25 500 25 371 25 258 71 163 162 71 254 25 367 25 500 25 633 71 746 163 837 254 929 367 979 500 979 633 979 746 933 838 837 929 746 975 633 975 500 975 367 929 254 838 162M808 192C892 279 933 379 933 500 933 621 892 725 808 808 725 892 621 938 500 938 379 938 279 896 196 808 113 725 67 621 67 500 67 379 108 279 196 192 279 108 383 62 500 62 621 62 721 108 808 192M438 392V642L642 517 438 392Z"></path>
                    </svg>
                  </div>
                </a>
              </div>
            </div>

            {/* Right: Text Content */}
            <div className="text-col">
              <p>
                The transformation driven by Digital Public Infrastructure (DPI) is revolutionizing public service delivery through systems for identity, payments, and data exchange. Digital Public Goods (DPGs) often serve as the open-source building blocks that power this DPI. However, the long-term sustainability and widespread adoption of DPGs rely heavily on healthy, vibrant, and engaged developer communities to ensure quality, foster innovation, and increase transparency.
              </p>
              <p>
                Launched in 2024, DPG SCoRe provides a holistic overview of community building across DPGs and Tech for Good, offering insights from product owners and contributors. The second edition, in partnership with the Digital Public Goods Alliance (DPGA), maintains these objectives while focusing exclusively on DPGs. It identifies community management best practices through case studies and introduces a new section on DPG adoption strategies.
              </p>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Dpgscore2025;