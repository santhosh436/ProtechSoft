import React from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import AppRoutes from "./Routes/AppRoutes";
import PlatFormRoutes from "./Routes/PlatFormRoutes"
import KnowledgeZoneRoutes from "./Routes/KnowledgeZoneRoutes";
import HRZoneRoutes from "./Routes/HrZoneRoutes";
import JobRoutes from "./Routes/JobRoutes";
import AboutUsRoutes from "./Routes/AboutUsRoutes";

const App = () => {
  return (
      <div>
        <Navbar />
        <AppRoutes />
        <PlatFormRoutes/>
        <KnowledgeZoneRoutes />
        <HRZoneRoutes/>
        <JobRoutes/>
        <AboutUsRoutes/>
        <Footer />
      </div>
  );
};

export default App;
