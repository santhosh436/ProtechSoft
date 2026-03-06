import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

const Service = ({ serviceData, isEven }) => {
  const { ref, inView } = useInView({
    triggerOnce: true, 
    threshold: 0.1, 
  });

  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    if (inView) {
      setHasScrolled(true);
    }
  }, [inView]);

  return (
    <div
      ref={ref}
      className={`flex flex-col-reverse md:flex-row ${isEven ? 'md:flex-row-reverse bg-white' : 'bg-orange-100'} 
        items-center p-6 md:p-8 lg:p-12 rounded-lg shadow-md overflow-hidden`}
    >
      
      <div
        className={`w-full md:w-1/2 space-y-4 text-left md:px-6 transition-transform duration-1000 ease-out ${
          hasScrolled ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
        }`}
      >
        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-orange-500">{serviceData.serviceHeading}</h3>
        <p className="text-sm md:text-base lg:text-lg text-gray-700">{serviceData.serviceMatter}</p>
        <div className="space-y-2">
          <h4 className="text-lg md:text-xl lg:text-2xl font-semibold text-orange-400">
            {serviceData.sideHeading}
          </h4>
          <p className="text-sm md:text-base lg:text-lg text-gray-500 font-semibold">{serviceData.pricing}</p>
          <p className="text-sm md:text-base lg:text-lg text-gray-600">{serviceData.rightSideInformation}</p>

          
          {(serviceData.serviceHeading === 'Migrate Software' || serviceData.serviceHeading === 'Code') && (
            <div className="mt-4 space-x-4">
              <button className="px-4 py-2 text-sm md:text-base lg:text-lg bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition">
                Use Case
              </button>
              <button className="px-4 py-2 text-sm md:text-base lg:text-lg bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition">
                Technology
              </button>
            </div>
          )}
        </div>
      </div>

      
      <div
        className={`relative w-full md:w-1/2 group transition-transform duration-1000 ease-out ${
          hasScrolled ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}
      >
        <img
          src={serviceData.image}
          alt={serviceData.serviceHeading}
          className="w-full h-auto rounded-2xl shadow-lg transition duration-300 group-hover:shadow-xl mb-3"
          style={{ boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.2)' }}
        />
        <div className="absolute inset-0 overflow-hidden group-hover:opacity-100 opacity-0 transition-opacity duration-500">
          <div className="absolute bottom-3 left-0 right-0 bg-gradient-to-t from-orange-400 via-transparent to-transparent h-3/4 rounded-xl"></div>
          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center text-white p-6 transition-opacity opacity-0 group-hover:opacity-100">
            <div className="text-center">
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-3 font-[Bebas Neue], sans-serif tracking-wide">
                {serviceData.serviceHeading}
              </h3>
              <a
                href="#hello"
                className="bg-white text-gray-800 px-4 py-2 rounded-full text-sm md:text-base lg:text-lg font-semibold hover:bg-gray-200 transition-colors duration-300"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service;
