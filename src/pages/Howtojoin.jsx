import React from 'react';
import './Howtojoin.css';

const Howtojoin = () => {
  return (
    <main className="howtojoin-page">
      {/* HEADER BANNER */}
      <section className="htj-banner">
        <div className="htj-container">
          <h1 className="banner-title">How to Join</h1>
          <div className="breadcrumbs">
            <a href="https://codeforgoodtech.in/">Home</a>
            <span className="divider">/</span>
            <span className="current">How to Join</span>
          </div>
        </div>
      </section>

      {/* INTRO CTA SECTION */}
      <section className="htj-intro htj-container text-center">
        <div className="intro-cta-wrapper">
          <a 
            href="https://github.com/Code4GovTech/C4GT/wiki/How-to-participate-as-an-organisation" 
            target="_blank" 
            rel="noreferrer" 
            className="btn-primary btn-large"
          >
            New to C4GT? Let’s Get You Started
          </a>
          <p className="intro-subtext mt-20">
            We help new partner organisations onboard quickly through guided sprints, enabling you to post low-complexity tasks on our Open Community table.
          </p>
        </div>
      </section>

      {/* DEDICATED MENTORING PROGRAM */}
      <section className="htj-split-section htj-container">
        <div className="split-text">
          <h2 className="section-title">Dedicated Mentoring Program</h2>
          <p>
            The <strong>Dedicated Mentoring Program (DMP)</strong> enables students and early-career professionals to work on live, open-source projects with tech-for-good organizations. Through a <strong>structured 3 month, 1:1 mentorship model</strong>, contributors engage deeply with real-world challenges across domains such as livelihoods, education, health, urban governance and other domains.
          </p>
        </div>
        <div className="split-image">
          <img 
            src="https://codeforgoodtech.in/wp-content/uploads/2025/04/DSC01393-1024x683.jpg" 
            alt="Dedicated Mentoring Program" 
          />
        </div>
      </section>

      {/* IMPACT FELLOWSHIP PROGRAM (IFP) */}
      <section className="htj-split-section reverse htj-container">
        <div className="split-text">
          <h2 className="section-title">IFP</h2>
          <p>
            The C4GT Impact Fellowship Program enables organisations to engage a pre-trained, industry-ready talent pool to advance their priority tech-for-good initiatives. Designed as a structured, 5-month full-time engagement, the fellowship provides organisations with skilled interns trained in AI/ML, full-stack development, and open-source practices, supported throughout by RCTS IIIT Hyderabad. With clear scoping, regular reviews, and dedicated mentorship, organisations gain reliable execution capacity, fresh perspectives, and long-term contributors who can strengthen the development of high-impact digital solutions.
          </p>
        </div>
        <div className="split-image">
          <img 
            src="https://codeforgoodtech.in/wp-content/uploads/2025/03/Screenshot-2025-03-20-at-5.44.04%E2%80%AFPM.png" 
            alt="Impact Fellowship Program" 
          />
        </div>
      </section>

      {/* WHAT ORGS GET (DMP & IFP) */}
      <section className="htj-benefits bg-light">
        <div className="htj-container">
          <div className="benefits-header text-center">
            <h2 className="section-title">What Organizations get</h2>
            <p className="subtitle">NGOs | NPOs | IDPGs | Tech-for-good orgs</p>
          </div>
          <div className="benefits-grid grid-4">
            <div className="benefit-card">
              <div className="icon-wrap">
                <svg viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 002 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10z"/></svg>
              </div>
              <h4>Structured Project delivery | 3 months</h4>
            </div>
            <div className="benefit-card">
              <div className="icon-wrap">
                <svg viewBox="0 0 24 24"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"/></svg>
              </div>
              <h4>Fresh Talent & Innovation Pipeline</h4>
            </div>
            <div className="benefit-card">
              <div className="icon-wrap">
                <svg viewBox="0 0 24 24"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>
              </div>
              <h4>Access to Skilled Student Contributors</h4>
            </div>
            <div className="benefit-card">
              <div className="icon-wrap">
                <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z"/></svg>
              </div>
              <h4>Leverage Community-driven contributions</h4>
            </div>
          </div>
        </div>
      </section>

      {/* OPEN COMMUNITY */}
      <section className="htj-split-section reverse htj-container">
        <div className="split-text">
          <h2 className="section-title">Open Community</h2>
          <p>
            The C4GT Open Community enables year-round collaboration between partner organizations and contributors, fostering organic engagement beyond structured programs. Organizations can post low-complexity tasks and feature requests, which are taken up by a skilled and motivated contributor community. This model enables organizations to engage and build a strong community while getting issues resolved, and allows contributors to work on real-world projects, collectively fostering a sustainable ecosystem in the long run.
          </p>
          <div className="highlight-box mt-20">
            <p>
              <strong>Onboarding Sprints</strong><br/>
              <em>For organizations newly joining the C4GT ecosystem, we run dedicated onboarding sprints. A contributor from our community is assigned to solve a low-complexity issue, demonstrating how C4GT workflows operate and showcasing the quality and collaboration standards our contributors bring.</em>
            </p>
          </div>
        </div>
        <div className="split-image">
          <img 
            src="https://codeforgoodtech.in/wp-content/uploads/2026/01/WhatsApp-Image-2026-01-27-at-5.10.53-PM-1024x682.jpeg" 
            alt="Open Community" 
          />
        </div>
      </section>

      {/* WHAT ORGS GET (OPEN COMMUNITY) */}
      <section className="htj-benefits bg-light">
        <div className="htj-container">
          <div className="benefits-header text-center">
            <h2 className="section-title">What Organizations get</h2>
            <p className="subtitle">NGOs | NPOs | IDPGs | Tech-for-good orgs</p>
          </div>
          <div className="benefits-grid grid-3">
            <div className="benefit-card">
              <div className="icon-wrap">
                <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z"/></svg>
              </div>
              <h4>Reliable community contributions for low-complexity issues and enhancements</h4>
            </div>
            <div className="benefit-card">
              <div className="icon-wrap">
                <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              </div>
              <h4>Increase product visibility within a growing ecosystem</h4>
            </div>
            <div className="benefit-card">
              <div className="icon-wrap">
                <svg viewBox="0 0 24 24"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg>
              </div>
              <h4>Sustained maintenance and growth through long-term contributor engagement</h4>
            </div>
          </div>
        </div>
      </section>

      {/* ONBOARDING */}
      <section className="htj-split-section htj-container">
        <div className="split-text">
          <h2 className="section-title">OnBoarding</h2>
          <p>
            We run onboarding sprints for new partner organizations, where they can post low-complexity tickets on our Open Community table. We then match these tasks with contributors from our existing community and ensure they are resolved. This helps organizations experience the quality and reliability of our contributor network firsthand and encourages deeper engagement with us going forward.
          </p>
        </div>
        <div className="split-image">
          <img 
            src="https://codeforgoodtech.in/wp-content/uploads/2025/04/Screenshot-2025-04-03-at-3.50.31%E2%80%AFPM.png" 
            alt="Onboarding Workflow" 
            className="contain-img"
          />
        </div>
      </section>

      {/* C4GT HUBS */}
      <section className="htj-split-section reverse htj-container">
        <div className="split-text">
          <h2 className="section-title">C4GT Hubs</h2>
          <p>
            C4GT Hubs is a multi-year initiative curated by RCTS, IIIT Hyderabad, designed to build a deep and sustainable tech talent pipeline from Tier 2 and Tier 3 engineering institutions.
          </p>
          <p>
            Following a hub-and-spoke model where IIIT Hyderabad serves as the anchor hub and partner colleges act as regional spokes, students are engaged from their 2nd to 4th year through structured learning in AI/ML, full-stack development, open-source practices, and real-world problem solving. The program culminates in a six-month, paid capstone internship with Tech-for-Good organizations, creating a clear pathway from learning to meaningful employment.
          </p>
          <div className="mt-20">
            <p className="note-text">
              <em><strong>Note:</strong> C4GT Hubs is a restricted pathway, open exclusively to students from partner colleges within the hub network.</em>
            </p>
          </div>
        </div>
        <div className="split-image">
          <img 
            src="https://codeforgoodtech.in/wp-content/uploads/2026/01/c4gt_hub-1024x684.jpeg" 
            alt="C4GT Hubs" 
          />
        </div>
      </section>

    </main>
  );
};

export default Howtojoin;