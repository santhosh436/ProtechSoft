import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from '../Pages/LandingPage';
import ContactUs from '../NavItemsComponents/ContactUs/ContactUs';
import CareerPage from '../NavItemsComponents/JoinUsComponents/CareerPage';


const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/contact-us" element={<ContactUs/>} />
        <Route path="/join-us" element={<CareerPage />} />
      </Routes>
    </div>
  );
};

export default AppRoutes;
