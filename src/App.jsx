import './index.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Homepage from './pages/Home/Homepage'
import DMP2025Impact from './pages/DMP/DMP2025Impact'
import Footer from './components/Home/Footer'
import Navbar from './components/Home/Navbar'
import DMP2024Impact from './pages/DMP/DMP2024Impact'
import DMP from './pages/DMP/DMP'
import C4GTHub from './pages/C4GTHub'
import Community from './pages/Community'
import Workshops from './pages/Workshops'
import Campusleader from './pages/Campusleader'
import Howtojoin from './pages/Howtojoin'
import Contributors from './pages/Contributors'
import AngelMentors from './pages/AngelMentors'
import ProductDirectory from './pages/ProductDirectory'
import Dpgscore2025 from './pages/Dpgscore2025'
import Events from './pages/Events'
import Blogs from './pages/Blogs'
import Contact from './pages/Contact'
import KnowledgeAssets from './pages/KnowledgeAssets'
function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path='/dedicated-mentoring-program/' element={<DMP />} />
          <Route path="/dedicated-mentoring-program-2025-impact-report/" element={<DMP2025Impact />} />
          <Route path='/dedicated-mentoring-program-2024-impact-report/' element={<DMP2024Impact />} />
          <Route path="/c4gt-hubs/" element={<C4GTHub />} />
          <Route path="/community-program-projects/" element={<Community />} />
          <Route path="/workshops/" element={<Workshops />} /> 
          <Route path="/campus-leaders-program/" element={<Campusleader />} />
          <Route path='/how-to-join/' element={<Howtojoin />} />
          <Route path="/contributors/" element={<Contributors />} />
          <Route path='/angel-mentors/' element={<AngelMentors />} />
          <Route path="/product-directory/" element={<ProductDirectory />} />
          <Route path="/dpg_score2025/" element={<Dpgscore2025/>} />
          <Route path="/events/" element={<Events />} />
          <Route path='/blog/' element={<Blogs />} />
          <Route path='/contact-us' element={<Contact/>}/>
          <Route path="/knowledge-assets/" element={<KnowledgeAssets />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
 