import React from 'react';
import './DMP.css';

const DMP = () => {
  return (
    <main className="dmp-page">
      
      {/* Page Header / Banner */}
      <section className="page-header-banner">
        <div className="banner-container">
          <h1 className="banner-title">Dedicated Mentoring Program</h1>
          
          <div className="breadcrumbs">
            <a href="https://codeforgoodtech.in/" className="breadcrumb-link">Home</a>
            <span className="divider">/</span>
            <span className="current">Dedicated Mentoring Program</span>
          </div>
        </div>
      </section>

      {/* Main Report Content (Iframe) */}
      <section className="report-content-section">
        <div className="iframe-container">
          <iframe 
            src="https://pl-app.iiit.ac.in/rcts/c4gt/dmp-a" 
            title="Dedicated Mentoring Program Content"
            width="100%" 
            height="1000" 
            style={{ border: 'none', overflow: 'auto' }}
            allowFullScreen
          ></iframe>
        </div>
      </section>

    </main>
  );
};

export default DMP;