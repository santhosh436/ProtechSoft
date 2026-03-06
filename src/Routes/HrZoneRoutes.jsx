import React from "react";
import { Routes, Route } from "react-router-dom";

import Hr3DMatrix from "../NavItemsComponents/HrZoneComponents/Hr3DMatrix";
import WhyAnalysis from "../NavItemsComponents/HrZoneComponents/WhyAnalysis";
import HowAnalysis from "../NavItemsComponents/HrZoneComponents/HowAnalysis";

const HRZoneRoutes = () => {
  return (
    <Routes>
      <Route path="/Hr-Zone/hr3dmatrix" element={<Hr3DMatrix />} />
      <Route path="/Hr-Zone/5why" element={<WhyAnalysis />} />
      <Route path="/Hr-Zone/5how" element={<HowAnalysis />} />
    </Routes>
  );
};

export default HRZoneRoutes;
