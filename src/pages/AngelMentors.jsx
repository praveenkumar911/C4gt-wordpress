import React from 'react';
import './AngelMentors.css';

// --- DATA ARRAYS ---

const whoCanBecome = [
  {
    title: "College Students",
    img: "https://codeforgoodtech.in/wp-content/uploads/2025/03/Screenshot-2025-03-20-at-5.49.13%E2%80%AFPM.png"
  },
  {
    title: "Working Professionals",
    img: "https://codeforgoodtech.in/wp-content/uploads/2025/03/Screenshot-2025-03-20-at-5.49.29%E2%80%AFPM.png"
  },
  {
    title: "Tech Enthusiasts",
    img: "https://codeforgoodtech.in/wp-content/uploads/2025/03/Screenshot-2025-03-20-at-5.49.57%E2%80%AFPM.png"
  }
];

const whyBecome = [
  {
    title: "Unique Mentorship Opportunity",
    desc: "Work closely with open-source contributors and guide them on the assigned projects.",
    img: "https://codeforgoodtech.in/wp-content/uploads/2025/03/Screenshot-2025-03-20-at-5.44.04%E2%80%AFPM.png"
  },
  {
    title: "Enable Tech-for-Good Projects",
    desc: "Address population-scale challenges and make a lasting societal impact.",
    img: "https://codeforgoodtech.in/wp-content/uploads/2025/03/Screenshot-2025-03-20-at-5.44.41%E2%80%AFPM.png"
  },
  {
    title: "Community of Changemakers",
    desc: "Be a part of an exclusive community and connect with like-minded leaders.",
    img: "https://codeforgoodtech.in/wp-content/uploads/2025/04/Screenshot-2025-04-03-at-3.33.36%E2%80%AFPM.png"
  }
];

const rolesResponsibilities = [
  {
    title: "1. Onboarding & Project Scoping",
    desc: "Mentors will dedicate 3-4 hours weekly to understand project details and collaborate with DPG/DPI organizations to further define contributor projects and objectives.",
    img: "https://codeforgoodtech.in/wp-content/uploads/2025/04/Screenshot-2025-04-03-at-3.50.14%E2%80%AFPM.png"
  },
  {
    title: "2. Pre-coding & Evaluation Period",
    desc: "During the pre-coding period, mentors will spend 2–3 hours weekly addressing contributor queries and invest 1–2 hours per applicant over a month for interviews, assignments, and evaluations.",
    img: "https://codeforgoodtech.in/wp-content/uploads/2025/04/Screenshot-2025-04-03-at-3.51.27%E2%80%AFPM.png"
  },
  {
    title: "3. Project Setup & Coding Period",
    desc: "After contributor selection, a 3-day Bootcamp will be conducted, followed by the official inauguration of the program, leading into the 3-month coding phase. Mentors will engage 1–2 hours weekly per project with the contributors to guide them.",
    img: "https://codeforgoodtech.in/wp-content/uploads/2025/04/Screenshot-2025-04-03-at-3.50.51%E2%80%AFPM.png"
  }
];

