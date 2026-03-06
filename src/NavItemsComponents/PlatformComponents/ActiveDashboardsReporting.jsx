import React from 'react';
import listImage from "../KnowledgeZoneComponents/KnowledgeZoneImages/listdesign.webp";

const ActiveDashboardsReporting = () => {
  return (
    <div>
    <div className="container mx-auto sm:h-[85vh] p-4 mt-24 bg-white">
      
      <div className="flex items-center mb-4 ">
        <div className="bg-orange-500 rounded-full w-[24px] h-8 flex items-center justify-center text-white font-bold">
          05
        </div>
        <h1 className="text-3xl font-bold ml-2 text-orange-600">
          ACTIVE DASHBOARDS & REPORTING
        </h1>
      </div>

      <h2 className="text-xl font-bold mb-4 text-gray-400">PLATFORM</h2>

      
      <p className="mb-4 text-gray-800">
        Our applications use state-of-the-art plug-and-play configurable dashboards and reporting with intuitive drill-down information. 
        Our clients have a choice to select any report and format from the Report Gallery. 
        All reports are designed specially, keeping in mind providing cutting-edge analytics.
      </p>
      <p className="mb-4 text-gray-800">
        To mention a few types of reports in the report gallery are aggregate reports, tables, and trends. Each report displays on the basis of a date range provided.
      </p>

      
      <ul className="list-none pl-0">
        
        <li className="flex items-start mb-4">
          <img src={listImage} alt="List icon" className="w-6 h-6 mr-3" />
          <div>
            <strong className="text-orange-600">Aggregate Reports:</strong>{" "}
            Reports include bar charts and pie charts plotted for all services. Service Provider Administrators can easily track service delivery using these and many more charts.
          </div>
        </li>

        
        <li className="flex items-start mb-4">
          <img src={listImage} alt="List icon" className="w-6 h-6 mr-3" />
          <div>
            <strong className="text-orange-600">Tables:</strong>{" "}
            Tables plotted for services, availability, and varied service life cycle status.
          </div>
        </li>

        
        <li className="flex items-start mb-4">
          <img src={listImage} alt="List icon" className="w-6 h-6 mr-3" />
          <div>
            <strong className="text-orange-600">Trends Report:</strong>{" "}
            Trend reports like current service trends, behavior trends, and graphical views plotted for providers and their service consumption.
          </div>
        </li>
      </ul>
    </div>
  </div>
  
  );
};

export default ActiveDashboardsReporting;
