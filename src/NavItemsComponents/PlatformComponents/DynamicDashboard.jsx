import React from 'react';
import listImage from "../KnowledgeZoneComponents/KnowledgeZoneImages/listdesign.webp";


const DynamicDashboard = () => {
  const listItems = [
    {
      title: "Aggregate Reports",
      description:
        "Reports with bar charts and pie charts for service tracking, allowing administrators to monitor service delivery with ease.",
    },
    {
      title: "Tables",
      description:
        "Tables displaying overdue applications and current availability for better service management.",
    },
    {
      title: "Trends Report",
      description:
        "Graphical views displaying trends for each unit, application response times, availability, and average times for quick insights.",
    },
  ];

  return (
    <div>
    <div className="container mx-auto sm:h-[85vh] p-4 mt-20 bg-white">
      
      <div className="flex items-center mb-4">
        <div className="bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold">
          11
        </div>
        <h1 className="text-3xl font-bold ml-2 text-orange-600">
          Dynamic Dashboard
        </h1>
      </div>
      <h2 className="text-xl font-bold mb-5 text-gray-400">PLATFORM</h2>

      
      <p className="mb-4 text-gray-800">
        The Dynamic Dashboard is a robust analytics platform tailored for application administrators. It provides comprehensive tools for tracking various applications and services with aggregate reports, tables, and trends reports, all displayed within specified date ranges.
      </p>

      
      <ul className="list-none pl-0">
        {listItems.map((item, index) => (
          <li key={index} className="flex items-start mb-4">
            <img src={listImage} alt="List icon" className="w-6 h-6 mr-3" />
            <div>
              <strong className='text-orange-400'>{item.title}:</strong> {item.description}
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
  );
};

export default DynamicDashboard;
