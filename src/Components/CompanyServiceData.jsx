import React from 'react';
import Service from './Service';
import b2bc from "../Images/b2bc.webp";
import codeQuality from "../Images/codeQuality.webp";
import globlaBusinessConnectivity from "../Images/globlaBusinessConnectivity.webp";
import migrate_software from "../Images/migrate_software.webp";
import wrp from "../Images/wrp.webp";
import syceo from "../Images/syceo.webp";

const companyServicesData = [
  {
    serviceHeading: "Migrate Software",
    serviceMatter:
      "Adopting the non-linear complexity approach over the linear causality approach, while enforcing local and global principles derived from combinatorially thought strategies and mathematical models to solving problems.",
    sideHeading: "Migrate Software",
    pricing: "from USD 100,000*",
    rightSideInformation:
      "A Revolutionary built-in framework, simulating the assembly-lines philosophy.",
    image: migrate_software,
  },
  {
    serviceHeading: "Code",
    serviceMatter:
      "Cleaning up code using philosophies such as common inbuilt frameworks, controlled by quality management systems, thus reducing development cost from all dimensions yet increasing quality in code.",
    sideHeading: "Bad Code - Good Code",
    pricing: "from USD 100,000*",
    rightSideInformation:
      "Invoking heavy mathematical algorithms from AI to inspect code quality and improve software development.",
    image: codeQuality,
  },
  {
    serviceHeading: "GBC",
    serviceMatter:
      "gboxz's Business Connectivity framework incorporates a decentralized approach to enhance connectivity via a suite of objects instantiated from the frameworks of mathematics and game-theoretic algorithms.",
    sideHeading: "Global Business Connectivity",
    rightSideInformation: "Connecting the world",
    image: globlaBusinessConnectivity,
  },
  {
    serviceHeading: "WRP",
    serviceMatter:
      "Enhancing business connectivity through optimally planned resource consignments per se, invoking methods from the bouquet of algorithms.",
    sideHeading: "World Resource Planning",
    rightSideInformation:
      "Applying mathematical algorithms that grind through crunching calculations, resulting in optimally planned resource consignments.",
    image: wrp,
  },
  {
    serviceHeading: "B2BC",
    serviceMatter:
      "Allowing businesses to interact seamlessly with consumers and enhancing trust through decorating the class of decentralized algorithms and philosophies on our products.",
    sideHeading: "Business to Business to Consumers",
    rightSideInformation:
      "Extrapolating business connectivity, providing a plate of seamless interfaces, thus providing unique experiences to consumers.",
    image: b2bc,
  },
  {
    serviceHeading: "SYECO",
    serviceMatter:
      "gboxz's products are delicately stitched with a synthetic economy fabric, allowing businesses to level play.",
    sideHeading: "Economy Making Business",
    rightSideInformation:
      "Binding a synthetic economy framework, whose classes are mathematically architectured, resulting in optimized benefits to all.",
    image: syceo,
  },
];



const Services = () => {
  return (
    <section className="py-12 px-4 bg-white">
      <h2 className="text-4xl font-bold text-center text-orange-500 mb-10">
        Our Services
      </h2>
      <div className="space-y-16">
        {companyServicesData.map((service, index) => (
          <Service
            key={index}
            serviceData={service}
            isEven={index % 2 === 0}
            additionalClasses={`${
              index % 2 === 0 ? "bg-orange-100" : "bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Services;
