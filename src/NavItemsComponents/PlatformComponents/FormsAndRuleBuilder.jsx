import React from 'react';
import listImage from "../KnowledgeZoneComponents/KnowledgeZoneImages/listdesign.webp";


const FormsAndRuleBuilder = () => {
  const listItems = [
    {
      title: "Drag-and-Drop Form Builder",
      description:
        "Create forms easily using an intuitive drag-and-drop user interface.",
    },
    {
      title: "Dynamic Form Rendering",
      description:
        "Generated JSON schemas dynamically render forms within the application.",
    },
    {
      title: "Automatic API Generation",
      description:
        "Corresponding APIs for form submissions are created automatically.",
    },
    {
      title: "CRUD Operations",
      description:
        "Users can create, update, delete, and manage forms seamlessly.",
    },
    {
      title: "Resource Management",
      description:
        "Manage resources linked to forms for data processing and storage.",
    },
    {
      title: "Rule Integration",
      description:
        "Add rules and validations to forms to ensure accurate and reliable data entry.",
    },
  ];

  return (
    <div>
    <div className="container mx-auto sm:h-[85vh] p-4 mt-20 bg-white">
      
      <div className="flex items-center mb-4">
        <div className="bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold">
          08
        </div>
        <h1 className="text-3xl font-bold ml-2 text-orange-600">
          FORMS & RULE BUILDER
        </h1>
      </div>
      <h2 className="text-xl font-bold mb-5 text-gray-400">PLATFORM</h2>

      
      <p className="mb-4 text-gray-800">
        Rule Builder is a combined Form and Data Management platform tailored for advanced web applications. It enables rapid form creation using a simple drag-and-drop interface, generating JSON schemas to dynamically render forms and create APIs for seamless submissions.
      </p>
      <p className="mb-4 text-gray-800">
        The platform supports comprehensive form and resource management through its powerful modules:
      </p>

      
      <ul className="list-none pl-0">
        {listItems.map((item, index) => (
          <li key={index} className="flex items-start mb-4">
            <img src={listImage} alt="List icon" className="w-6 h-6 mr-3" />
            <div>
              <strong className='text-orange-400'>{item.title}:</strong> {item.description}
            </div>
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
};

export default FormsAndRuleBuilder;
