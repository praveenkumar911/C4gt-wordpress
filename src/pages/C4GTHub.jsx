import React, { useState, useEffect } from 'react';
import './C4GTHub.css';

// --- DATA ARRAYS ---

const introImages = [
  "https://codeforgoodtech.in/wp-content/uploads/2026/01/c4gt_hub.jpeg",
  "https://codeforgoodtech.in/wp-content/uploads/2026/01/c4gt-hub2.png"
];

const impactStats = [
  {
    id: 1, title: "2nd Year", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/students.svg",
    history: [{ year: "2024-2025", val: 1095, pct: 55 }, { year: "2023-2024", val: 1095, pct: 55 }, { year: "2022-2023", val: 467, pct: 23 }]
  },
  {
    id: 2, title: "3rd Year", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/students.svg",
    history: [{ year: "2024-2025", val: 55, pct: 55 }, { year: "2023-2024", val: 55, pct: 55 }, { year: "2022-2023", val: 51, pct: 51 }]
  },
  {
    id: 3, title: "4th Year", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/students.svg",
    history: [{ year: "2024-2025", val: 45, pct: 45 }, { year: "2023-2024", val: 45, pct: 45 }, { year: "2022-2023", val: 24, pct: 24 }]
  },
  {
    id: 4, title: "Capstone Internship", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/internship.svg",
    history: [{ year: "2024-2025", val: 9, pct: 90 }, { year: "2023-2024", val: 9, pct: 90 }, { year: "2022-2023", val: 8, pct: 80 }]
  },
  {
    id: 5, title: "Placements", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/graduation.svg",
    history: [{ year: "2024-25", val: 26, pct: 26 }, { year: "2023-24", val: 18, pct: 18 }, { year: "2022-23", val: 16, pct: 16 }]
  }
];

const journeyCards = [
  { badge: "2nd Year Students", title: "Foundations & Screening", focus: "Building readiness", list: ["Core technical foundations", "Hands-on, practice-based learning", "Screening for commitment and skill potential"], className: "year2" },
  { badge: "3rd Year Students", title: "Junior Developer Interns", focus: "Applied skills & engineering discipline", list: ["AI/ML fundamentals", "Git, GitHub & collaborative workflows", "Project execution and delivery practices"], className: "year3" },
  { badge: "4th Year Students", title: "Senior Developers / Team Lead Interns", focus: "Leadership & advanced engineering", list: ["Solution Architecture & System Design", "DevOps & Engineering", "MLOps & Deployment", "Leading teams on projects"], className: "fourth" },
  { badge: "Working Professionals", title: "Mentorship & Community Leaders", focus: "Giving back & strengthening the ecosystem", list: ["Alumni step in as mentors for the next cohort", "Peer-led learning and community-driven growth"], className: "professionals" }
];

const teamRoles = [
  { year: "3rd Year:", role: "Junior Developers", desc: "Focus on implementing features, writing code, and building engineering fundamentals under the guidance of seniors and mentors.", bg: "linear-gradient(135deg, #c8a9e0 0%, #dcc5ea 100%)", textColor: "#2d1b4e", icons: ["https://codeforgovtech.in/wp-content/uploads/2025/12/4thsdfmdev.svg", "https://codeforgovtech.in/wp-content/uploads/2025/12/4hsdmdev.svg", "https://codeforgovtech.in/wp-content/uploads/2025/12/4hsdmdev.svg", "https://codeforgovtech.in/wp-content/uploads/2025/12/4thsdfmdev.svg"] },
  { year: "4th Year:", role: "Senior Developers", desc: "Take ownership of critical modules, support junior developers, and help maintain engineering discipline across the project.", bg: "linear-gradient(135deg, #9370db 0%, #b695d4 100%)", textColor: "white", icons: ["https://codeforgovtech.in/wp-content/uploads/2025/12/4hsdmdev.svg", "https://codeforgovtech.in/wp-content/uploads/2025/12/4thsdfmdev.svg"] },
  { year: "4th Year:", role: "Team Lead", desc: "Oversees the team’s progress, coordinates tasks, and ensures smooth execution. Acts as the primary bridge between mentors and the student team.", bg: "linear-gradient(135deg, #b695d4 0%, #c8a9e0 100%)", textColor: "#2d1b4e", icons: ["https://codeforgovtech.in/wp-content/uploads/2025/12/4thfdev.svg"] },
  { year: "Working Professional:", role: "Project Mentor", desc: "Guides the team with technical direction, reviews, and best practices. Helps students align their work with real-world expectations.", bg: "linear-gradient(135deg, #ffd60a 0%, #ffed4e 100%)", textColor: "#1a1a1a", icons: ["https://codeforgovtech.in/wp-content/uploads/2025/12/4hsdmdev.svg"] }
];

