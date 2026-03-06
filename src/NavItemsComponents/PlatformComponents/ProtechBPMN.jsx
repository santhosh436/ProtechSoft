import React from 'react';
import listImage from "../KnowledgeZoneComponents/KnowledgeZoneImages/listdesign.webp";

const ProtechBPMN = () => {
  const features = [
    {
      title: "Manage BPMN, DMN, CMMN",
      description:
        "Simplified management of Business Process Models, Decision Models, and Case Management Models.",
    },
    {
      title: "Animate/Simulate Processes",
      description:
        "Visualize processes through animation and simulations to understand workflow better.",
    },
    {
      title: "Track Versioning",
      description:
        "Track different versions of files for proper version control and workflow management.",
    },
    {
      title: "Create Templates",
      description:
        "Replace technical notation with custom icons to make processes easier to understand.",
    },
    {
      title: "Flexible Export Options",
      description:
        "Export BPMN models as images or PDFs for easy sharing and presentation.",
    },
    {
      title: "Deployable Solutions",
      description:
        "Enable functional teams to draw and record processes, leading to deployable solutions in real time.",
    },
  ];

  return (
    <div>
    <div className="container mx-auto sm:h-[85vh] p-4 mt-20 bg-white">
      
      <div className="flex items-center mb-4">
        <div className="bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold">
          10
        </div>
        <h1 className="text-3xl font-bold ml-2 text-orange-500">PROTECH BPMN</h1>
      </div>
      <h2 className="text-xl font-bold mb-5 text-gray-400">PLATFORM</h2>

      
      <p className="mb-4 text-gray-800">
        PROTECH BPMN is an online tool that allows users to manage Business Process Model and Notation (BPMN), Decision Model and Notation (DMN), and Case Management Model and Notation (CMMN) in a simplified way. Users can animate and simulate processes, track the version of files, and verify and group files in a simpler manner.
      </p>
      <p className="mb-4 text-gray-800">
        The tool enables users to create templates and replace technical notations with custom icons, providing flexibility in visualizing processes. Additionally, users can download BPMN files as images or PDFs.
      </p>
      <p className="mb-4 text-gray-800">
        With Protech BPMN, functional teams can draw and record processes, leading to immediately deployable solutions.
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

export default ProtechBPMN;
