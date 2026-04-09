import './Governance.css'

const advisoryCouncil = [
  {
    name: 'Kiran Gopal Vaska',
    role: 'Additional CEO, National Health Authority (NHA)',
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/Kiran_gopal.jpeg',
  },
  {
    name: 'Venkatesh Hariharan',
    role: 'India Representative, Open Innovations Network',
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/venkatesh_hariharan.jpeg',
  },
  {
    name: 'Nithya Ruff',
    role: 'Chair, Board of Directors, Linux Foundation',
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/nitya_ruff.jpeg',
  },
  {
    name: 'Kamya Chandra',
    role: 'Co-founder & Chief Strategy Officer, Centre for Digital Public Infrastructure',
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/kamya_chandra.jpg',
  },
  {
    name: 'Sayeed Choudhary',
    role: 'Director, OSPO, Carnegie Mellon University',
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2026/01/sayeed-choudhury-1.jpg',
  },
  {
    name: 'Lindsey Crumbaugh',
    role: 'Chief Investment Officer, Co-Develop',
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/lindsey.jpeg',
  },
  {
    name: 'Rahul Kulkarni',
    role: 'Chief Technologist, Samagra Governance',
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2026/01/Rahul-Kulkarni-1.jpg',
  },
  {
    name: 'Ramesh Loganathan',
    role: 'Professor, Co-innovation/ Outreach, IIIT Hyderabad',
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/ramesh_loganathan.jpeg',
  },
  {
    name: 'Swetha Kolluri',
    role: 'Senior Program Officer - Digital Gates Foundation',
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/swetha_kalluri.jpeg',
  },
]

const governingCouncil = [
  {
    name: 'Kriti Mittal',
    role: 'Associate Director – e-Gov Foundation',
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/kiriti.jpeg',
  },
  {
    name: 'Chakshu Gautam',
    role: 'SE 2 Samagra, Founder Flywheel',
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/Chakshu.jpeg',
  },
  {
    name: 'Shailiza Mayal',
    role: 'Senior Manager - Samagra | Transforming Governance',
    photo: 'https://codeforgoodtech.in/wp-content/uploads/2025/12/Shailaza.jpeg',
  },
]

function CouncilMember({ member }) {
  return (
    <div className="council-card">
      <div className="council-photo">
        <img src={member.photo} alt={member.name} />
      </div>
      <h3 className="member-name">{member.name}</h3>
      <p className="member-role">{member.role}</p>
    </div>
  )
}

export default function Governance() {
  return (
    <section className="governance-section section-padding" id="governance">
      <div className="container">
        <p className="governance-eyebrow">GOVERNANCE STRUCTURE</p>

        <h2 className="section-council-header">Advisory Council</h2>
        <div className="governance-grid governance-grid--advisory">
          {advisoryCouncil.map((member, i) => (
            <CouncilMember key={i} member={member} />
          ))}
        </div>

        <h2 className="section-council-header governing-header">Governing Council</h2>
        <div className="governance-grid governance-grid--governing">
          {governingCouncil.map((member, i) => (
            <CouncilMember key={i} member={member} />
          ))}
        </div>
      </div>
    </section>
  )
}
