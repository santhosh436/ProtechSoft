import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PlatformMain from '../NavItemsComponents/PlatformComponents/PlatformMain'; // Import PlatformMain
import ActiveDashboardsReporting from '../NavItemsComponents/PlatformComponents/ActiveDashboardsReporting';
import BlockchainIndy from '../NavItemsComponents/PlatformComponents/BlockchainIndy';
import CollaborativeServicesPortals from '../NavItemsComponents/PlatformComponents/CollaborativeServicesPortals';
import DirectoryOfServices from '../NavItemsComponents/PlatformComponents/DirectoryOfServices';
import DynamicDashboard from '../NavItemsComponents/PlatformComponents/DynamicDashboard';
import FormsAndRuleBuilder from '../NavItemsComponents/PlatformComponents/FormsAndRuleBuilder';
import MeetingRooms from '../NavItemsComponents/PlatformComponents/MeetingRooms';
import Portals from '../NavItemsComponents/PlatformComponents/Portals';
import ProtechBPMN from '../NavItemsComponents/PlatformComponents/ProtechBPMN';
import Recommendation from '../NavItemsComponents/PlatformComponents/Recommendation';
import Collaborative from '../NavItemsComponents/PlatformComponents/Collaborative';

const PlatFormRoutes = () => {
  return (
  <div>
    <Routes>
      <Route path="/platform" element={<PlatformMain />} /> Main platform page
      <Route path="platform/active-dashboards" element={<ActiveDashboardsReporting />} />
      <Route path="platform/blockchain-indy" element={<BlockchainIndy />} />
      <Route path="platform/collaborative" element={<Collaborative />} />
      <Route path="platform/collaborative-services" element={<CollaborativeServicesPortals />} />
      <Route path="platform/directory-of-services" element={<DirectoryOfServices />} />
      <Route path="platform/dynamic-dashboard" element={<DynamicDashboard />} />
      <Route path="platform/forms-rule-builder" element={<FormsAndRuleBuilder />} />
      <Route path="platform/meeting-rooms" element={<MeetingRooms />} />
      <Route path="platform/portals" element={<Portals />} />
      <Route path="platform/protech-bpmn" element={<ProtechBPMN />} />
      <Route path="platform/recommendation" element={<Recommendation />} />
    </Routes>
  </div>
  );
};

export default PlatFormRoutes;
