import React from 'react'
import { Routes,Route } from 'react-router-dom'
import AboutUs from '../NavItemsComponents/AboutUs/AboutUs'
import Galley from '../NavItemsComponents/AboutUs/Gallery'
const AboutUsRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/about-us/gallery" element={<Galley />} />
        </Routes>
    </div>
  )
}

export default AboutUsRoutes
