import React from 'react';
import listImage from "../KnowledgeZoneComponents/KnowledgeZoneImages/listdesign.webp";

const Portals = () => {
  const features = [
    {
      title: "Public and Private Portals",
      description: "We offer both public and private portals tailored to different user needs.",
    },
    {
      title: "Integrated Portlets",
      description: "Portlets are designed to function independently or seamlessly within our applications.",
    },
    {
      title: "Security",
      description: "All collected information is encrypted, with safeguards to protect against loss or unauthorized access.",
    },
  ];

  return (
    <div>
    <div className="container mx-auto sm:h-[85vh] p-4 mt-20 bg-white">
      
      <div className="flex items-center mb-4">
        <div className="bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold">
          06
        </div>
        <h1 className="text-3xl font-bold ml-2 text-orange-600">PORTALS</h1>
      </div>
      <h2 className="text-xl font-bold mb-5 text-gray-400">PLATFORM</h2>

      
      <p className="mb-4 text-gray-800">
        We provide various public and private portals, including portlets both standalone and finely integrated with our applications.
      </p>
      <p className="mb-4 text-gray-800">
        These portals serve as the gateway for individuals to apply for various services provided by Government Organizations or private organizations.
      </p>
      <p className="mb-4 text-gray-800">
        The portals take reasonable steps to ensure a high level of security, including encryption of all information collected. Additionally, they implement safeguards against risks such as loss or unauthorized access.
      </p>

      
      <ul className="list-none pl-0">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start mb-4">
            <img src={listImage} alt="List icon" className="w-6 h-6 mr-3" />
            <div>
              <strong className='text-orange-400'>{feature.title}:</strong> {feature.description}
            </div>
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
};

export default Portals;
