import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { jobs } from "./jobData";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const Jobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredJobs, setFilteredJobs] = useState(jobs);

  
  const locationParam = searchParams.get("location") || "";
  const typeParam = searchParams.get("type") || "";
  const searchParam = searchParams.get("search") || "";

  
  useEffect(() => {
    const filtered = jobs.filter(
      (job) =>
        (locationParam ? job.location === locationParam : true) &&
        (typeParam ? job.type === typeParam : true) &&
        (searchParam
          ? job.title.toLowerCase().includes(searchParam.toLowerCase())
          : true)
    );
    setFilteredJobs(filtered);
  }, [locationParam, typeParam, searchParam]);

  const handleFilterChange = (key, value) => {
    const newParams = { ...Object.fromEntries(searchParams.entries()), [key]: value };
    if (!value) delete newParams[key]; 
    setSearchParams(newParams);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Filters */}
      <div className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Search by Title"
            value={searchParam}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="border p-2 rounded w-full"
          />
          <select
            value={locationParam}
            onChange={(e) => handleFilterChange("location", e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="">All Locations</option>
            <option value="New York">New York</option>
            <option value="San Francisco">San Francisco</option>
            <option value="Remote">Remote</option>
          </select>
          <select
            value={typeParam}
            onChange={(e) => handleFilterChange("type", e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="">All Types</option>
            <option value="Fresher">Fresher</option>
            <option value="Experience">Experience</option>
          </select>
        </div>
      </div>

      {/* Job Openings */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">
          Job Openings ({filteredJobs.length})
        </h2>
        {filteredJobs.length > 0 ? (
          <ul className="space-y-4">
            {filteredJobs.map((job) => (
              <li
                key={job.id}
                className="border p-4 rounded hover:shadow-lg flex justify-between items-center"
              >
                <div className="flex flex-col flex-1">
                  <h3 className="text-lg sm:text-xl font-bold">{job.title}</h3>
                  <div className="flex items-center text-gray-500 mt-1">
                    <LocationOnIcon className="text-gray-600" fontSize="small" />
                    {job.location}
                  </div>
                </div>
                {/* Fixing the button width and positioning */}
                <Link
                  to={`/job/${job.id}?${searchParams.toString()}`} 
                  className="bg-orange-400 text-white py-2 px-4 rounded w-[120px] text-center" 
                >
                  View Job
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-center mt-6">No Jobs Found</p>
        )}
      </div>
    </div>
  );
};

export default Jobs;
