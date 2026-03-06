import React from 'react';
import listImage from "../KnowledgeZoneComponents/KnowledgeZoneImages/listdesign.webp";

const Hr3DMatrix = () => {
  
  const situations = [
    "Clustering expected employees",
    "Evaluating to-be employees",
    "Measuring current employee performance",
    "Taking action on the employee performance (train, motivate, terminate,…)",
    "Compensation"
  ];

  const recruitmentAxes = [
    "X-axis: Level of experience in years",
    "Y-axis: Level of innovation",
    "Z-axis: Level of communication skill"
  ];

  const recruitmentSubStages = [
    "Selecting the target employee cluster",
    "Evaluating to-be employees"
  ];

  const needAndPlanExample = [
    "Albert wants to write a program – Expectation",
    "What does he need? – A laptop – Need",
    "What does he need there? – Linux OS – Need",
    "What does he need there? – VI Editor – Root need"
  ];

  const performanceAxes = [
    "X-axis: Level of experience in years",
    "Y-axis: Overall result",
    "Z-axis: Level of communication skill"
  ];

  const actionsOnAbnormality = [
    "Train",
    "Motivate",
    "Terminate"
  ];

  const wasteConcept = [
    "Keep the employees on track always",
    "Compensation"
  ];

  
  return (
    <div>
      <div className="max-w-[1350px] mx-auto px-4 py-8 mt-20"> 
        <h1 className="font-bold text-left text-orange-500 mb-6 text-[30px]">
          HR 3D Matrix
        </h1>
        <p className="mt-4 text-lg w-full">
          Human resource management has been considered as an abstract concept for the last few decades. Any aspect of HRM has been left immeasurable, baffling all when it comes to practice. Overall, HRM is considered as something “logical” than “scientific”, forget Mathematics.
        </p>
        <p className="mt-4 text-lg">
          In this whitepaper, we deal with measurements in HRM, through a <span className='font-semibold'>universal</span> tool, which we call the <span className='font-semibold'>HR 3D Matrix</span>. This tool is universal, which means it can be used in multiple situations which then acts as a major assistant while taking HR decisions. Situations include:
        </p>
        <ul className="list-disc list-inside my-5 max-w-32xl ml-5">
          {situations.map((item, index) => (
            <li key={index} className="flex items-left mb-2">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-4 text-lg">
          Firstly, what is the HR 3D Matrix? This has two meanings in two different contexts. The first context is the recruitment stage and the second context is the performance stage. We begin with the first context.
        </p>
        <p className="mt-4 text-lg">
          The HR 3D Matrix, as its name sounds, is a three-dimensional matrix, with the x, y, z axes as usual and
        </p>
        <ul className="list-disc list-inside my-5 max-w-32xl ml-5">
          {recruitmentAxes.map((item, index) => (
            <li key={index} className="flex items-left mb-2">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-lg">
          One thing you must note is that communication skills are not language skills. This skill is the ability to understand an object and document the object. For example, if there is an issue in the requirements document, a person who understands that issue and documents that issue in a way that conveys the issue clearly to the requirements team has communication skills.
        </p>
        <p className="mt-4 text-lg">
          We define an <span className='font-semibold'>HR Point</span> as a point in the matrix whose coordinates are (x, y, z) and that point represents the employee, where the x-coordinate represents their experience, the y-coordinate represents their level of innovation, and the z-coordinate represents their communication skill. Overall, we are visualizing the position of an employee (not necessarily current) as a point in space.
        </p>
        <p className="mt-4 text-lg">
          This looks great to hear, but unfortunately, this is just the tip of the iceberg. The problem begins now: how do we measure the levels of experience, innovation, and communication? To make this a sensible question, let us first understand the context of this measurement. We are in the recruitment stage, but there are two sub-stages:
        </p>
        <ul className="list-disc list-inside my-5 max-w-32xl ml-5">
          {recruitmentSubStages.map((item, index) => (
            <li key={index} className="flex items-left mb-2">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-lg">
          Since they are in order, we begin with the first. Basically, we want to select the cluster of HR points, or the cluster of employees we expect to be in our organization, and if any to-be employee, after being placed his HR point is out of our cluster, he will simply be rejected. No hypothesis, pure mathematics.
        </p>
        <p className="mt-4 text-lg">
          Now we answer your question, how do we decide the expected experience, innovation skill, and communication? That depends on the future plan of ours. And how do we first measure these quantities? Experience is trivially in years, but what about the other two? Here is where we use another tool of ours, the <span className='font-semibold'>Need and Plan Diagram</span>. Let us brief this tool out for you. This tool is an extension of the <span className='font-semibold'>5 What’s Analysis</span> which is by asking “What’s” repeatedly to an expectation and reaching the root need. Here is an example:
        </p>
        <ul className="list-disc list-inside my-5 max-w-32xl ml-5">
          {needAndPlanExample.map((item, index) => (
            <li key={index} className="flex items-left mb-2">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-lg">
          The need and plan diagram classifies the set of all needs, then moves on individually to each of those needs and classifies those individual needs into more sets of needs until the set of all root needs is classified.
        </p>
        <p className="mt-4 text-lg">
          How can we use this for our purpose? The level of innovation depends on the skillset we expect. So, we create a need and plan diagram and find out the root skillset that we expect from the employee. The cardinality of that set would be our y-coordinate. Similarly, we can evaluate the z-coordinate. Our cluster now is the set:
        </p>
        <p className='text-center my-6 text-lg'>
          S = &#123;(x, y, z) | x &ge; x<sub>0</sub>, y &ge; y<sub>0</sub>, z &ge; z<sub>0</sub>&#125;
        </p>
        <p className="mt-4 text-lg">
          Moving on to the next sub-stage, we want to evaluate the to-be employee. Finding out his x-coordinate is a cake. We now need to evaluate his y and z coordinates. The y-coordinate can be evaluated by the lead, who asks technical questions and the number of right answers in that scheme per se shall be his y-coordinate. Finally, the z-coordinate can be evaluated by the lead and the HR team together, by asking more questions based on documentation styles and understanding power. If his/her HR point is in our cluster, accept him, else reject him.
        </p>
        <p className="mt-4 text-lg">
          We now move on to the second context. Although the HR 3D Matrix is universal, since we’ve changed the context, we need to slightly adjust the axes and their orientation. We redefine the HR 3D Matrix now as:
        </p>
        <ul className="list-disc list-inside my-5 max-w-32xl ml-5">
          {performanceAxes.map((item, index) => (
            <li key={index} className="flex items-left mb-2">
              < img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-lg">
          Measuring the latter two axes requires a slightly different orientation. Here is where we introduce the concept of <span className='font-semibold'>Waste</span>. Waste is anything that adds extra cost which could have otherwise been eradicated.
        </p>
        <p className="mt-4 text-lg">
          Assume that we have derived root wastes: w1,...,wn Then the overall waste W is determined by the partial differential equation:
        </p>
        <div className='text-center my-6 text-[24px]'>
          <math >
            <mi>W</mi>
            <mo>=</mo>
            <mi className="mr-2">f</mi>
            <mfrac className=" border-l-2 border-black rounded-md p-2">
              <mrow>
                <mo>&#x2202;</mo>
                <mi>W</mi>
              </mrow>
              <mrow>
                <mo>&#x2202;</mo>
                <mi>W</mi>
                <msub>
                  <mi>1</mi>
                </msub>
              </mrow>
            </mfrac>
            <mo>,</mo>
            <mo>&#x2026;</mo>
            <mo>,</mo>
            <mfrac className=" border-r-2 border-black rounded-md p-2">
              <mrow>
                <mo>&#x2202;</mo>
                <mi>W</mi>
              </mrow>
              <mrow>
                <mo>&#x2202;</mo>
                <mi>W</mi>
                <msub>
                  <mi>n</mi>
                </msub>
              </mrow>
            </mfrac>
          </math>
        </div>
        <p className="mt-4 text-lg">
          From this PDE, we can determine the overall waste committed by the employee, and then we use the equation:
        </p>
        <p className="my-4 text-lg italic text-center">
          Result = Efforts - Waste
        </p>
        <p className="mt-4 text-lg">
          There are two reasons for this approach:
        </p>
        <ul className="list-disc list-inside my-5 max-w-32xl ml-5">
          {wasteConcept.map((item, index) => (
            <li key={index} className="flex items-left mb-2">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-lg">
          In order to keep the employees on track, we need to measure their performance continuously. If we find any abnormality in performance, the HR team will do one of these:
        </p>
        <ul className="list-disc list-inside my-5 max-w-32xl ml-5">
          {actionsOnAbnormality.map((item, index) => (
            <li key={index} className="flex items-left mb-2">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-lg">
          The greatest use of this tool comes into picture now, compensation. Compensation has been regarded as a highly hypothetical and un-scientific aspect. But with this tool, we can mathematically evaluate compensation by solving the partial differential equation:
        </p>
        <div className='text-center text-[24px] my-6'>
          <math >
            <mi>C</mi>
            <mo>=</mo>
            <mfrac>
              <mrow>
                <mo>&#x2202;</mo>
                <mi>C</mi>
              </mrow>
              <mrow>
                <mo>&#x2202;</mo>
                <mi>x</mi>
              </mrow>
            </mfrac>
            <mo>&#xD7;</mo>
            <mi>x</mi>
            <mo>+</mo>
            <mfrac>
              <mrow>
                <mo>&#x2202;</mo>
                <mi>C</mi>
              </mrow>
              <mrow>
                <mo>&#x2202;</mo>
                <mi>y</mi>
              </mrow>
            </mfrac>
            <mo>&#xD7;</mo>
            <mi>y</mi>
            <mo>+</mo>
            <mfrac>
              <mrow>
                <mo>&#x2202;</mo>
                <mi>C</mi>
              </mrow>
              <mrow>
                <mo>&#x2202;</mo>
                <mi>z</mi>
              </mrow>
            </mfrac>
            <mo>&#xD7;</mo>
            <mi>z</mi>
          </math>
        </div>
        <p className="mt-4 text-lg">
          Note that this only tells us about how much money we should spend on the employee, not about where to spend it. To figure out where to spend it, we determine the employee’s motivation factors and allocate the money according to what motivates them the most.
        </p>
        <p className="mt-4 text-lg">
          All in all, we conclude that the <span className='font-semibold'>HR 3D Matrix</span> is a universal tool, consistent and is a beautiful mix of concepts such as waste, the need and plan diagram to be able to measure abstraction. As we know, where all the are measurable quantities.
        </p>
        <p className="mt-4 text-lg italic text-center">
          Abstraction = f(m<sub>1</sub>,...,m<sub>n</sub>)
        </p>
        <p className="mt-4 text-lg">
          where all the m<sub>i</sub> are measurable quantities.
        </p>
      </div>
    </div>
  )
}

export default Hr3DMatrix;