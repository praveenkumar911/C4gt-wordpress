import React from 'react';
import './Contributors.css';

// --- DATA ARRAYS ---

const pathwayCards = [
  {
    img: "https://codeforgoodtech.in/wp-content/uploads/2025/04/Screenshot-2025-04-03-at-3.50.51%E2%80%AFPM.png",
    text: "Discover real-world GovTech projects shared by our partner organizations and explore the broader open-source ecosystem."
  },
  {
    img: "https://codeforgoodtech.in/wp-content/uploads/2025/03/Screenshot-2025-03-20-at-5.49.57%E2%80%AFPM.png",
    text: "Build skills and contribute meaningfully through hands-on project experiences guided by mentors and practitioners."
  },
  {
    img: "https://codeforgoodtech.in/wp-content/uploads/2025/03/Screenshot-2025-03-20-at-5.44.18%E2%80%AFPM.png",
    text: "Receive stipends and career-focused support designed to strengthen job readiness and professional growth."
  }
];

const dmpGains = [
  {
    title: "1:1 mentorship from industry experts",
    icon: <svg viewBox="0 0 24 24"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/></svg>
  },
  {
    title: "Work on real-world, production-grade projects",
    icon: <svg viewBox="0 0 24 24"><path d="M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/></svg>
  },
  {
    title: "Earn ₹1,00,000 upon successful completion",
    icon: <svg viewBox="0 0 24 24"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg>
  }
];

const openCommunityGains = [
  {
    title: "Solve real issues & earn bounties",
    icon: <svg viewBox="0 0 24 24"><path d="M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7l-2 3v1h8v-1l-2-3h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 12H3V4h18v10z"/></svg>
  },
  {
    title: "Climb the leaderboard & build your GitHub profile",
    icon: <svg viewBox="0 0 24 24"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg>
  },
  {
    title: "Grow your network within the C4GT ecosystem",
    icon: <svg viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
  }
];

const sheCodesGains = [
  {
    title: "Learn Git workflows & open-source basics",
    icon: <svg viewBox="0 0 24 24"><path d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-5-5 1.41-1.41L10 12.17l7.59-7.59L19 6l-7 7z"/></svg>
  },
  {
    title: "Contribute to real-world projects",
    icon: <svg viewBox="0 0 24 24"><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/></svg>
  },
  {
    title: "Make your first open-source contribution with mentor support",
    icon: <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z"/></svg>
  }
];

const GainGrid = ({ items }) => (
  <div className="gains-grid">
    {items.map((item, idx) => (
      <div className="gain-card" key={idx}>
        <div className="gain-icon">{item.icon}</div>
        <h6 className="gain-title">{item.title}</h6>
      </div>
    ))}
  </div>
);

