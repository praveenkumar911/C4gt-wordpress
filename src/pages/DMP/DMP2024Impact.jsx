import React from 'react';
import './DMP2024Impact.css';

// --- DATA ARRAYS (Extracted from HTML) ---

const projects = [
  { title: "Retraining and caching pipelines for improved bot retrieval", contributor: "Renuka B", link: "https://codeforgovtech.in/completed-project/sunbird-virtual-assistant/", bg: "https://codeforgovtech.in/wp-content/uploads/2024/02/Tekdi-1.png" },
  { title: "AI-powered chat interface for iGOT Karmayogi", contributor: "Mansi Dwivedi", link: "https://codeforgovtech.in/completed-project/igot-karmayogi/", bg: "https://codeforgovtech.in/wp-content/uploads/2024/10/MeitY_logo.png" },
  { title: "Reliable Public Transport Information Chatbot", contributor: "Kompal Layal", link: "https://codeforgovtech.in/completed-project/jan-sahaiyak/", bg: "https://codeforgovtech.in/wp-content/uploads/2024/02/SamagraX-scaled.webp" },
  { title: "Miniaturising Bhashini's ASR model", contributor: "Aryan Sharma", link: "https://codeforgovtech.in/completed-project/nipun-lakshya-app/", bg: "https://codeforgovtech.in/wp-content/uploads/2024/10/Bhashini_logo.webp" },
  { title: "Seamless Patient Details Lookup through Facial Recognition", contributor: "Thejas Raja Elandassery", link: "https://codeforgovtech.in/completed-project/amrit-mobile/", bg: "https://codeforgovtech.in/wp-content/uploads/2024/10/Piramal_Swasthya_logo.jpg" }
];

const metrics = [
  { value: "70", label: "Products" },
  { value: "10+", label: "Domains" },
  { value: "7", label: "Countries" },
  { value: "42", label: "Organizations" },
  { value: "2634", label: "Proposals Received" },
  { value: "646", label: "Colleges" },
  { value: "19", label: "States" },
  { value: "94", label: "College Students" },
  { value: "9", label: "Professionals" },
  { value: "19", label: "Angel Mentors" },
  { value: "1400+", label: "Hours of Monitoring" },
  { value: "62", label: "Mentors" },
  { value: "80", label: "Coding Projects" },
  { value: "25k+", label: "Hours of Coding" },
  { value: "10", label: "Design Projects" },
  { value: "90", label: "Production Ready Projects" },
  { value: "60+", label: "Maintainer Ready Contributors" }
];

const testimonials = [
  { text: "DMP gave me industrial level experience and helped me level-up my technical skills. I got a lot of recognition for my work from Mojaloop. However, the biggest takeaway for me is that I want to continue working in the social impact sector & continue helping others.", name: "Shuchita Prakash", title: "DMP 2024 Contributor, Mojaloop", img: "https://codeforgoodtech.in/wp-content/uploads/2024/10/6.png" },
  { text: "India will depend on young talent as found in the C4GT program to build Good Tech products to run the digital infrastructure in the country for a billion people.", name: "Pramod Varma", title: "Chief Architect, Aadhar & IndiaStack", img: "https://codeforgoodtech.in/wp-content/uploads/2024/10/1-1.png" },
  { text: "It was a great experience working with the C4GT team. This program not only helps students to know about contributing on production code, but also helps code-maintainers in increasing their commitment teaching newer contributors & creating a community from it.", name: "Shree Vatsa N", title: "DMP 2024 Mentor, Dhiway", img: "https://codeforgoodtech.in/wp-content/uploads/2024/10/2.png" },
  { text: "Our overall experience was fantastic, educative, productive and ensured everything we had hoped for. The impact we were able to create was not just an educational & technical impact but also the ecosystem impact & wider adoption impact.", name: "Manu Sheel Gupta", title: "DMP 2024 Mentor, SEETA", img: "https://codeforgoodtech.in/wp-content/uploads/2024/10/3.png" },
  { text: "Because of resource constraints, we are not able to explore some projects. Through C4GT we are able to build for more use cases through quality contributors.", name: "Kavita K", title: "DMP 2024 Mentor, ConveGenius", img: "https://codeforgoodtech.in/wp-content/uploads/2024/10/4.png" },
  { text: "I would strongly urge anyone who is interested in DMP to take part as it will not only sharpen your technical skills but also put you in contact with a community that will really help you in the long run.", name: "Vandit Tyagi", title: "DMP 2024 Contributor, Belongg", img: "https://codeforgoodtech.in/wp-content/uploads/2024/10/5.png" }
];

const codingPartners = [
  "https://codeforgoodtech.in/wp-content/uploads/2024/10/Mifos_Initiative_logo.webp", "https://codeforgoodtech.in/wp-content/uploads/2024/10/PlanetRead_logo-e1730096605747.jpeg", "https://codeforgoodtech.in/wp-content/uploads/2024/10/a2i_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Tattle_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Zenysis_Technologies_logo.jpg", "https://codeforgoodtech.in/wp-content/uploads/2024/10/UNICEF_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Open_Function_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/PolicyEngine_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Avanti_Fellows_logo.jpg", "https://codeforgoodtech.in/wp-content/uploads/2024/10/FIDE_logo.jpg", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Reap_benefit_logo-removebg-preview.png", "https://codeforgoodtech.in/wp-content/uploads/2024/02/samanvay-v2.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Shikshalokam_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Swasth_Alliance_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Project_Tech4Dev_logo-scaled.webp", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Piramal_Swasthya_logo.jpg", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Arghyam_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Belongg_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/IDinsight_logo.jpg", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Haqdarshak_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Sugarlabs_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Tekdi_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/SamagraX_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/02/National-Health-Authority-.webp", "https://codeforgoodtech.in/wp-content/uploads/2024/02/EKStep_Logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Blockster_Labs_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Protean_logo.webp", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Bhashini_logo.webp", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Mojaloop_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/eGov_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Zendalona_logo.jpeg", "https://codeforgoodtech.in/wp-content/uploads/2024/10/SDM_Varansi_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/MeitY_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Convegenius_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/02/Dhiway.webp"
];

