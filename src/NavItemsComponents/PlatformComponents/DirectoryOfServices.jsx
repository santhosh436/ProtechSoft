import React from 'react';
import listImage from "../KnowledgeZoneComponents/KnowledgeZoneImages/listdesign.webp";


const DirectoryOfServices = () => {
  const listItems = [
    "Comprehensive listing of services and organizations",
    "Simplistic but powerful user interface for quick searches",
    "Dynamic system with bots aggregating external libraries",
    "Keeps information active and up-to-date",
    "Eliminates content clutter for faster access to relevant data",
  ];

  return (
    <div>
    <div className="container mx-auto sm:h-[85vh] p-4 mt-20 bg-white">
      
      <div className="flex items-center mb-4">
        <div className="bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold">
          04
        </div>
        <h1 className="text-3xl font-bold ml-2 text-orange-600">
          DIRECTORY OF SERVICES
        </h1>
      </div>
      <h2 className="text-xl font-bold mb-5 text-gray-400">PLATFORM</h2>

      
      <p className="mb-4 text-gray-800">
        Directory of Services offers a complete and efficient listing of services and their respective organizations, addressing the inefficiencies of content-cluttered alternatives.
      </p>
      <p className="mb-4 text-gray-800">
        Designed with simplicity in mind, our platform provides a user-friendly interface to search and access information quickly and effortlessly.
      </p>
      <p className="mb-4 text-gray-800">
        Its dynamic architecture, powered by intelligent bots, aggregates information from external libraries, ensuring the directory stays relevant and up-to-date.
      </p>

      
      <ul className="list-none pl-0">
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

export default DirectoryOfServices;
