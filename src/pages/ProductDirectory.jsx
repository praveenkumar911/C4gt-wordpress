import React from 'react';
import './ProductDirectory.css';

const ProductDirectory = () => {
  return (
    <main className="product-directory-page">
      
      {/* HEADER BANNER */}
      <section className="pd-banner">
        <div className="pd-container">
          <h1 className="banner-title">Product Directory</h1>
          <div className="breadcrumbs">
            <a href="https://codeforgoodtech.in/">Home</a>
            <span className="divider">/</span>
            <span className="current">Product Directory</span>
          </div>
        </div>
      </section>

      {/* INTRO TEXT & CTA */}
      <section className="pd-intro pd-container">
        <div className="intro-content">
          <p>
            Code for Good Tech (C4GT) has compiled a Product Directory featuring impactful Tech-for-Good projects and Digital Public Goods (DPGs). This directory is a dynamic resource, continuously updated to showcase innovative solutions driving social impact.
          </p>
          <p>
            We invite organizations to feature their projects and join our growing ecosystem!
          </p>
          <div className="cta-wrapper">
            <a 
              href="https://airtable.com/appxU53j2c7jYqC8i/shrG9E0pI5l5f35m5" 
              target="_blank" 
              rel="noreferrer" 
              className="btn-primary"
            >
              To add your project - Click here
            </a>
          </div>
        </div>
      </section>

      {/* EMBEDDED DIRECTORY IFRAME */}
      <section className="pd-iframe-section">
        <div className="pd-container">
          <div className="iframe-wrapper">
            <iframe 
              src="https://pl-app.iiit.ac.in/rcts/c4gt/products-directory" 
              title="Code for Good Tech - Product Directory"
              width="100%" 
              height="900" 
              style={{ border: 'none', overflow: 'hidden' }}
              scrolling="no"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

    </main>
  );
};

export default ProductDirectory;