const requirements = [
  { title: "Dedicated Workspace", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/dedicated_workspace.svg" },
  { title: "Faculty In-Charge & Operational Support", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/FacultyIncharge.svg" },
  { title: "Student Identification & Screening", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/student_identification.svg" },
  { title: "Alumni Involvement", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/alumini_involvement.svg" },
  { title: "Administrative & Academic Alignment", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/administartive.svg", optional: true }
];

const offerings = [
  { title: "Structured Fellowship Curriculum", desc: "Year-wise learning pathways (2nd to 4th year) with clearly defined skills and project-based training. <br/><br/><strong>Full-stack • AI/ML • GitHub workflows • DevOps • MLOps • Solution Design</strong>", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/dedicated_workspace.svg" },
  { title: "Expert Mentorship", desc: "Weekly guidance from <span class='highlight'>Tutor Mentors</span> + milestone reviews by <span class='highlight'>Project Mentors</span> from industry, research labs, and top open-source teams.", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/expertmentor.svg" },
  { title: "Real Social-Impact Projects", desc: "Curated problem statements from NGOs, government bodies, and academic partners.<br/><br/>Students build solutions that actually get deployed and make a difference.", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/realsocial.svg" },
  { title: "Team Structure & Leadership Development", desc: "Multi-year engineering squads with rotating leadership roles.<br/><br/>Students master code reviews, standups, sprint planning, and real engineering culture.", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/leadership.svg" },
  { title: "Capstone Opportunities", desc: "Top final-year performers earn <span class='highlight'>5–6 month paid internships</span> with industry partners, research labs, and advanced open-source tracks.", icon: "https://codeforgovtech.in/wp-content/uploads/2025/12/administartive.svg" }
];

const benefits = [
  { title: "For Students", list: ["Real-world AI/ML & full-stack experience", "Hands-on projects & open-source contributions", "Mentorship by industry experts & alumni", "Soft skills & engineering discipline", "Job-ready portfolio by final year", "Exposure to tech-for-good projects", "Placement readiness & industry visibility"] },
  { title: "For Organizations", list: ["Access to a pre-trained, industry-ready talent pool.", "Organization-centric model where interns work on your priority areas.", "Full-time intern engagement for a period of 6 months", "Structured collaboration: clear scoping, mentoring, reviews, and final evaluation"] },
  { title: "For Colleges", list: ["Higher Placement Outcomes", "Recognition as a Technology & Innovation Hub", "Access to Advanced Training & Mentorship", "Opportunity for Real-World Project Showcase", "Alumni Engagement & Mentorship Culture", "Better Student Retention & Learning Outcomes"] }
];

// --- COMPONENT ---

const C4GTHub = () => {
  const [animateCharts, setAnimateCharts] = useState(false);
  const [currentIntroImage, setCurrentIntroImage] = useState(0);

  useEffect(() => {
    // Triggers the bar chart animations
    const timer = setTimeout(() => setAnimateCharts(true), 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Cycles the intro images every 4 seconds
    const interval = setInterval(() => {
      setCurrentIntroImage((prev) => (prev + 1) % introImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="c4gt-hub-page">
      
      {/* HEADER BANNER */}
      <section className="hub-banner">
        <div className="hub-container">
          <h1 className="hub-title">C4GT Hub</h1>
          <div className="hub-breadcrumbs">
            <a href="https://codeforgoodtech.in/">Home</a>
            <span className="divider">/</span>
            <span className="current">C4GT Hub</span>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="hub-intro hub-container">
        <div className="intro-content">
          <h2>C4GT Hub – Code 4 Good Tech Hub</h2>
          <h3 className="intro-subtitle">Building the next generation of tech-for-good talent</h3>
          <p>
            The C4GT Hubs is a multi-year initiative by RCTS, IIIT Hyderabad, designed to build a sustainable tech talent pipeline from Tier 2 and Tier 3 engineering institutions through a hub-and-spoke model. IIIT Hyderabad serves as the anchor hub, with partner colleges as regional spokes, a model successfully implemented over the past four years with Kakinada Institute of Engineering and Technology (KIET).
          </p>
          <p>
            Students are engaged from their 2nd to 4th year through structured coursework in AI/ML, full-stack development, open-source practices, and real-world problem solving. The fellowship culminates in a six-month, full-time paid capstone internship in the final year with tech-for-good organizations, enabling a clear transition from learning to meaningful employment.
          </p>
        </div>
        
        {/* Intro Image Slider */}
        <div className="intro-image-slider">
          {introImages.map((img, idx) => (
            <img 
              key={idx} 
              src={img} 
              alt={`C4GT Hub ${idx + 1}`} 
              className={idx === currentIntroImage ? 'active' : ''} 
            />
          ))}
          <div className="slider-dots">
            {introImages.map((_, idx) => (
              <span 
                key={idx} 
                className={`dot ${idx === currentIntroImage ? 'active' : ''}`}
                onClick={() => setCurrentIntroImage(idx)}
              ></span>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT CHARTS */}
      <section className="hub-impact bg-light">
        <div className="hub-container">
          <h2 className="section-heading text-center">C4GT Hub @ KIET - 3 Year Impact</h2>
          <div className="charts-wrapper">
            {impactStats.map((stat) => (
              <div className="chart-card" key={stat.id}>
                <div className="chart-header">
                  <div className="chart-icon-wrapper">
                    <img src={stat.icon} alt={stat.title} />
                  </div>
                  <div className="chart-title">{stat.title}</div>
                </div>
                <div className="chart-body">
                  <div className="chart-grid-bg"></div>
                  <div className="chart-content">
                    <div className="chart-grid">
                      {stat.history.map((h, i) => (
                        <div className="chart-row" key={i}>
                          <div className="row-label">{h.year}</div>
                          <div className="bar-wrapper">
                            <div 
                              className="bar" 
                              style={{ width: animateCharts ? `${h.pct}%` : '0%' }}
                            >
                              <span className="bar-value">{h.val}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="chart-legend">
                  <div className="legend-item">
                    <div className="legend-box"></div>
                    <span>Count</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY CARDS */}
      <section className="hub-journey">
        <div className="hub-container">
          <h2 className="section-heading text-center">Year-wise Learning and Growth Pathway</h2>
          <p className="text-center desc-text">This layered structure creates a strong peer-learning ecosystem where every member contributes, grows, and develops industry-ready skills.</p>
          
          <div className="fellowship-journey">
            <div className="journey-cards">
              {journeyCards.map((card, idx) => (
                <div className={`journey-card ${card.className}`} key={idx}>
                  <div className="journey-badge" dangerouslySetInnerHTML={{__html: card.badge}}></div>
                  <div className="card-content">
                    <h3>{card.title}</h3>
                    <div className="journey-focus">{card.focus}</div>
                    <div className="journey-content">
                      <ul>
                        {card.list.map((item, i) => <li key={i}>{item}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TEAM ROLES */}
      <section className="hub-roles hub-container">
        <h2 className="section-heading text-center">Hub Structure</h2>
        <p className="text-center desc-text">
          Hub operates through a structured team model that mirrors real engineering environments.<br/>
          Each team is designed to ensure continuous learning, responsibility sharing, and mentorship at multiple levels.
        </p>

        <div className="roles-list">
          {teamRoles.map((role, idx) => (
            <div className="role-container" key={idx}>
              <div className="role-card" style={{ background: role.bg, color: role.textColor }}>
                <div className="level-info">
                  <div className="level-title">
                    <span className="level-year">{role.year}</span> {role.role}
                  </div>
                </div>
                <div className="level-icons">
                  {role.icons.map((icon, i) => (
                    <div className="dev-icon" key={i}>
                      <img src={icon} alt="Role icon" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="role-desc">
                <p><strong>{role.year} {role.role}</strong><br/>{role.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REQUIREMENTS */}
      <section className="hub-requirements bg-light">
        <div className="hub-container">
          <div className="req-header text-center">
            <h2 className="section-heading">What We Need from Partner Colleges</h2>
            <p>Simple, clear support to help us build strong open-source development hubs on your campus</p>
          </div>
          
          <div className="grid-layout-3">
            {requirements.map((req, idx) => (
              <div className="req-card" key={idx}>
                <div className="icon-wrapper">
                  <img src={req.icon} alt={req.title} />
                </div>
                <div className="req-title">
                  {req.title} {req.optional && <span className="optional-badge">Optional</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFERINGS */}
      <section className="hub-offerings hub-container">
        <div className="req-header text-center">
          <h2 className="section-heading">Our Offerings</h2>
          <p>A complete open-source engineering fellowship that turns students into industry-ready contributors</p>
        </div>

        <div className="grid-layout-3">
          {offerings.map((offer, idx) => (
            <div className="offering-card" key={idx}>
              <div className="icon-wrapper">
                <img src={offer.icon} alt={offer.title} />
              </div>
              <div className="offering-title">{offer.title}</div>
              <div className="offering-description" dangerouslySetInnerHTML={{ __html: offer.desc }}></div>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="hub-benefits bg-light">
        <div className="hub-container">
          <h2 className="section-heading text-center">Program Benefits</h2>
          <div className="benefits-cards">
            {benefits.map((benefit, idx) => (
              <div className="benefits-card" key={idx}>
                <h3>{benefit.title}</h3>
                <div className="benefits-content">
                  <ul>
                    {benefit.list.map((li, i) => <li key={i}>{li}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hub-cta text-center hub-container">
        <p><em>Partner with C4GT Hub and transform your campus into a center of open-source innovation.</em></p>
        <a href="https://codeforgoodtech.in/contact-us/" className="btn-primary">Become a C4GT Hub Partner</a>
      </section>

    </main>
  );
};

export default C4GTHub;