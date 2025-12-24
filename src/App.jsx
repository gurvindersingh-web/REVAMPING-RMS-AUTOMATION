import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Navbar from './component/Navbar'
import SplineScene from './component/SplineScene'
import Particles from './component/Particles'
import LaserFlow from './component/LaserFlow'
import TextType from './component/TextType'
import Profile from './Profile'

import About from './component/About'
import RaiseQuery from './RaiseQuery'

function App() {

  return (
    <Router>
      <div className='app'>
        <Navbar />
        <SpeedInsights />
        <Routes>
          <Route path="/" element={
            <>
              <SplineScene />
              <LaserFlow />
              <Particles />
              <TextType text={[
                "Welcome to RMSATION",
                "Having any query,",
                "Let's resolve it"
              ]} />
              <p className="hero-description">
                RMSATION is an intelligent query resolution platform designed to eliminate complexity and reduce response time,<br />
                easy way to resolve your query.
              </p>

              <Link to="/raise-query">
                <button className="shiny-button">
                  Raise Query →
                </button>
              </Link>
            </>
          } />
          <Route path="/profile" element={<Profile />} />
          <Route path="/about" element={<About />} />
          <Route path="/raise-query" element={<RaiseQuery />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
