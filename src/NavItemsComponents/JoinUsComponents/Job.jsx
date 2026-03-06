import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { jobs } from "./jobData";
import LocationOnIcon from "@mui/icons-material/LocationOn";


const Job = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find((job) => job.id === parseInt(id));

  if (!job) {
    return (
      <div className="p-6 max-w-4xl mx-auto ">
        <h1 className="text-2xl font-bold">Job not found</h1>
        <button
          onClick={() => navigate("/")}
          className="bg-blue-500 text-white py-2 px-4 rounded mt-4"
        >
          Go Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{job.title}</h1>
      <p className="text-gray-700 mb-2">
        <div className="flex items-center text-gray-500 mt-1">
            <LocationOnIcon clxassName="text-gray-600" fontSize="small" />
            {job.location}
        </div>
      </p>
      <h2 className="text-xl font-semibold mt-4 mb-2">Description:</h2>
      <ul className="list-disc list-inside text-gray-600 mb-4">
        {job.description.map((point, index) => (
          <li key={index} className="mb-1">{point}</li>
        ))}
      </ul>
      <h2 className="text-xl font-semibold mt-4 mb-2">Requirements:</h2>
      <ul className="list-disc list-inside text-gray-600 mb-6">
        {job.requirements.map((requirement, index) => (
          <li key={index} className="mb-1">{requirement}</li>
        ))}
      </ul>
      <button
        onClick={() => alert("Application submitted!")}
        className="bg-green-500 text-white py-2 px-4 rounded"
      >
        Apply
      </button>
    </div>
  );
};

export default Job;
