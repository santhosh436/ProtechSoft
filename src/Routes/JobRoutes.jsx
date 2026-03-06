import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Jobs from '../NavItemsComponents/JoinUsComponents/Jobs';
import Job from '../NavItemsComponents/JoinUsComponents/Job';

const JobRoutes = () => {
  return (
    <Routes>
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/job/:id" element={<Job />} />
    </Routes>
  );
};

export default JobRoutes;
