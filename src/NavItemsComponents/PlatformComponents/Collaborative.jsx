import React from 'react';
import listImage from "../KnowledgeZoneComponents/KnowledgeZoneImages/listdesign.webp";

const Collaborative = () => {
  const listItems = [
    "Receive and process requests from individuals, groups, or communities",
    "Schedule meetings, interviews, and other events",
    "Receive updates and track progress of service delivery",
    "Use varied communication tools for desktop and mobile devices",
    "Enable geographically scattered teams to work seamlessly",
  ];

  return (
    <div>

    <div className="container mx-auto sm:h-[85vh] p-4 mt-20 bg-white">
      
      <div className="flex items-center mb-4">
        <div className="bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold">
        01
        </div>
        <h1 className="text-3xl font-bold ml-2 text-orange-600">
        
        COLLABORATIVE SOCIAL ENGINE
        </h1>
      </div>
      <h2 className="text-xl font-bold mb-5 text-gray-400">PLATFORM</h2>

      
      <p className="mb-4 text-gray-800">
        Collaborative Services Portal empowers authorized providers to handle requests from individuals, groups, or communities efficiently.
      </p>
      <p className="mb-4 text-gray-800">
        This interactive platform supports teams and individuals to achieve common goals, leveraging powerful communication tools and scheduling features.
      </p>

      
      <ul className="list-none pl-2">
        {listItems.map((item, index) => (
          <li key={index} className="flex items-center mb-4">
            <img src={listImage} alt="Icon" className="w-6 h-6 mr-3" />
            <span className="text-gray-800">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
  );
};

export default Collaborative;
