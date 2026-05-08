import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Academics from './pages/Academics'
import LearningHub from './pages/LearningHub'
import Research from './pages/Research'
import OurTeam from './pages/OurTeam'
import News from './pages/News'
import Contact from './pages/Contact'
import AdminPanel from './pages/AdminPanel'
import './App.css'
function App() {
  return (
    <>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/learning-hub" element={<LearningHub />} />
        <Route path="/research" element={<Research />} />
        <Route path="/our-team" element={<OurTeam />} />
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminPanel />} />
        {/* <Route path="/admin" element={<AdminPanel />} /> */}
      </Routes>
      <Footer />
    </BrowserRouter>

     </>
  )
}

export default App