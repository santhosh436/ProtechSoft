import React from 'react';

const WhyAnalysis = () => {
  return (
    <div>
      <div className="max-w-[1350px] mx-auto px-4 py-8 mt-20">
        <h1 className="text-orange-500 font-bold text-left mb-6 text-[22px] sm:text-[25px] md:text-[28px] lg:text-[32px]">
          5 Why Analysis
        </h1>

        <section className="text-left mb-8">
          <h2 className="text-orange-500 text-[20px] sm:text-[23px] md:text-[26px] font-semibold">
            Introduction to 5 Why Analysis
          </h2>
          <p className="mt-4 text-base sm:text-lg md:text-xl w-full">
            In sequel to the Why analysis, we introduce a concept, which is called the 5 How analysis. Before getting into the 5 How analysis, let us revise the 5 Why analysis.
          </p>
        </section>

        <section className="mb-8">
          <h3 className="text-orange-500 text-[18px] sm:text-[22px] md:text-[24px] font-semibold">
            What is 5 Why Analysis?
          </h3>
          <p className="mt-4 text-base sm:text-lg md:text-xl">
            The 5 why analysis is a technique that repeatedly asks why to an effect that has occurred in order to determine the root cause.
          </p>
          <p className="mt-4 text-lg md:text-xl font-semibold text-black">
            Here is an example:
          </p>
          <ul className="list-disc list-inside mt-4 ml-5 text-base sm:text-lg">
            <li className="flex items-center flex-wrap gap-2">
              <span className="text-red-500 text-lg sm:text-xl font-semibold">Effect ---&gt; Production time delayed ---&gt;</span>
              <span className="text-lg sm:text-xl font-semibold">Why</span>
              <span className="text-lg sm:text-xl font-semibold text-red-500">?</span>
            </li>
          </ul>
          <p className="mt-4 text-base sm:text-lg md:text-xl">
            In order to achieve annual improvements in quality and annual reductions in cost, a corrective action should be taken with respect to the effect, which is by correcting the root cause of the effect.
          </p>
        </section>

        <section className="mb-8">
          <h3 className="text-orange-500 text-[18px] sm:text-[22px] md:text-[24px] font-semibold">
            Limitations of 5 Why Analysis
          </h3>
          <p className="mt-4 text-base sm:text-lg md:text-xl">
            The 5 Whys analysis focuses on just one cause after one cause, not taking into consideration all the factors behind the effect. This is where the CAUSE and EFFECT (alternatively fishbone) diagram comes into the picture.
          </p>
        </section>

        <section className="mb-8">
          <h3 className="text-orange-500 text-[18px] sm:text-[22px] md:text-[24px] font-semibold">
            Understanding the CAUSE and EFFECT Diagram
          </h3>
          <p className="mt-4 text-base sm:text-lg md:text-xl">
            This analysis is a visual way of analyzing all the root causes behind an effect. It considers all the directly related causes and individually in each cause repeats the same thing again.
          </p>
          <p className="mt-4 text-base sm:text-lg md:text-xl">
            Here is an example:
          </p>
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
              <div className="ml-4 text-lg font-bold text-center">Effect</div>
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
          <p className="mt-4 text-base sm:text-lg md:text-xl">
            This fishbone diagram is a very effective tool when it comes to analyzing root causes for the entire problem.
          </p>
        </section>
      </div>
    </div>
  );
};

export default WhyAnalysis;
