import React from 'react';
import './Partners.css';

const partnerLogos = [
  { id: 'unicef', url: 'http://codeforgoodtech.in/wp-content/uploads/2024/10/UNICEF_logo.png', alt: 'UNICEF' },
  { id: 'mifos', url: 'http://codeforgoodtech.in/wp-content/uploads/2025/12/mifos_logo_icon_170951.webp', alt: 'Mifos' },
  { id: 'bhashini', url: 'http://codeforgoodtech.in/wp-content/uploads/2025/12/Bhashini_new.png', alt: 'Bhashini' },
  { id: 'mosip', url: 'http://codeforgoodtech.in/wp-content/uploads/2024/01/mosipn-logo.png', alt: 'MOSIP' },
  { id: 'piramal', url: 'http://codeforgoodtech.in/wp-content/uploads/2025/12/piramal-bg.png', alt: 'Piramal' },
  { id: 'partner2', url: 'http://codeforgoodtech.in/wp-content/uploads/2024/03/2.png', alt: 'Partner 2' },
  { id: 'partner3', url: 'http://codeforgoodtech.in/wp-content/uploads/2024/03/3.png', alt: 'Partner 3' },
  { id: 'partner4', url: 'http://codeforgoodtech.in/wp-content/uploads/2024/03/4.png', alt: 'Partner 4' },
  { id: 'partner5', url: 'http://codeforgoodtech.in/wp-content/uploads/2024/03/5.png', alt: 'Partner 5' },
  { id: 'partner6', url: 'http://codeforgoodtech.in/wp-content/uploads/2024/03/6.png', alt: 'Partner 6' },
  { id: 'partner7', url: 'http://codeforgoodtech.in/wp-content/uploads/2024/03/7.png', alt: 'Partner 7' },
];

const Partners = () => {
  return (
    <section className="partner-org-section">
      <div className="partner-org-container">

        <div className="partner-org-header">
          <h2>PARTNER ORGANIZATIONS</h2>
        </div>

        <div className="partner-carousel-wrapper">
          <div className="partner-carousel-track">

            {/* First set of logos */}
            {partnerLogos.map((logo, index) => (
              <div key={`first-${logo.id}-${index}`} className="partner-logo-slide">
                <div className="image-wrapper">
                  <img src={logo.url} alt={`${logo.alt} logo`} loading="lazy" />
                </div>
              </div>
            ))}

            {/* Second identical set of logos to create the seamless infinite scroll illusion */}
            {partnerLogos.map((logo, index) => (
              <div key={`second-${logo.id}-${index}`} className="partner-logo-slide">
                <div className="image-wrapper">
                  <img src={logo.url} alt={`${logo.alt} logo`} loading="lazy" />
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};

export default Partners;