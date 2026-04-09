import './PartnersCollective.css'

const academicPartners = [
  {
    name: 'IIT Delhi',
    logo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/Indian_Institute_of_Technology_Delhi_Logo.svg.png',
  },
  {
    name: 'IIT Madras',
    logo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/IIT_Madras_Logo.svg.png',
  },
  {
    name: 'IIIT Delhi',
    logo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/IIIT-Delhi_Insignia.svg.png',
  },
  {
    name: 'NSUT',
    logo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/NSUT_logo.png',
  },
  {
    name: 'The George Washington University',
    logo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/George-Washington-University-Logo-2048x1152.png',
  },
]

const ecosystemPartners = [
  {
    name: 'GitHub',
    logo: 'https://codeforgoodtech.in/wp-content/uploads/2024/02/image-5430.png',
  },
  {
    name: 'Digital Public Goods Alliance',
    logo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/DPGoods.png',
  },
  {
    name: 'National Health Authority',
    logo: 'https://codeforgoodtech.in/wp-content/uploads/2024/02/National-Health-Authority-.webp',
  },
  {
    name: 'Mifos',
    logo: 'https://codeforgoodtech.in/wp-content/uploads/2024/10/Mifos_Initiative_logo.webp',
  },
  {
    name: 'MOSIP',
    logo: 'https://codeforgoodtech.in/wp-content/uploads/2024/01/mosipn-logo.png',
  },
]

export default function PartnersCollective() {
  return (
    <section className="partners-collective section-padding" id="partners-collective">
      <div className="container">
        <h2 className="collective-header">C4GT PARTNERS COLLECTIVE</h2>
        <p className="collective-desc">
          C4GT collaborates with leading academic institutions and global ecosystem organizations to strengthen the digital public goods (DPG) and tech-for-good ecosystem. Our partners bring technical expertise, community networks, research capabilities, and open-source leadership to advance DPG, DPI, and tech-for-good initiatives. Together, they convene quarterly to guide strategy and ensure alignment with evolving sector needs.
        </p>

        <div className="collective-grid">
          <div className="partner-group">
            <h3 className="group-title">Academic Partners</h3>
            <div className="partner-logos-row">
              {academicPartners.map((p, i) => (
                <div key={i} className="partner-logo-box">
                  <img
                    src={p.logo}
                    alt={p.name}
                    onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='block'; }}
                  />
                  <span className="partner-fallback-name" style={{ display: 'none' }}>{p.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="partner-group">
            <h3 className="group-title">Ecosystem Partners</h3>
            <div className="partner-logos-row">
              {ecosystemPartners.map((p, i) => (
                <div key={i} className="partner-logo-box">
                  <img
                    src={p.logo}
                    alt={p.name}
                    onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='block'; }}
                  />
                  <span className="partner-fallback-name" style={{ display: 'none' }}>{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
