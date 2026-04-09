import React from 'react';
import './Community.css';

const Community = () => {
  return (
    <main className="community-page">
      {/* HEADER BANNER */}
      <section className="community-banner">
        <div className="community-container">
          <h1 className="banner-title">Open Community Projects</h1>
          <div className="breadcrumbs">
            <a href="https://codeforgoodtech.in/">Home</a>
            <span className="divider">/</span>
            <span className="current">Open Community Projects</span>
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="community-intro community-container">
        <div className="intro-text">
          <div className="double-heading">
            <h2>Open Community Projects</h2>
          </div>
          <p>
            Explore a variety of projects around DPGs/DPI & Tech for Good spanning different domains, complexities, and technical skills on the C4GT Community Projects Listing page.
          </p>
          <p>
            If you’re eager to make a positive impact through technology while enhancing your skills, delve into the projects below and start contributing!
          </p>
          <div className="intro-buttons">
            <a 
              href="https://github.com/Code4GovTech/C4GT/wiki/Get-Started-with-your-Open%E2%80%90Source-Contributions" 
              target="_blank" 
              rel="noreferrer" 
              className="btn-primary"
            >
              How to start contributing
            </a>
            <a 
              href="https://discord.com/invite/V3Aa9qk4Wt" 
              target="_blank" 
              rel="noreferrer" 
              className="btn-primary"
            >
              Join the Community
            </a>
          </div>
        </div>
        <div className="intro-image-wrapper">
          <img 
            src="https://codeforgoodtech.in/wp-content/uploads/2024/02/Rectangle-161123340-3.png" 
            alt="Community Working" 
            className="main-image"
          />
          <img 
            src="https://codeforgoodtech.in/wp-content/uploads/2024/03/Pattern.svg" 
            alt="Decorative Pattern" 
            className="pattern-overlay"
          />
        </div>
      </section>

      {/* IFRAME SECTION */}
      <section className="community-iframe-section">
        <div className="community-container">
          <h3 className="mobile-only-heading">Code For GoodTech Community Projects</h3>
          <div className="iframe-wrapper">
            <iframe 
              src="https://app.codeforgovtech.in/c4gt23/communityProgram" 
              title="Code For GovTech Community Projects"
              width="100%"
              height="800"
              style={{ border: 'none', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* STANDARDS & POINTS SYSTEM SECTION */}
      <section className="standards-points-section bg-light">
        <div className="community-container">
          <div className="cards-grid">
            
            {/* Standards & Frameworks Card */}
            <div className="info-card">
              <h2 className="card-header-title">Standards & Frameworks</h2>
              <div className="card-body">
                <div className="card-icon">
                  {/* Using a standard SVG icon to represent templates/frameworks */}
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#880163" width="60" height="60">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                  </svg>
                </div>
                <div className="card-content">
                  <h3>Standardized Template for Issue Tickets</h3>
                  <p>
                    A standard taxonomy has been created for problem statements (or issue tickets) on GitHub, to enable easy discovery of issue tickets by interested contributors and also make the process of listing issue tickets more convenient for the organizations.
                  </p>
                  <a 
                    href="https://github.com/Code4GovTech/C4GT/blob/main/.github/ISSUE_TEMPLATE/c4gt.md" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="btn-primary btn-sm"
                  >
                    Click Here
                  </a>
                </div>
              </div>
            </div>

            {/* DPG Points System Card */}
            <div className="info-card">
              <h2 className="card-header-title">DPG Points System</h2>
              <div className="card-body">
                <div className="card-icon">
                  {/* Using a standard SVG icon to represent rewards/points */}
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#880163" width="60" height="60">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                </div>
                <div className="card-content">
                  <h3>DPG Points System</h3>
                  <p>
                    To incentivize and reward the contributors in the community, an incentivization framework has been introduced. The core of this framework is a gamified points system that rewards contributors for every issue ticket that they successfully solve. As contributors solve more tickets and score more points, they get access to increasing levels of rewards, starting from badges and certificates, all the way up to one-on-one office hours with industry experts.
                  </p>
                  <a 
                    href="https://github.com/Code4GovTech/C4GT/wiki/Point-System-for-Contributors" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="btn-primary btn-sm"
                  >
                    Click Here
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Community;