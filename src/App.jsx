import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Booking from './pages/Booking'
import SectionB from './pages/SectionB'
import Home from './pages/Home'
import Parallax from './pages/Parallax'
import Contact from './pages/Contact'
import Reviews from './pages/Review'
import SectionA from './pages/SectionA'
import SectionC from './pages/SectionC';

export default function App() {
  return (
    <div>
        <>
        <Navbar/>
        <Home/>
        <Booking/>
        <Parallax/>
        <SectionB/>
        <Reviews/>
        <SectionA/>
        <SectionC/>
        <Contact/>
        <Footer/>
        </>
    </div>
  )
}
