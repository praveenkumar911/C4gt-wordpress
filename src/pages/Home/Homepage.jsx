import Navbar from '../../components/Home/Navbar'
import Hero from '../../components/Home/Hero'
import Partners from '../../components/Home/Partners'
import Foundation from '../../components/Home/Foundation'
import DPGSection from '../../components/Home/DPGSection'
import Governance from '../../components/Home/Governance'
import PartnersCollective from '../../components/Home/PartnersCollective'
import CommunitySpeak from '../../components/Home/CommunitySpeak'
import Footer from '../../components/Home/Footer'
import '../../index.css'

function Homepage() {
  return (
    <div className="app">
      {/* <Navbar /> */}
      <Hero />
      <Partners />
      <Foundation />
      <DPGSection />
      <Governance />
      <PartnersCollective />
      <CommunitySpeak />
      {/* <Footer /> */}
    </div>
  )
}

export default Homepage
