import React from 'react';
import { useNavigate, useLocation } from "react-router-dom";
import teams from "../KnowledgeZoneComponents/KnowledgeZoneImages/teams_enhanced.webp";
import joinOurTeam from "../KnowledgeZoneComponents/KnowledgeZoneImages/joinourteams.webp";
import Jobs from './Jobs'; // Import the Jobs component
import { MdOutlineLightbulb, MdPublic, MdTrendingUp, MdOutlineAutorenew, MdSettingsSuggest, MdOutlineStorage } from "react-icons/md";


const CareerPage = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const handleExploreCareers = () => {
    const params = new URLSearchParams(location.search);
    params.set("showJobs", "true");
    navigate(`?${params.toString()}`);
  };
  const showJobs = new URLSearchParams(location.search).get("showJobs") === "true";

  return (
    <div>
      
      <div
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage: `url(${teams})`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/80"></div>
        <div className="absolute bottom-10 sm:left-10 text-white max-w-3xl space-y-4">
          <h1 className="text-4xl font-bold">What's destination next?</h1>
          <p className="text-lg">
            Is it better technology? Or a better community of makers?
          </p>
          <p className="text-2xl font-semibold">Join the Revolution at ProtechSoft Technologies</p>
        </div>
      </div>


<section className="py-16 bg-gray-100">
  <div className="container mx-auto px-6 space-y-8">
    <h2 className="text-3xl font-bold text-center text-orange-400">Why Work With Us?</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        {
          icon: <MdOutlineLightbulb className="text-orange-400 text-4xl" />,
          title: "Innovative Solutions",
          content:
            "We lead with decentralized frameworks, synthetic economies, and AI-driven tools that revolutionize global operations.",
        },
        {
          icon: <MdPublic className="text-blue-400 text-4xl" />,
          title: "Real-World Impact",
          content:
            "From blockchain-based supply chains to advanced resource planning, our work drives meaningful change.",
        },
        {
          icon: <MdTrendingUp className="text-green-400 text-4xl" />,
          title: "Growth Opportunities",
          content:
            "Collaborate with experts and build skills in areas like AI, blockchain, and optimization models.",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="bg-white shadow-lg p-6 rounded-lg hover:scale-105 transition-transform duration-300 hover:shadow-2xl"
        >
          <div className="flex items-center space-x-4 mb-4">
            {item.icon}
            <h3 className="text-xl font-semibold">{item.title}</h3>
          </div>
          <p>{item.content}</p>
        </div>
      ))}
    </div>
  </div>
</section>


<section className="py-16 bg-white">
  <div className="container mx-auto px-6 space-y-8">
    <h2 className="text-3xl font-bold text-center text-orange-400">What We Do</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        {
          icon: <MdOutlineAutorenew className="text-purple-400 text-4xl" />,
          title: "Global Connectivity",
          content: "Enabling seamless collaboration through decentralized platforms.",
        },
        {
          icon: <MdSettingsSuggest className="text-red-400 text-4xl" />,
          title: "AI-Powered Development",
          content: "Crafting tools that enhance code quality and reduce costs.",
        },
        {
          icon: <MdOutlineStorage className="text-yellow-400 text-4xl" />,
          title: "Optimized Resource Planning",
          content: "Using advanced algorithms to improve efficiency for businesses worldwide.",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="bg-gray-100 p-6 rounded-lg shadow-lg hover:bg-blue-50 hover:shadow-2xl transition-all duration-300"
        >
          <div className="flex items-center space-x-4 mb-4">
            {item.icon}
            <h3 className="text-xl font-semibold">{item.title}</h3>
          </div>
          <p>{item.content}</p>
        </div>
      ))}
    </div>
  </div>
</section>;


      
      <section className="py-16 bg-gray-500 text-white">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="text-center lg:text-left space-y-4">
            <h2 className="text-3xl font-bold">Be Part of Our Journey</h2>
            <p>
              Join a team dedicated to shaping the future with groundbreaking technology and frameworks. Explore career opportunities and grow with us as we build solutions that empower businesses and create global impact.
            </p>
            <button
              onClick={handleExploreCareers}
              className="inline-block px-8 py-3 bg-orange-400 hover:bg-green-700 text-white rounded-lg font-semibold"
            >
              Explore Careers →
            </button>
          </div>
          <div className="relative flex justify-center">
            
            <div className="relative group w-fit rounded-lg overflow-hidden">
              
              <img
                src={joinOurTeam}
                alt="Growth Opportunities"
                className="block w-full h-auto rounded-lg"
              />
              
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-in-out"></div>
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-white text-4xl font-bold transition-opacity duration-500">
                Join Our Team
              </div>
            </div>
          </div>
        </div>
      </section>
 
      
      {showJobs && <Jobs />}
    </div>
  );
};

export default CareerPage;
