import './HowItWorks.css'

const steps = [
  {
    number: '01',
    title: 'Explore Projects',
    desc: 'Discover DPG projects across various domains like healthcare, education, agriculture and more.',
    icon: 'fa-search',
  },
  {
    number: '02',
    title: 'Engage with Mentors',
    desc: 'Get guidance from industry experts and contributors who are building for population scale.',
    icon: 'fa-users',
  },
  {
    number: '03',
    title: 'Build solutions',
    desc: 'Develop and contribute code, documentation, or design to real-world tech-for-good projects.',
    icon: 'fa-code-branch',
  },
  {
    number: '04',
    title: 'Create impact',
    desc: 'See your contributions drive meaningful change and empower millions of citizens.',
    icon: 'fa-globe',
  },
]

const initiatives = [
  {
    icon: 'fa-star',
    color: '#880163',
    title: 'Dedicated Mentoring Program',
    desc: '1:1 mentorship for 2-3 months with stipend to work on DPG projects.',
    href: 'https://codeforgoodtech.in/dedicated-mentoring-program/',
  },
  {
    icon: 'fa-users-cog',
    color: '#BE9C06',
    title: 'Open Community',
    desc: 'Year-round contributions to tech-for-good projects with community support.',
    href: '/community-program-projects/',
  },
  {
    icon: 'fa-university',
    color: '#4B83FC',
    title: 'C4GT Hubs',
    desc: 'Hubs in Tier 2 & 3 cities providing structured upskilling in AI/ML and full-stack development.',
    href: '/c4gt-hubs/',
  },
  {
    icon: 'fa-graduation-cap',
    color: '#00B09B',
    title: 'Campus Leaders Program',
    desc: 'Student leaders driving open-source culture on their campuses nationwide.',
    href: '/campus-leaders-program/',
  },
]

export default function HowItWorks() {
  return (
    <>
      {/* How it works */}
      <section className="how-section section-padding">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">get started</p>
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Four simple steps to start contributing to digital public goods.</p>
          </div>
          <div className="steps-grid">
            {steps.map((step, i) => (
              <div key={i} className="step-card" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="step-number">{step.number}</div>
                <div className="step-icon-wrap">
                  <i className={`fas ${step.icon}`}></i>
                </div>
                <h4 className="step-title">{step.title}</h4>
                <p className="step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="initiatives-section section-padding">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">our programs</p>
            <h2 className="section-title">C4GT Initiatives</h2>
            <p className="section-subtitle">Multiple pathways to engage, contribute, and grow.</p>
          </div>
          <div className="initiatives-grid">
            {initiatives.map((item, i) => (
              <a key={i} className="initiative-card" href={item.href} target="_blank" rel="noopener">
                <div className="initiative-icon-wrap" style={{ background: item.color + '15', color: item.color }}>
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <h4 className="initiative-title">{item.title}</h4>
                <p className="initiative-desc">{item.desc}</p>
                <div className="initiative-link-wrap">
                  <span className="initiative-link">Learn More <i className="fas fa-arrow-right"></i></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
