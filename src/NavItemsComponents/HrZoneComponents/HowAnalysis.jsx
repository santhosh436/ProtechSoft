import React from 'react';
import listImage from "../KnowledgeZoneComponents/KnowledgeZoneImages/listdesign.webp";

const HowAnalysis = () => {
  
  const analysisSteps = [
    "Goal --> Shorten production time --> How?",
    "Step --> Keep the coders clear about the task --> How?",
    "Step --> Lead should provide clear requirements --> How?",
    "Step --> Lead should analyze the requirements --> How?",
    "Step --> He should allocate time properly --> How?",
    "Step --> He should be planned --> Root Step"
  ];

  return (
    <div>
      <div className="max-w-[1350px] mx-auto px-4 py-8 mt-20">
        <h1 className="text-orange-500 font-bold text-left mb-6 text-[25px] md:text-[28px] lg:text-[32px]">
          5 How Analysis
        </h1>
        <p className="my-4 text-lg md:text-xl">
          The 5 Hows and sequentially the STEP and GOAL diagram. First, let us understand the notion of a 5 Hows analysis, and why do we need it. Here is an example:
        </p>
        <ul className="list-disc list-inside mt-4 max-w-32xl ml-5">
          {analysisSteps.map((step, index) => (
            <li key={index} className="flex items-left mb-2">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              <span className="text-sm md:text-base lg:text-lg">{step}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 mb-8 text-lg md:text-xl">
          The 5 Hows analysis is a powerful tool, since it can be used to find the root steps behind achieving a result, and eradicate strategies that would not work, since there would be ambiguity while approaching the root step. The "Hows" here need not be direct "Hows", they can be questions with huge emphasis on "How", for example: "How do you know this?" or "How does this guarantee that" and etc. Similar to the 5 Whys analysis, the 5 Hows analysis is inconsistent, which is why we introduce the STEP and GOAL diagram. This diagram is a visual representation of all the suggestions, strategies and etc in a very detailed manner.
        </p>
        <h2 className="text-orange-500 text-2xl md:text-3xl font-bold mb-10">Here is an Example</h2>
        <div className="flex flex-wrap justify-center items-center gap-6">
            <div className="flex flex-col items-center w-[90%] sm:w-[40%] md:w-auto">
              <div className="bg-green-500 text-white font-bold px-4 py-2 rounded-md mb-4 text-sm md:text-base">
                Cause 1
              </div>
              <div className="space-y-2">
                <div className="flex flex-col items-center">
                  <div className="text-sm">1.1 / 1.2</div>
                  <div className="h-1 w-8 bg-gray-300"></div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-sm">1.3 / 1.4</div>
                  <div className="h-1 w-8 bg-gray-300"></div>
                </div>
              </div>
              <div className="h-0.5 w-20 bg-gray-400 my-4"></div>
              <div className="space-y-2">
                <div className="flex flex-col items-center">
                  <div className="text-sm">3.1 / 3.2</div>
                  <div className="h-1 w-8 bg-gray-300"></div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-sm">3.3 / 3.4</div>
                  <div className="h-1 w-8 bg-gray-300"></div>
                </div>
              </div>
              <div className="bg-sky-500 text-white font-bold px-4 py-2 rounded-md mt-4 text-sm md:text-base">
                Cause 3
              </div>
            </div>

            <div className="flex items-center w-full sm:w-auto">
              
              <div className="text-lg text-gray-700 text-center md:hidden">
                -----------------------&gt;
              </div>
              
              <div className="hidden md:block text-lg text-gray-700 text-center">
                --------------------------------------------&gt;
              </div>
              <div className="ml-4 text-lg font-bold text-center">Goal</div>
            </div>


            <div className="flex flex-col items-center w-[90%] sm:w-[40%] md:w-auto">
              <div className="bg-purple-500 text-white font-bold px-4 py-2 rounded-md mb-4 text-sm md:text-base">
                Cause 2
              </div>
              <div className="space-y-2">
                <div className="flex flex-col items-center">
                  <div className="text-sm">2.1 / 2.2</div>
                  <div className="h-1 w-8 bg-gray-300"></div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-sm">2.3 / 2.4</div>
                  <div className="h-1 w-8 bg-gray-300"></div>
                </div>
              </div>
              <div className="h-0.5 w-20 bg-gray-400 my-4"></div>
              <div className="space-y-2">
                <div className="flex flex-col items-center">
                  <div className="text-sm">4.1 / 4.2</div>
                  <div className="h-1 w-8 bg-gray-300"></div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-sm">4.3 / 4.4</div>
                  <div className="h-1 w-8 bg-gray-300"></div>
                </div>
              </div>
              <div className="bg-teal-500 text-white font-bold px-4 py-2 rounded-md mt-4 text-sm md:text-base">
                Cause 4
              </div>
            </div>
          </div>
      </div>
    </div>
  );
};

export default HowAnalysis;