const designPartners = [
  "https://codeforgoodtech.in/wp-content/uploads/2024/10/Win_over_cancer_logo.jpg", "https://codeforgoodtech.in/wp-content/uploads/2024/10/SamagraX_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Protean_logo.webp", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Dimagi_logo.webp", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Tattle_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Reap_benefit_logo-removebg-preview.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Shikshalokam_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Cranberry_fit_logo.webp", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Armman_logo.png", "https://codeforgoodtech.in/wp-content/uploads/2024/10/thoughtworks_logo.jpg", "https://codeforgoodtech.in/wp-content/uploads/2024/10/Digital_green_logo.webp"
];

// --- COMPONENT ---

const DMP2024Impact = () => {
  return (
    <main className="dmp2024-page">
      
      {/* HEADER BANNER */}
      <section className="dmp-banner">
        <div className="dmp-container">
          <h1 className="dmp-title">Dedicated Mentoring Program 2024 – Impact Report</h1>
          <div className="dmp-breadcrumbs">
            <a href="https://codeforgoodtech.in/">Home</a>
            <span className="divider">/</span>
            <span className="current">Dedicated Mentoring Program 2024 – Impact Report</span>
          </div>
        </div>
      </section>

      {/* INTRO & VIDEO */}
      <section className="dmp-intro dmp-container">
        <div className="dmp-video-wrapper">
          <div className="video-container" style={{backgroundImage: `url(https://codeforgoodtech.in/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-27-at-1.21.51-PM.jpeg)`}}>
             {/* Note: In a real app, clicking this would swap the image for the actual iframe. For simplicity, we'll render the iframe directly over the image. */}
             <iframe 
                src="https://www.youtube.com/embed/HtkpJCMDEbM?autoplay=0&rel=0" 
                title="DMP Video" 
                allowFullScreen
             ></iframe>
          </div>
        </div>
        <div className="dmp-intro-text">
          <p>Since 2022, <strong><span style={{color: '#880263'}}>Code for Good Tech (C4GT)’s Dedicated Mentoring Program (DMP)</span></strong> has empowered students and working professionals to contribute to critical open-source tech projects that have population-scale impact. Over three months, contributors work with Digital Public Good (DPG) and Tech for Good organizations, receiving 1:1 mentorship from industry experts from these organizations or from “Angel Mentors” who are volunteers from the C4GT community.</p>
          <p>DMP offers a unique chance to dive into real-world projects, gain insights from ecosystem leaders, and grow through peer learning, making it a transformative journey for aspiring tech innovators.</p>
        </div>
      </section>

      {/* PROJECTS CAROUSEL */}
      <section className="dmp-projects dmp-container">
        <div className="projects-scroll-container">
          {projects.map((proj, idx) => (
            <a href={proj.link} target="_blank" rel="noreferrer" key={idx} className="project-card" style={{ backgroundImage: `url(${proj.bg})` }}>
              <div className="project-overlay">
                <h3>{proj.title}</h3>
                <p>Contributor - {proj.contributor}</p>
              </div>
            </a>
          ))}
        </div>
        <div className="view-all-btn-wrapper">
          <a href="https://codeforgoodtech.in/dedicated-mentoring-program-2024-all-projects/" className="btn-primary">View All Projects</a>
        </div>
      </section>

      {/* IMPACT METRICS */}
      <section className="dmp-metrics dmp-container">
        <div className="metrics-grid">
          {metrics.map((metric, idx) => (
            <div className="metric-box" key={idx}>
              <h2 className="metric-value">{metric.value}</h2>
              <p className="metric-label">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="dmp-testimonials dmp-container">
        <div className="testimonial-scroller">
          <div className="testimonial-track">
            {/* Duplicated for infinite scrolling */}
            {[...testimonials, ...testimonials].map((test, idx) => (
              <div className="testimonial-card-horizontal" key={idx}>
                <div className="testimonial-image">
                  <img src={test.img} alt={test.name} />
                </div>
                <div className="testimonial-content">
                  <p className="testimonial-text">"{test.text}"</p>
                  <h4 className="testimonial-name">{test.name}</h4>
                  <span className="testimonial-title">{test.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="dmp-partners dmp-container">
        <h2 className="section-title">Partner Organizations for DMP 2024</h2>
        
        <h3 className="track-title">Coding Track</h3>
        <div className="partner-grid">
          {codingPartners.map((logo, idx) => (
             <div className="partner-logo" key={`code-${idx}`}>
               <img src={logo} alt="Partner Logo" loading="lazy" />
             </div>
          ))}
        </div>

        <h3 className="track-title" style={{ marginTop: '40px' }}>Product Usability & Design Track</h3>
        <div className="partner-grid">
          {designPartners.map((logo, idx) => (
             <div className="partner-logo" key={`design-${idx}`}>
               <img src={logo} alt="Partner Logo" loading="lazy" />
             </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="dmp-cta dmp-container">
        <a href="https://docs.google.com/forms/d/e/1FAIpQLSd6MYUwi4AT0Nl5KFWUaASPCCw4OcHO4qpd8hHmcHeJQ-Fc8w/viewform" target="_blank" rel="noreferrer" className="btn-primary">
          + Get in early as an Organization for DMP 2025
        </a>
      </section>

    </main>
  );
};

export default DMP2024Impact;