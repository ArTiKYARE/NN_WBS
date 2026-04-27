import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import GuitarStrings from './components/GuitarStrings'
import Home from './pages/Home'
import About from './pages/About'
import Releases from './pages/Releases'
import Tours from './pages/Tours'
import Merch from './pages/Merch'
import Contact from './pages/Contact'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark-bg relative overflow-x-hidden">
        {/* Grain texture overlay */}
        <div className="grain-overlay"></div>
        
        {/* Interactive guitar strings background */}
        <GuitarStrings />
        
        {/* Navigation */}
        <Navbar />
        
        {/* Main content */}
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/releases" element={<Releases />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/merch" element={<Merch />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </motion.main>
      </div>
    </Router>
  )
}

export default App
