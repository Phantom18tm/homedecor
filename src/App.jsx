import { useState } from 'react'
import {BackgroundBeamsDemo } from './main/header.jsx'
import {FloatingNavDemo} from './main/navbar.jsx'
import { FocusCardsDemo } from './main/carcards.jsx'
import { FooterDemo } from './main/footer.jsx'
import { ShootingStars } from './components/starbg.jsx'
import './App.css'

export default function App() {
  

  return (
    <>
    <div className="relative w-full min-h-screen">
      <div className="fixed inset-0 w-full h-screen pointer-events-none z-0">
        <ShootingStars 
          minSpeed={10}
          maxSpeed={30}
          minDelay={800}
          maxDelay={3000}
          starColor="#ff6b9d"
          trailColor="#6f9eaf"
        />
      </div>
      <div className="relative z-10">
        <FloatingNavDemo />
        <FocusCardsDemo />
        <BackgroundBeamsDemo />
        <FooterDemo />
      </div>
    </div>
    </>)
}

