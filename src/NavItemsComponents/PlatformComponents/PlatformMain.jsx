import React from 'react';
import { Link } from 'react-router-dom';
import platformAdr from './PlatformImages/platform-adr.webp';
import platformBlockChain from './PlatformImages/platform-blockChain.webp';
import platformDos from './PlatformImages/platform-dos.webp';
import platformDynamicDashboard from './PlatformImages/platform-dynamicDashboard.webp';
import platformForms from './PlatformImages/platform-forms.webp';
import platformMeeting3 from './PlatformImages/platform-meeting.webp';
import platformPort from './PlatformImages/platform-port.webp';
import platformProtechBpmn from './PlatformImages/platform-protechBpmn.webp';
import recommendationEngine from './PlatformImages/recommendationEngine.webp';
import servicesPortals from './PlatformImages/servicesPortals.webp';
import socialEngine from './PlatformImages/socialEngine.webp';

const contentData = [
  { id: 1, heading: 'Collaborative Social Engine', description: 'Our collaborative social engine allows enhanced connectivity between providers and seekers which can be ingrained as a powerful granule into applications', image: socialEngine },
  { id: 2, heading: 'Recommendation Engine', description: 'Powering development processes with AI, inculcating a boquet of mathematical algorithms, resulting in speedening up of processes.', image: recommendationEngine },
  { id: 3, heading: 'Collaborative Services Portals', description: 'Stitching our social engine with a futuristic portal, allowing seamless interactions between providers and seekers.', image: servicesPortals },
  { id: 4, heading: 'Directory of Services', description: 'Powered by an AI, our directory maintains services provided by organizations accross the globe, allowing users to access them seamlessly.', image: platformDos },
  { id: 5, heading: 'Active Dashboards & Reporting', description: 'With cutting-edge analytics, our dashboards can be plugged and played, thus taking personalization to the next level.', image: platformAdr },
  { id: 6, heading: 'Portals', description: 'Our portals are uniquely designed to fit into applications as well as standalone components which provide wonderful interfaces for seamless interaction.', image: platformPort },
  { id: 7, heading: 'Meeting Rooms', description: 'With a sophisticated threading model and high concurrency rate, our meeting rooms allow enhanced point to point interactions.', image: platformMeeting3 },
  { id: 8, heading: 'Forms & Rule Builder', description: 'Seamlessly build forms and bind data validation through our builder, allowing no-code application development processes to be invoked seamlessly.', image: platformForms },
  { id: 9, heading: 'Block Chain Indy', description: 'Taking identity management one level ahead by stitching the Hyperledger Indy framework which is weaved out of Blockchain into our applications.', image: platformBlockChain },
  { id: 10, heading: 'Protech BPMN', description: 'Our dynamic BPMN acts as a catalyst into software development, allowing developers to add more functionality into their business processes.', image: platformProtechBpmn },
  { id: 11, heading: 'Dynamic Dashboard', description: 'Administrating made seamless through various visuals and charts, encapsulating rigid mathematical computations.', image: platformDynamicDashboard },
];

const NumberIcon = ({ number }) => {
  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-red-500",
    "bg-yellow-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-teal-500",
    "bg-orange-500",
    "bg-gray-500",
    "bg-cyan-500",
    "bg-amber-500",
  ];

  const colorClass = colors[(number - 1) % colors.length];

  return (
    <div className="relative flex items-center mr-2">
      
      <div
        className={`flex items-center justify-center w-[50px] h-[50px] md:w-[60px] md:h-[60px] lg:w-[70px] lg:h-[70px] ${colorClass} text-white font-bold text-base md:text-lg lg:text-xl shadow-md rounded-md`}
      >
        {String(number).padStart(2, "0")}
      </div>

      
      <div
        className="absolute top-1/2 -right-2 md:-right-3 lg:-right-4 transform -translate-y-1/2 h-0 w-0 border-y-[12px] md:border-y-[14px] lg:border-y-[16px] border-y-transparent"
        style={{
          borderLeftWidth: "8px",
          borderLeftColor: "rgba(59, 130, 246, 0.7)", 
        }}
      ></div>
    </div>
  );
};

const PlatformMain = () => {
  const routesMap = {
    1: 'collaborative', 
    2: 'recommendation',
    3: 'collaborative-services',
    4: 'directory-of-services',
    5: 'active-dashboards',
    6: 'portals',
    7: 'meeting-rooms',
    8: 'forms-rule-builder',
    9: 'blockchain-indy',
    10: 'protech-bpmn',
    11: 'dynamic-dashboard',
  };

  return (
    <div className="pt-24 px-4 md:px-8 lg:px-12 bg-white max-w-6xl mx-auto">
      <h3 className="ml-3 text-xl md:text-2xl lg:text-3xl font-semibold text-gray-400">Platform</h3>
      <h2 className="text-2xl md:text-4xl lg:text-[40px] font-bold text-orange-400 text-center mx-auto mb-10">
        Your business goal is not only profit but growth.
      </h2>

      <div className="space-y-6 md:space-y-8">
        {contentData.map((item) => (
          <Link to={routesMap[item.id]} key={item.id} className="no-underline">
            <div className="flex items-start space-x-3 md:space-x-6 hover:space-x-6 md:hover:space-x-8 transform hover:translate-x-2 transition-all duration-300 ease-in-out mb-6 md:mb-8">
              <NumberIcon number={item.id}/>
              <div className="transition-all duration-300 ease-in-out cursor-pointer">
                <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-orange-400">{item.heading}</h3>
                <p className="text-sm md:text-base lg:text-lg text-gray-700">{item.description}</p>
              </div>
              <img
                src={item.image}
                alt={item.heading}
                className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full object-cover transition-transform duration-300 ease-in-out"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PlatformMain;
