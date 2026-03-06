import React from "react";
import { Routes, Route } from "react-router-dom";

import Operations from "../NavItemsComponents/KnowledgeZoneComponents/Operations";
import QualityControl from "../NavItemsComponents/KnowledgeZoneComponents/QualityControl";
import SupplyChain from "../NavItemsComponents/KnowledgeZoneComponents/SupplyChain";

const KnowledgeZoneRoutes = () => {
  return (
    <div>
      <main className="mt-20">
        <Routes>
          <Route path="knowledge-zone/operations" element={<Operations />} />
          <Route path="knowledge-zone/quality-control" element={<QualityControl />} />
          <Route path="knowledge-zone/supply-chain" element={<SupplyChain />} />
        </Routes>
      </main>
    
    </div>
  );
};

export default KnowledgeZoneRoutes;
