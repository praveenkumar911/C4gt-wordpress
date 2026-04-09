import React from 'react';
import './Campusleader.css';

const Campusleader = () => {
  return (
    <main className="campus-leader-page">
      
      {/* HEADER BANNER */}
      <section className="cl-banner">
        <div className="cl-container">
          <h1 className="cl-title">Campus Leaders Program</h1>
          <div className="cl-breadcrumbs">
            <a href="https://codeforgoodtech.in/">Home</a>
            <span className="divider">/</span>
            <span className="current">Campus Leaders Program</span>
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="cl-intro cl-container">
        <h2 className="section-heading text-center">
          Are you passionate about technology that impacts billions of people and community building?
        </h2>
        
        <div className="text-center mt-20">
          <span className="btn-disabled">Applications Closed</span>
        </div>
        
        <div className="intro-text-box mt-40">
          <p>We have an exciting opportunity for you!</p>
          <p>
            <strong>Digital Public Infrastructure (DPI)</strong> is transforming governance and industries with game-changing initiatives like Aadhaar, UPI, CoWIN, Namma Yatri and so on. At the core of DPI are <strong>Digital Public Goods (DPGs)</strong>, such as DIVOC, MOSIP and Beckn, which are open-source tools driving these innovations. (Learn more about DPGs & DPI <a href="https://digitalpublicgoods.net/DPI-DPG-BB-Definitions.pdf" target="_blank" rel="noreferrer">here</a>.)
          </p>
          <p>At Code for Good Tech (C4GT), we’re dedicated to fostering a community of open-source contributors focused on Digital Public Goods and Tech for Good.</p>
          <p>
            Introducing the Campus Leaders Program (CLP) at C4GT! We’re looking for energetic student leaders to grow the C4GT community on college campuses. You’ll lead engaging activities and build a vibrant student network.
          </p>
          <p>Join us and help shape the future of DPGs and DPI. <strong>Become a campus leader today!</strong></p>
        </div>

        <div className="intro-image mt-40">
          <img 
            src="https://codeforgoodtech.in/wp-content/uploads/2024/07/Screenshot-2024-07-31-at-11.15.42%E2%80%AFPM-1024x345.png" 
            alt="Campus Leaders" 
            className="rounded-img shadow" 
          />
        </div>
      </section>

      {/* MAIN DETAILS GRID */}
      <section className="cl-details cl-container">
        <div className="details-grid">
          
          {/* Left Column */}
          <div className="left-col">
            <div className="content-block">
              <h2 className="sub-heading">How Does It Work?</h2>
              <p>As a Campus Leader, you’ll be part of a 10-month, part-time role, averaging around 15 hours of engagement per month. Here’s what you’ll do:</p>
              <ul>
                <li><strong>Build a Buzz Around DPGs and Open Source:</strong> Drive interest and create excitement about Digital Public Goods (DPGs) and open-source projects on your campus</li>
                <li><strong>Organize Cool Events:</strong> Set up hackathons, speaker sessions, and other fun activities to get people involved</li>
                <li><strong>Create and Share Content:</strong> Craft and spread awesome content about DPGs and Tech for good</li>
                <li><strong>Get Support:</strong> Receive all the tools and guidance you need to rock this role</li>
              </ul>
              <p>You’ll have the freedom to bring your own ideas to life while working within the program’s framework.</p>
              <p>Your mission? Be a dynamic community builder and make a real impact on your campus!</p>
            </div>

            <div className="content-block mt-40">
              <h2 className="sub-heading">Application Criteria</h2>
              <p><strong>Who Can Apply?</strong><br/>We’re looking for 2nd or 3rd-year college students who are enthusiastic, passionate and motivated!</p>
              <p><strong>What We’re Looking For:</strong></p>
              <ul>
                <li><strong>Basic Coding Skills:</strong> Comfortable using GitHub and helping with coding questions</li>
                <li><strong>Clear Communication:</strong> Good at explaining ideas in a simple and clear way</li>
                <li><strong>Event Planning Experience:</strong> Some experience organizing events or running campaigns</li>
                <li><strong>Marketing Basics:</strong> Understanding of basic marketing principles</li>
                <li><strong>Strong Network:</strong> Ability to make use of your existing connections</li>
              </ul>
              <p><strong>Mindset:</strong></p>
              <ul>
                <li><strong>Passion for Open Source:</strong> Excited about open-source projects and their potential</li>
                <li><strong>Driven to Make an Impact:</strong> Eager to make a difference and contribute meaningfully</li>
              </ul>
            </div>

            <div className="content-block mt-40">
              <h2 className="sub-heading">Monthly Activities</h2>
              <p>Here’s what you’ll do each month:</p>
              <ol className="custom-list">
                <li><strong>Write a Blog Post:</strong> Create an insightful draft about C4GT initiatives or open-source topics</li>
                <li><strong>Pick One of These Activities:</strong>
                  <ul>
                    <li><strong>Hackathon:</strong> Organize a fun, fast-paced coding event to solve problems and build cool projects</li>
                    <li><strong>Learning Talks:</strong> Set up sessions to share and learn new skills with your peers</li>
                    <li><strong>Meetup with C4GT DevRel:</strong> Have a chat with the C4GT Developer Relations team for tips and feedback</li>
                    <li><strong>Onboard Contributors:</strong> Help bring more people into the C4GT community and get them excited about contributing to DPGs and tech-for-good projects</li>
                  </ul>
                </li>
              </ol>
              <p>Have fun making an impact with these activities each month!</p>
            </div>
          </div>

          {/* Right Column */}
          <div className="right-col">
            <div className="content-block">
              <h2 className="sub-heading">Rewards & Incentives</h2>
              <p>Get rewarded while making a difference!<br/>Here’s what you can look forward to as a Campus Leader:</p>
              <ul>
                <li><strong>Professional Growth:</strong> Boost your skills, get hands-on experience, and build your network through exciting open-source projects and collaboration with industry experts</li>
                <li><strong>Welcome Goodies:</strong> Enjoy some cool welcome items when you join us!</li>
                <li><strong>Free Ticket to DPG Dialogues:</strong> Get an invitation to attend <a href="https://codeforgovtech.in/initiatives/dpg-dialogues/" target="_blank" rel="noreferrer">DPG Dialogues</a> at no cost</li>
                <li><strong>Quarterly Swag:</strong> If you hit a rating of 4 or higher each quarter, you’ll score some awesome C4GT swag and goodies</li>
                <li><strong>Campus Leader of the Quarter:</strong>
                  <ul className="nested-list">
                    <li>Rewards worth ₹ 7500 including cash prize and wearables!</li>
                    <li>1:1 Session with a DPG/DPI Industry Leader: Get professional guidance and insights</li>
                    <li>Community Shoutout: Be recognized publicly as the Campus Leader of the Quarter</li>
                  </ul>
                </li>
                <li><strong>Consistent Excellence:</strong> If you maintain a rating of 4 or higher in at least 2 out of 3 quarters, you’ll receive:
                  <ul className="nested-list">
                    <li>Appreciation Certificate: From the C4GT team</li>
                    <li>Letter of Recommendation: To highlight your achievements</li>
                  </ul>
                </li>
              </ul>
            </div>

            <div className="content-block mt-40">
              <img 
                src="https://codeforgoodtech.in/wp-content/uploads/2024/08/Screenshot-2024-08-21-at-10.08.39%E2%80%AFAM-1024x442.png" 
                alt="Rewards and Swag" 
                className="rounded-img shadow" 
              />
            </div>

            <div className="content-block text-center mt-40 bg-light-pink padding-30 rounded-box shadow">
              <h2 className="sub-heading text-center">Ready to Lead and Build your Community?</h2>
              <p>If you’re excited to make an impact and shape the future of open-source Digital Public Goods, apply now to become a C4GT Campus Leader! Dive in and start contributing to a world full of opportunities.</p>
              <div className="mt-20">
                <span className="btn-disabled">Applications Closed</span>
              </div>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
};

export default Campusleader;