const Contributors = () => {
  return (
    <main className="contributors-page">
      
      {/* BANNER SECTION */}
      <section className="contributors-banner">
        <div className="c-container">
          <h1 className="banner-title">Contributors</h1>
          <div className="breadcrumbs">
            <a href="https://codeforgoodtech.in/">Home</a>
            <span className="divider">/</span>
            <span className="current">Contributors</span>
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="contributors-intro c-container split-section">
        <div className="split-image">
          <img 
            src="https://codeforgoodtech.in/wp-content/uploads/2024/03/Image-Container-1-1.png" 
            alt="Contributors Collaboration" 
          />
        </div>
        <div className="split-text">
          <p>
            C4GT brings together students, professionals, and the developer community to collaborate on real-world Digital Public and Tech-for-Good projects from partner organizations. Contributors gain hands-on experience, build in-demand skills under expert mentorship, and grow within a vibrant open-source ecosystem.
          </p>
          <p>
            Through Discord and GitHub, they engage, collaborate, and create meaningful impact while accelerating their learning and career journey.
          </p>
        </div>
      </section>

      {/* CONTRIBUTION PATHWAYS */}
      <section className="contribution-pathways c-container text-center">
        <h2 className="section-title text-center">Contribution Pathways at C4GT</h2>
        <p className="subtitle">
          C4GT offers multiple pathways for students and professionals to meaningfully engage with Digital Public Goods (DPGs), Digital Public Infrastructure (DPIs), and Tech-for-Good projects.
        </p>
        <div className="pathways-grid">
          {pathwayCards.map((card, idx) => (
            <div className="pathway-card" key={idx}>
              <img src={card.img} alt={`Pathway ${idx + 1}`} />
              <p>{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DEDICATED MENTORING PROGRAM (DMP) */}
      <section className="program-section c-container">
        <div className="split-section">
          <div className="split-text">
            <h2 className="section-title">Dedicated Mentoring Program</h2>
            <p>
              A structured 3-month flagship program where selected contributors work 1:1 with industry mentors on population-scale Digital Public Goods and Tech-for-Good projects. Includes milestone reviews and a stipend of ₹1 lakh.
            </p>
          </div>
          <div className="split-image">
            <img 
              src="https://codeforgoodtech.in/wp-content/uploads/2026/03/AMIT4345.JPG-scaled.jpeg" 
              alt="Dedicated Mentoring Program" 
              className="rounded-shadow"
            />
          </div>
        </div>
        <div className="gains-wrapper bg-light">
          <h3 className="section-title text-center">What you gain</h3>
          <GainGrid items={dmpGains} />
        </div>
      </section>

      {/* OPEN COMMUNITY */}
      <section className="program-section c-container">
        <div className="split-section reverse">
          <div className="split-text">
            <h2 className="section-title">Open Community</h2>
            <p>
              A year-round open pathway for contributors to solve low- and medium-complexity issues (bounty & non-bounty) across partner repositories while building credibility in the ecosystem.
            </p>
          </div>
          <div className="split-image">
            <img 
              src="https://codeforgoodtech.in/wp-content/uploads/2026/03/Screenshot-2026-02-18-085819.png" 
              alt="Open Community" 
              className="rounded-shadow"
            />
          </div>
        </div>
        <div className="gains-wrapper bg-light">
          <h3 className="section-title text-center">What you gain</h3>
          <GainGrid items={openCommunityGains} />
        </div>
      </section>

      {/* SHECODES */}
      <section className="program-section c-container">
        <div className="split-section">
          <div className="split-text">
            <h2 className="section-title">SheCodes by C4GT</h2>
            <p>
              A women-focused 2-day hands-on workshop followed by a 10-day guided engagement designed to introduce more women to open source and Tech-for-Good projects.
            </p>
          </div>
          <div className="split-image">
            <img 
              src="https://codeforgoodtech.in/wp-content/uploads/2026/01/workshop3-1024x520.jpeg" 
              alt="SheCodes Workshop" 
              className="rounded-shadow"
            />
          </div>
        </div>
        <div className="gains-wrapper bg-light">
          <h3 className="section-title text-center">What you gain</h3>
          <GainGrid items={sheCodesGains} />
        </div>
      </section>

      {/* HOW CAN THEY JOIN */}
      <section className="how-to-join c-container text-center">
        <h2 className="section-title text-center">How can they join ?</h2>
        <ul className="join-list">
          <li>Join the C4GT Discord community to connect with contributors, mentors, and organisations.</li>
          <li>Sign up via GitHub to collaborate on open-source projects and track contributions.</li>
          <li>Explore open community projects and choose issues based on your skills and interests.</li>
          <li>Start contributing by working on issues, submitting pull requests, and collaborating with mentors.</li>
          <li>Grow through initiatives like the Dedicated Mentoring Program (DMP), Campus Leader Program, and community projects.</li>
        </ul>
        <a 
          href="https://pl-app.iiit.ac.in/c4gt/signup" 
          target="_blank" 
          rel="noreferrer" 
          className="btn-primary"
        >
          Join the community
        </a>
      </section>

      {/* TESTIMONIALS IFRAME */}
      <section className="testimonials-section">
        <div className="c-container">
          <h2 className="section-title text-center">Testimonials</h2>
          <div className="iframe-wrapper">
            <iframe 
              src="https://pl-app.iiit.ac.in/rcts/c4gt/testimonials" 
              title="Testimonials"
              scrolling="no" 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Contributors;