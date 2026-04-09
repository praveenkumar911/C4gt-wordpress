import React from 'react';
import './Events.css';

const Events = () => {
  return (
    <main className="events-page">
      
      {/* HEADER BANNER */}
      <section className="events-banner">
        <div className="events-container">
          <h1 className="banner-title">Events</h1>
          <div className="breadcrumbs">
            <a href="https://codeforgoodtech.in/">Home</a>
            <span className="divider">/</span>
            <span className="current">Events</span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT SECTION */}
      <section className="events-content events-container">
        <div className="events-grid">
          
          <div className="events-text-col">
            <h2 className="section-title">DPG Dialogues</h2>
            <p>
              DPG Dialogues is India’s flagship conference at the intersection of technology, policy, and social impact. It brings together coders, builders, policymakers, and global leaders to showcase how Digital Public Goods (DPGs) and Digital Public Infrastructure (DPI) can drive inclusive and sustainable transformation.
            </p>
            <div className="events-action">
              <a 
                href="https://dpgdialogues.com/" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-primary"
              >
                DPG 2025
              </a>
            </div>
          </div>
          
          <div className="events-image-col">
            <img 
              src="https://codeforgoodtech.in/wp-content/uploads/2026/03/DPG-D-Logo.png" 
              alt="DPG Dialogues Logo" 
              className="events-logo"
            />
          </div>

        </div>
      </section>

    </main>
  );
};

export default Events;