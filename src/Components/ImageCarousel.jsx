import React, { useEffect, useState } from "react";
import Businesses from "../Images/business.webp";
import Together from "../Images/Together.webp";
import Data from "../Images/Data.webp";
import Innovation from "../Images/innovation.webp";
import Integration from "../Images/Integration.webp";

const slides = [
  {
    image: Businesses,
    text: "Empowering Businesses with Cutting-Edge Software Solutions.",
    subtext: "Discover how our innovative software can transform your operations and drive success.",
  },
  {
    image: Integration,
    text: "Seamless Integration, Enhanced Productivity.",
    subtext: "Our software seamlessly integrates with your existing systems for a streamlined workflow.",
  },
  {
    image: Together,
    text: "Building a Brighter Future, Together.",
    subtext: "Partner with us to leverage the power of technology and achieve your goals.",
  },
  {
    image: Data,
    text: "Unleashing the Potential of Data.",
    subtext: "Our data-driven solutions provide valuable insights to help you make informed decisions.",
  },
  {
    image: Innovation,
    text: "Innovation at Your Fingertips.",
    subtext: "Experience the future of software with our intuitive and user-friendly interfaces.",
  },
];

const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[550px] overflow-hidden mt-[80px]">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="w-full h-full bg-cover"
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70"></div>
            <div
              className={`absolute bottom-10 sm:left-10 text-white max-w-lg transition-opacity duration-1000 ${
                index === currentIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <h2 className="text-3xl font-bold text-orange-400">{slide.text}</h2>
              <p className="mt-2 text-lg">{slide.subtext}</p>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex
                ? "bg-orange-400 scale-125"
                : "bg-gray-500 hover:bg-orange-300"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