const AngelMentors = () => {
  return (
    <main className="angel-mentors-page">
      
      {/* BANNER SECTION */}
      <section className="am-banner">
        <div className="am-container">
          <h1 className="banner-title">Angel Mentors</h1>
          <div className="breadcrumbs">
            <a href="https://codeforgoodtech.in/">Home</a>
            <span className="divider">/</span>
            <span className="current">Angel Mentors</span>
          </div>
        </div>
      </section>

      {/* HERO SECTION */}
      <section className="am-hero am-container">
        <h2 className="section-title text-center" style={{ width: '100%', marginBottom: '40px' }}>
          Empowering change, one contribution at a time
        </h2>
        
        <div className="split-section">
          <div className="split-image">
            <img 
              src="https://codeforgoodtech.in/wp-content/uploads/2025/04/DSC01393-1024x683.jpg" 
              alt="Mentors collaborating" 
              className="rounded-shadow"
            />
          </div>
          <div className="split-text relative-box">
            <img 
              src="https://codeforgoodtech.in/wp-content/uploads/2024/03/Pattern.svg" 
              alt="Decorative Pattern" 
              className="pattern-overlay"
            />
            <p>
              Volunteer as an Angel Mentor with C4GT and help shape high-impact Tech-for-Good projects across DPGs, DPIs, and other partner organizations.
            </p>
            <p>
              Since 2022, C4GT has enabled selected students and working professionals to contribute to critical, population-scale open-source and DPG projects in collaboration with partner organizations through various initiatives, including its flagship Dedicated Mentoring Program (DMP). As an Angel Mentor, you will guide contributors, share your expertise, and help advance impactful Tech-for-Good solutions and strengthening India’s open-source ecosystem for public good.
            </p>
          </div>
        </div>
      </section>

      {/* ACTION BUTTONS */}
      <section className="am-action-buttons am-container text-center">
        <div className="buttons-wrapper">
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSeG9_fLmaajH6pWqZEwfgAyOWE6Se2YibVcH26CtxWwZJRL8g/viewform" target="_blank" rel="noreferrer" className="btn-primary">
            Applications Open, Apply Now
          </a>
          <a href="https://codeforgoodtech.in/dedicated-mentoring-program-2025-impact-report/" className="btn-secondary">
            DMP 2025 Projects List
          </a>
          <a href="https://codeforgoodtech.in/dedicated-mentoring-program-2024-impact-report/" className="btn-secondary">
            DMP 2024 Projects List
          </a>
        </div>
      </section>

      {/* WHO CAN BECOME */}
      <section className="am-cards-section bg-light">
        <div className="am-container">
          <h2 className="section-title text-center">Who can become an Angel Mentor?</h2>
          <div className="cards-grid">
            {whoCanBecome.map((item, idx) => (
              <div className="am-card" key={idx}>
                <img src={item.img} alt={item.title} className="card-image" />
                <h3 className="card-title">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY BECOME */}
      <section className="am-cards-section">
        <div className="am-container">
          <h2 className="section-title text-center">Why become an Angel Mentor?</h2>
          <div className="cards-grid">
            {whyBecome.map((item, idx) => (
              <div className="am-card" key={idx}>
                <img src={item.img} alt={item.title} className="card-image" />
                <h3 className="card-title">{item.title}</h3>
                <p className="card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROLES & RESPONSIBILITIES */}
      <section className="am-cards-section bg-light">
        <div className="am-container">
          <h2 className="section-title text-center">Roles & Responsibilities of an Angel Mentor</h2>
          <div className="cards-grid">
            {rolesResponsibilities.map((item, idx) => (
              <div className="am-card" key={idx}>
                <img src={item.img} alt={item.title} className="card-image" />
                <h3 className="card-title">{item.title}</h3>
                <p className="card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE SECTION */}
      <section className="am-timeline-section am-container text-center">
        <h2 className="section-title">Timeline for DMP 2025</h2>
        <div className="timeline-wrapper">
          <img 
            src="https://codeforgoodtech.in/wp-content/uploads/2025/04/Timeline-DMP-2025-1024x310.png" 
            alt="Timeline DMP 2025" 
            className="timeline-img"
          />
        </div>
      </section>

      {/* HOW TO JOIN */}
      <section className="am-join-section bg-light text-center">
        <div className="am-container">
          <h2 className="section-title">How can they join?</h2>
          <p className="join-text">
            Fill out the form by clicking Apply Now, and the C4GT team will reach out to you regarding the next steps!
          </p>
          <a 
            href="https://docs.google.com/forms/d/e/1FAIpQLSeG9_fLmaajH6pWqZEwfgAyOWE6Se2YibVcH26CtxWwZJRL8g/viewform" 
            target="_blank" 
            rel="noreferrer" 
            className="btn-primary"
          >
            Apply Now!
          </a>
        </div>
      </section>

      {/* TESTIMONIALS IFRAME */}
      <section className="am-testimonials-section am-container">
        <h2 className="section-title text-center">Testimonials</h2>
        <div className="iframe-wrapper">
          <iframe 
            src="https://pl-app.iiit.ac.in/rcts/c4gt/angel-testimonials" 
            title="Testimonials"
            scrolling="no" 
            loading="lazy"
          ></iframe>
        </div>
      </section>

    </main>
  );
};

export default AngelMentors;