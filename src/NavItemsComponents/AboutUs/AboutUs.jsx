import React from "react";
import missionImage from './GalleryImages/mission.webp';
import visionImage from './GalleryImages/vision.webp';
import aboutUs from './GalleryImages/aboutus.webp';
import './AboutUs.css'; // Import a separate CSS file for animations

const AboutUs = () => {
  return (
    <div className="w-full">
      
      <div 
        className="relative w-full h-[85vh] bg-cover bg-center flex items-center" 
        style={{
          backgroundImage: `url(${aboutUs})`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-50"></div>
        <div className="relative w-[950px] mt-40 text-left pl-4 sm:pl-8">
          <h1 className="text-xl md:text-4xl font-bold text-white">
            <span className="text-orange-400">ProtechSoft Technologies</span> - Innovating the Future of Connectivity and Development
          </h1>
          <p className="mt-4 text-md md:text-xl text-gray-300">
            With a Strong of excellence, ProtechSoft Technologies redefines connectivity and software development by leveraging advanced algorithms, AI-driven platforms, and innovative frameworks to deliver cutting-edge solutions that drive business growth and efficiency.
          </p>
        </div>
      </div>

      
      <div className="flex flex-col md:flex-row items-center justify-between w-full p-8 gap-4">
        <div className="flex-1 text-left sm:ml-16 text-box">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-orange-500">
            Our Vision
          </h2>
          <p className="text-gray-600 text-lg">
            To empower businesses with seamless connectivity and optimized solutions through advanced technologies, AI-driven platforms, and innovative algorithms, enhancing global business dynamics.
          </p>
        </div>
        <div className="flex-1 flex justify-center box-roll">
          <img 
            src={visionImage} 
            alt="Vision" 
            className="w-[500px] rounded-lg"
          />
        </div>
      </div>

      
      <div className="flex flex-col md:flex-row-reverse items-center justify-between w-full p-8 gap-8 mb-5">
        <div className="flex-1 text-left text-box">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-orange-500">
            Our Mission
          </h2>
          <p className="text-gray-600 text-lg">
            To create frameworks and platforms that simplify complexities, improve code quality, and offer innovative solutions, empowering businesses to achieve growth, efficiency, and seamless interaction with consumers.
          </p>
        </div>
        <div className="flex-1 flex justify-center box-roll">
          <img 
            src={missionImage} 
            alt="Mission" 
            className="w-[500px] rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
