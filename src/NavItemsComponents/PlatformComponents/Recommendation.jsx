import React from 'react';

const Recommendation = () => {
  return (
    <div>
    <div className="container mx-auto h-[85vh] p-4 mt-20 bg-white">
      
      <div className="flex items-center mb-4">
        <div className="bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold">
          02
        </div>
        <h1 className="text-3xl font-bold ml-2 text-orange-500">
          RECOMMENDATION ENGINE
        </h1>
      </div>
      <h2 className="text-xl font-bold mb-5 text-gray-400">PLATFORM</h2>


      
      <p className="mb-4 text-gray-800">
        Our recommendation engine is designed to cater to our different applications, reducing multiple user interactions and thus directly reducing the process completion time.
      </p>
      <p className="mb-4 text-gray-800">
        For example, the recommendation engine eliminates the need for users to manually select from a wide range of system-provided fixed parameters.
      </p>
      <p className="mb-4 text-gray-800">
        Users can provide in their own words what they are looking for using free-form text. The recommendation engine leverages an advanced NLP component to process this input and offers suggestive selects, streamlining the process further.
      </p>
    </div>
  </div>
  );
};

export default Recommendation;
