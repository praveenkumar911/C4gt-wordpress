import React from 'react';
import './DMP2025Impact.css';

const DMP2025Impact = () => {
    return (
        <main className="impact-report-page">

            {/* Page Header / Banner */}
            <section className="page-header-banner">
                <div className="banner-container">
                    <h1 className="banner-title">Dedicated Mentoring Program 2025 – Impact Report</h1>

                    <div className="breadcrumbs">
                        <a href="https://codeforgoodtech.in/" className="breadcrumb-link">Home</a>
                        <span className="divider">/</span>
                        <span className="current">Dedicated Mentoring Program 2025 – Impact Report</span>
                    </div>
                </div>
            </section>

            {/* Main Report Content (Iframe) */}
            <section className="report-content-section">
                <div className="iframe-container">
                    <iframe
                        src="https://pl-app.iiit.ac.in/rcts/c4gt/"
                        title="DMP 2025 Impact Report Dashboard"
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

export default DMP2025Impact;