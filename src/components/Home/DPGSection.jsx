import { useState } from 'react'
import './DPGSection.css'

const dpgData = {
  items: [
    {
      id: 'divoc',
      logo: 'DIVOC',
      color: '#E63946',
      subtitle: 'Open source platform for large-scale vaccination credentialing',
      body: 'DIVOC (Digital Infrastructure for Verifiable Open Credentialing) is a Digital Public Good that enables countries to digitally orchestrate large-scale vaccination and public health programs using open source digital infrastructure. This platform integrates cutting-edge technologies to efficiently track, test, and manage healthcare data during widespread health crises. It offers real-time tracking, optimized testing processes, and insightful data analytics for governments to make informed decisions swiftly. DIVOC was deployed globally during the COVID-19 pandemic.'
    },
    {
      id: 'mosip',
      logo: 'MOSIP',
      color: '#0077B6',
      subtitle: 'Open-source mobile biometric authentication platform',
      body: 'MOSIP, or the Modular Open Source Identity Platform, is a dynamic solution for governments seeking customizable and secure identity systems. By offering a modular and open-source framework, MOSIP enables the implementation of interoperable identity solutions tailored to specific government requirements.'
    },
    {
      id: 'beckn',
      logo: 'beckn',
      color: '#457B9D',
      subtitle: 'Protocol enabling creation of open, peer-to-peer, decentralized networks for economic transactions',
      body: 'Beckn is a digital public good, spearheading decentralized and interoperable solutions. Beckn Protocol enables the creation of open, peer-to-peer decentralized networks for pan-sector economic transactions. The protocol can be implemented by platforms, organizations and governments to create integrated digital networks across diverse sectors of e-commerce, mobility, energy, manufacturing and more.'
    },
    {
      id: 'sunbird',
      logo: 'sunbird',
      color: '#F4A261',
      subtitle: 'Open-source, configurable, extendable, modular, digital public good for learning',
      body: 'Sunbird is a set of configurable, extendable, modular building blocks for learning designed for scale as a flexible data infrastructure solution. It is designed to support multiple languages and multiple teaching and learning solutions by providing the building blocks for the development of platforms and learning solutions to suit various use cases, contexts and needs. Sunbird building blocks are being used in diverse areas such as education, health, lifelong learning, among others.'
    },
    {
      id: 'bahmni',
      logo: 'Bahmni',
      color: '#2A9D8F',
      subtitle: 'Open-source comprehensive electronic medical record system',
      body: 'Bahmni is an easy to use, complete, open source Hospital Information System (HIS) and Electronic Medical Record (EMR). Bahmni aims to meet the needs of hospitals in low resource environments by leveraging a tapestry of existing open source products. The information that Bahmni makes accessible helps healthcare providers to improve efficiency and quality of patient care, reduce errors in clinical encounters and advocate for issues related to public health.'
    }
  ]
}

const dpiData = {
  items: [
    {
      id: 'aadhaar',
      logo: 'Aadhaar',
      color: '#E63946',
      subtitle: 'Biometric identification proof for easy access to government services',
      body: "Aadhaar, a cornerstone of India's digital identity initiative, assigns a unique 12-digit number to residents based on biometric and demographic data. This secure and inclusive system facilitates streamlined access to government and private-sector services, fostering efficiency and inclusivity. It has become integral to various sectors, from financial services to social welfare programs."
    },
    {
      id: 'upi',
      logo: 'UPI',
      color: '#0077B6',
      subtitle: 'Real-time payment system enabling seamless transfers',
      body: "UPI, India's Unified Payments Interface, revolutionizes digital transactions by allowing real-time, secure fund transfers between banks via a mobile phone. It has simplified the payment landscape, promoting financial inclusion and digital empowerment for millions across the country. UPI has become the backbone of the digital payments ecosystem, facilitating everything from peer-to-peer transactions to online shopping."
    },
    {
      id: 'namma-yatri',
      logo: 'Namma Yatri',
      color: '#F4A261',
      subtitle: 'A platform facilitating smart public transportation solutions for improved urban mobility.',
      body: 'Namma Yatri is a digital public infrastructure that focuses on enhancing urban mobility by providing smart solutions for public transportation. The platform integrates real-time data, route optimization, and user-friendly interfaces to offer commuters efficient and convenient travel experiences within cities. Namma Yatri plays a pivotal role in reducing traffic congestion, promoting sustainable transportation, and improving overall urban quality of life.'
    },
    {
      id: 'diksha',
      logo: 'DIKSHA',
      color: '#2A9D8F',
      subtitle: 'Empowering educators with a centralized platform',
      body: 'Built on sunbird, DIKSHA serves as a transformative Digital Public Infrastructure in the education sector, offering a centralized platform for teachers and students. It provides a diverse range of interactive learning resources, including videos, quizzes, and lesson plans, fostering an engaging and inclusive learning environment across diverse educational settings. DIKSHA empowers educators with tools for personalized learning and professional development, contributing to an enriched educational experience.'
    }
  ]
}

export default function DPGSection() {
  const [activeTab, setActiveTab] = useState('dpg')
  const [selectedId, setSelectedId] = useState(activeTab === 'dpg' ? 'divoc' : 'aadhaar')

  const currentData = activeTab === 'dpg' ? dpgData : dpiData
  const activeItem = currentData.items.find(item => item.id === selectedId) || currentData.items[0]

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setSelectedId(tab === 'dpg' ? 'divoc' : 'aadhaar')
  }

  return (
    <section className="dpg-section section-padding">
      <div className="container dpg-container">
        
        {/* Left column: Static Definitions */}
        <div className="dpg-definitions">
          <span className="dpg-top-label">KNOW MORE ABOUT</span>
          <h2 className="dpg-main-title">Digital Public Goods</h2>
          <p className="dpg-main-desc">
            As defined by the Digital Public Goods Alliance, Digital Public Goods are open-source software, data, AI models, standards, and content that adhere to privacy standards, other applicable laws, tech best practices, do no harm by design, and help attain the Sustainable Development Goals.
          </p>
          
          <h2 className="dpg-main-title">Digital Public Infrastructure</h2>
          <p className="dpg-main-desc">
            The implementation of DPGs, often in conjunction with other building blocks, to set up systems that enable essential, society-wide services is called a Digital Public Infrastructure.
          </p>
        </div>

        {/* Right column: Interactive Explorer */}
        <div className="dpg-explorer">
          <div className="explorer-tabs">
            <button 
              className={`explorer-tab ${activeTab === 'dpg' ? 'active' : ''}`}
              onClick={() => handleTabChange('dpg')}
            >
              DIGITAL PUBLIC GOODS
            </button>
            <button 
              className={`explorer-tab ${activeTab === 'dpi' ? 'active' : ''}`}
              onClick={() => handleTabChange('dpi')}
            >
              DIGITAL PUBLIC INFRASTRUCTURE
            </button>
          </div>

          <div className="explorer-content">
            <div className="logo-selector">
              {currentData.items.map(item => (
                <button 
                  key={item.id}
                  className={`logo-box ${selectedId === item.id ? 'active' : ''}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span className="logo-text" style={{ color: item.color }}>{item.logo}</span>
                </button>
              ))}
            </div>

            <div className="item-detail animate-fade">
              <h3 className="item-subtitle">{activeItem.subtitle}</h3>
              <p className="item-body">{activeItem.body}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
