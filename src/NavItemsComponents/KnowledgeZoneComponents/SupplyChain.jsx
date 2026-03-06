import React from "react";
import listImage from "./KnowledgeZoneImages/listdesign.webp";

import sp3 from "./KnowledgeZoneImages/sp3.webp";
import sp1 from "./KnowledgeZoneImages/sp1.webp";
import sp2 from "./KnowledgeZoneImages/sp2.webp";
import sp4 from "./KnowledgeZoneImages/sp4.webp";
import sp5 from "./KnowledgeZoneImages/sp5.webp";
import sp6 from "./KnowledgeZoneImages/sp6.webp";
import sp7 from "./KnowledgeZoneImages/sp7.webp";
import sp8 from "./KnowledgeZoneImages/sp8.webp";
import sp9 from "./KnowledgeZoneImages/sp9.webp";


const SupplyChain = () => {
  return (
    <div className="max-w-[1350px] mx-auto px-4 py-8 mt-20"> 
      <h1 className="text-orange-400 font-bold text-left mb-6 text-[33px]">
        Supply Chain Management
      </h1>
      <section className="text-left mb-8">
        <h2 className="text-orange-400 text-[25px] font-semibold uppercase">Introduction</h2>
        <p className="mt-4 text-lg w-full">
          Discerning supply chain management as an exquisite part of stupendous growth is one of the most paramount realizations that any firm must make. The true question stands, why exactly do we have to believe that the supply chain management framework is not secondary to a colossal growth strategy but works simultaneously with the multitude of strategies that are embedded in the strategic growth framework?
        </p>
      </section>
      <section className="mb-8">
        <h3 className=" text-[21px] font-semibold text-gray-800">Definition of Supply Chain</h3>
        <p className="mt-4 text-lg">
          A supply chain is a network of nodes, each that is assigned a responsibility which chooses itself from procurement, transformation or transmission of materials and information all the way from the ultimate transmitter (Raw material supplier) to the ultimate procurer (consumer).
        </p>
        <p className="mt-4 text-lg">
        Now that we know what a supply chain is, let us understand the notion of supply chain management.
        </p>
      </section>
      <section className="mb-8">
        <h3 className="text-[21px] font-semibold text-gray-800">Definition of Supply Chain Management</h3>
        <p className="mt-4 text-lg">
          Supply chain management is the art of aligning the supply chain with respect to a strategy and facilitating point-to-point connections between nodes of the supply chain optimally.
        </p>
        <p className="mt-4 text-lg">
        What is that strategy? Well, the strategy is the one that belongs to the strategic growth framework, more specifically, that part of the strategic growth framework which deals with the marketing framework. This explains why the supply chain management framework goes hand in hand with many of the strategies that fit in the strategic growth framework.
        </p>
        <p className="mt-4 text-lg">
        If we were to represent supply chain management mathematically, then we would define it as:
        </p>
        <p className="mt-4 text-lg">
        Supply Chain Management = f(Strategy, Optimized Logistics) 
        </p>
        <p className="mt-4 text-lg">
        Optimized logistics is something that we call logistics that incorporates mathematical concepts to reduce waste. So what is logistics?
        </p>
      </section>
      <section className="mb-8">
        <h3 className="text-[21px] font-semibold text-gray-800">Definition of Logistics Management</h3>
        <p className="mt-4 text-lg">
        Logistics management is the art of planning and delivering a strategy in real-time through facilitating entities befittingly.
        </p>
        <p className="mt-4 text-lg">
        The keywords ”delivering” and ”entities” are very very important. By delivering, we mean, projecting the strategy into reality, and by entities, we mean the participating nodes in our strategy.
        </p>
        <p className="mt-4 text-lg">
        Now that you have a good hold on what supply chain management is, we will now talk about the history and evolution of supply chain management.
        </p>

      </section>
      <section className="mb-8">
        <h2 className="text-orange-400 text-[23px] font-semibold uppercase">The History of Supply Chain Management</h2>
        <p className="mt-4 text-lg text-left">
          The term supply chain management was first coined by British logistician Keith R Oliver in an interview in 1983. Although it was Keith who popularized this term, the concept dates back to the 1950s, right after World War II.
        </p>
      </section>
      <section className="mb-8">
        <ul className="list-disc list-inside mt-4 max-w-32xl ml-5">
          <li className="mb-2.5 flex items-left">
            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
            Misconception - 1950s
          </li>
          <li className="mb-2.5 flex items-center">
            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
            Fragmentation - 1960s
          </li>
          <li className="mb-2.5 flex items-center">
            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
            Consolidation - 1980s
          </li>
          <li className="mb-2.5 flex items-center">
            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
            Integration - 2000s
          </li>
          <li className="mb-2.5 flex items-center">
            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
            Automation - 2010s
          </li>
        </ul>
      </section>
      <section className="mb-8">
        <h4 className="text-orange-400 text-[23px] font-semibold uppercase">Misconception</h4>
        <p className="mt-4 text-lg">
        This stage was outright after the world war 2. At this point of time, industrialists thought that the delivery stage of any product is just packaging and transportation. So you make a product, pack it and just transport it. Packing is relatively a ”noisy” concept for the context, i.e. packing protocols are pretty much covered in other areas, so we will focus more on the transportation aspect.
        </p>
        <p className="text-lg mt-4">Transportation is no joke, we can't say that transportation simply means moving from one place to another. There is one factor that escalates the difficulty of transportation: ”Optimism”. Firms really need to optimize transportation costs, for which an enormous use of mathematical concepts is necessary. In this article, we solve the general transportation problem:</p>
        <p className="text-lg mt-4">Assume that there are m different ways of transport, t1, . . . , tm, n different destinations d1, . . . , dn and distance D1, . . . ,Dnand a total of T1, . . . , Tn goods to be transported to the n destinations. Using transport ti has cost ci per mile and gi number of goods need to be transported to destination di, while the total capacity that ti can hold is Ci. Find the optimal way of executing this task</p>
      </section>
      <section className="mb-8 text-left">
        <p className="mt-4 text-lg">
          The expressions that we want to minimize are:
        </p>
        <p className="mt-4 text-lg italic text-center">
          <p className="mr-16">m</p>
          ∑ o<sub>ij</sub> C<sub>j</sub> D<sub>i</sub>
          <p className="mr-16">j=1</p>
        </p>
        <p className="mt-4 text-lg">
          where o<sub>ij</sub> is the number of times transport means t<sub>j</sub> has been used to reach destination d<sub>i</sub> for all i.
        </p>
        <p className="mt-4 text-lg italic ">
          Another constraint we have for the above expression is: <br />
        </p>
        <p className="mt-4 text-lg italic text-center">
        <p className="mr-16">m</p>
          ∑ o<sub>ij</sub> C<sub>j</sub> ≥ g<sub>i</sub>
          <p className="mr-16">j=1</p>
        </p>
        <p className="mt-4 text-lg">
          for all i because the transportation should be able to deliver all the goods successfully to the respective destinations.
        </p>
        <p className="text-lg mt-6">To reduce lead time, the best option is to do all of it simultaneously, because definitely there will be enough trucks for transportation, and there is no use waiting for the truck to go and come and send them for delivery again, since the cost is the same, but the time is getting wasted. So the best solution for lead time reduction is to simultaneously deliver the goods to all dealers.</p>
      </section>
      <section className="mb-8">
        <h4 className="text-orange-400 text-[23px] font-semibold text-left uppercase">Fragmentation & Consolidation</h4>
        <p className="mt-4 text-lg text-left">
          In the 1960s, industrialists realized the need to segregate the delivery of a product into different dimensions, 
          since purely transporting goods from one place to another would turn out to be a total waste if we did not take care of the more important aspects, 
          such as inventory management. At that point, industrialists charted out the tasks that have to be carried out during delivering the product to the end consumers:
        </p>
        <ul className="list-none mt-4 max-w-32xl ml-5">
          <li className="mb-2.5 flex items-center">
            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
            Demand Forecasting
          </li>
          <li className="mb-2.5 flex items-center">
            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
            Sourcing
          </li>
          <li className="mb-2.5 flex items-center">
            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
            Materials Handling
          </li>
          <li className="mb-2.5 flex items-center">
            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
            Inventory Management
          </li>
          <li className="mb-2.5 flex items-center">
            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
            Job Scheduling
          </li>
          <li className="mb-2.5 flex items-center">
            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
            Production Planning
          </li>
          <li className="mb-2.5 flex items-center">
            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
            Order Processing
          </li>
        </ul>
        <p className="mt-4 text-lg text-left">
        The reason why this era was known as the fragmentation era was because each of these tasks discussed above were considered as separate tasks. Separate teams were set out for each task, and thus there was a lot of miscommunication between them. For example, the demand forecasting team has to report to the sourcing team who will report to the inventory management team and etc, and if some information is miscommunicated, it could lead to chaos. Moreover, teams would have no concrete idea on what they are supposed to do, as this separation between teams is ghastly and does not serve the sole purpose of integrated work. Now due to this, in the 1980s, industrialists realized that this separation is highly pointless and since there is too much tight coupling and cohesion between these tasks, industrialists merged all these tasks into one sole task: Optimized Logistics. Another important philosophy that was embraced by industrialists was that supply chain work inside the operations of the firm as well, so every process in the operations of a firm is part of the supply chain. Every internal team member with respect to the organization was considered a node in the network. This was one of the remarkable discerns that was made by industrialists and committees at that point.
        </p>
        <p className="mt-4 text-lg text-left">At this point, all industries now turned their attention to the so-called Optimized Logistics Management. Below is a graphic view of the components involved in optimized logistics management:</p>
        <div className="flex justify-center my-6">
          <img src={sp1} alt="Optimized Logistics Management Components" className="w-full max-w-2xl" />
        </div>
        <p className="mt-4 text-lg text-left">
        As you can see in the figure, four of the seven components involved in optimized logistics are inside the Materials Management section and two of them are in the Physical Distribution section. With respect to a firm, materials management refers to cultivating and maintaining materials, while physical distribution refers to the distribution and flow part of the supply chain. The reason why Oliver made this distribution at that time was because he realized that to consider the entire supply chain holistically as one functional unit, it was necessary to categorize these fragments subtly into categories depending on the major functionality of the supply chain. Another important decision of his was to separate Inventory Management from both materials management and physical distribution. Since inventory management tries to fill the gap between them, it is partially materials management and partially physical distribution.
        </p>
        <p className="mt-4 text-lg text-left">
        Now, to scent the beauty of this dissociation, we will first talk about materials management and physical distribution, and then connect these through inventory management. In each of materials management and physical distribution, we shall talk about why exactly these two major components contain explicitly, the minor components.
        </p>
      </section>
        <section className="mb-8">
          
          <h4 className="text-orange-400 text-[23px] font-semibold text-left uppercase">Materials Management</h4>
          <p className="mt-4 text-lg text-left">
            When it comes to materials management, as the definition states, this is related to manipulation of materials. If we want to manipulate materials, 
            we need to know the supply that is required. What motivates the decision that finalizes our bill of materials? The demand of course. 
            This is exactly why we need to forecast demand. Now, when you know the demand, you need to plan the requirements and the processes, 
            which is why we have production planning included. What do you do after you have a plan? We need to source the materials of course, 
            which is why we have sourcing. Finally, when the materials are sourced, we have to handle those materials, 
            where handling is an activity that is considered to choose itself from transformation or transportation. 
            Now that you know what exactly persists in the materials management framework, let's dig in deeper into the four components of this framework.
          </p>

          
          <h5 className="text-[21px] font-semibold text-gray-800 mt-6">Forecast Demand</h5>
          <p className="mt-2 text-lg text-left">
            When we say “forecast”, which literally means “predicting the future”, we expect objects, heavily derived from the mathematical framework, to be instantiated. 
            What kinds of objects? To know about that, keep reading, and that will be covered in the upcoming sections.
          </p>
          <p className="mt-2 text-lg text-left">
            Forecasting demand as a whole is a very complex concept. But to get a sense of how to forecast, we generally try to derive from the marketing 2.0 framework, 
            which corresponded to Gen X, concepts that pertained to the creation of value. In short terms, forecasting demand was a process that undergoes a subtle “give and take” policy.
          </p>
          <p className="mt-2 text-lg text-left">
            Since most firms considered supply chain management as a separate functional unit, and not something that integrates with other departments, demand forecasting was not very successful, and planned attacks seldom existed.
          </p>
          <p className="mt-2 text-lg text-left">
            So how exactly is demand being forecasted? To know that, keep following me to the next sections.
          </p>

          
          <h5 className="text-[21px] font-semibold text-gray-800 mt-6">Production Planning</h5>
          <p className="mt-2 text-lg text-left">
            When we have some idea on the demand, and the final features of the product are finalized, we have to plan the requirements and the entire production process. 
            This is a highly generic statement, when we enter the specifics for each industry, we find different techniques in each of them.
          </p>
          <p className="mt-2 text-lg text-left">
            What we will do instead is try to write out some generic outlines as to how we can plan our production.
          </p>
          <p className="mt-2 text-lg text-left">
            Firstly, in any production plan, there are three components:
          </p>

          <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              People
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Processes
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Common Components
            </li>
          </ul>

          <p className="mt-4 text-lg text-left">
            First, when it comes to people, there are some generic management techniques one needs to know. Firstly, and most importantly, the transfer of artifacts between people has to be minimized. We don't want someone to look up to someone else's work. Next, we need to keep track of people's work. Finally, as said by Mark Christopher, supply chain exist inside a firm as well, we must try to impart some basic supply chain management principle while transferring artifacts from person to person.
          </p>
          <p className="mt-4 text-lg text-left">
            Second, processes are something that co-exist within each other and the entire firm. Now, we try to understand in quite a bit of detail, about process management.
          </p>
          <p className="mt-4 text-lg text-left">
            Process management is the art of managing processes in ways that meet demand after successful forecasting of it. There are three types of processes:
          </p>

          <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Senior Processes
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Core Processes
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Supportive Processes
            </li>
          </ul>

          <p className="mt-4 text-lg text-left">
            Senior processes are processes that govern and control the core processes and strategies in ways that keep the deviations in statistical business figures under control.
          </p>
          <p className="mt-4 text-lg text-left">
            Core processes are the processes that actually convert inputs into valuable outputs. These processes can be considered as transformation processes.
          </p>
          <p className="mt-4 text-lg text-left">
            Supportive processes are processes that assist the core processes, for example, parallel sub-processes in the chain of core processes.
          </p>

          <p className="mt-4 text-lg text-left">
            The goal of the firm should be managing these three processes in ways that meet profitability and consequently demand. Senior processes should be very efficient and quick in reaction. Most senior processes abide decentralized management rules.
          </p>
          <p className="mt-4 text-lg text-left">
            When designing core processes, there are three questions to be addressed.
          </p>

          <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              What do we need?
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Why do we need?
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Who do we need?
            </li>
          </ul>

          <p className="mt-4 text-lg text-left">
            The first question is in regard with the aspect that is lagging in the firm. For example, a car manufacturer lags windshields. The second question is in regard with the reason of that need. In the windshields situation, windshields are mandatory, because if it rains then drivers won't be able to see clearly. Finally, the third question is in regard with the set of ground workers who shall execute the task.
          </p>
          <p className="mt-4 text-lg text-left">
            When these questions are addressed, we ask this set of questions again. Which means, in order to successfully attach the windshield in the car, the questions are asked once more, what do we need, why do we need and who do we need. These questions are asked step by step until the entire design is very clear.
          </p>
          <p className="mt-4 text-lg text-left">
            Designing requires high level of organization, after each set of questions, the needs should be arranged in order, so when we reach the final needs, where no more questions can be asked, the entire process design is in order. Here is the example of the "what do we need" for a car windshield:
          </p>
          <div className="flex justify-center my-6">
            <img src={sp2} alt="Core Process Design Example" className="w-full max-w-2xl" />
          </div>
          
          <p className="mt-4 text-lg text-left">
          And so the root needs are reached and organized. Another important fact that we must consider is that, when we put '+' between two non-machinery attributes, it means there is another machine that assembles them together. So for the motor leaf, between wires and frame design, there is a second machine that puts them together. Finally, all the three nodes, wiper, motor and pivot are all assembled together to make a windshield
          </p>
          <p className="mt-4 text-lg text-left">
          This means, under a node, if there are n non-machinery attributes, there should be at least one more machine that combines those child-nodes together to make the parent node successful.
          </p>
          <p className="mt-4 text-l text-left">
          Drawing the design in the form of a flow chart always helps, because it gives a very good visual. Designing core processes are not the job of one man or one group. It requires the whole organization to work towards it.
          </p>
          <p className="mt-4 text-lg text-left">
          I have also discussed the notion of supportive processes above, the process that is sub-designed under the core process that assembles more than one non-machinery attribute is called as a supportive process. Supportive processes can also be called as parallel dependent processes. One example of supportive processes is the HR training process that undergoes in any firm.
          </p>
          <p className="mt-4 text-lg text-left">
          When we do this, we get a very good idea as to what exactly we want and how we are going to achieve it, and therefore, it is now time to move ahead to the next step which we must take: Sourcing.
          </p>

    
          <h5 className="text-[21px] font-semibold text-gray-800 mt-6">Sourcing</h5>
          <p className="mt-2 text-lg text-left">
          Sourcing with respect to a firm is about sourcing external materials into the organization, i.e. purchasing materials. This may sound fairly easy, but as far as Optimized Logistics is concerned, it is not. Now, we present the sourcing problem
          </p>
          <p className="mt-2 text-lg text-left">
          Assume that you want to purchase M materials of the same type, and you have suppliers S1, . . . , Sn, and suppler Si quotes cost ci per material. On order of xi,j or more materials from supplier Si, for 1 ≤ i ≤ n and 1 ≤ j ≤ f(i), where f is the function that sends supplier indices to the amount of schemes, you get a discount of di,j percentage. Each supplier Si can supply at most Ti materials. What is the optimal way we can place our orders to these suppliers?
          </p>
          <p className="mt-2 text-lg text-left">
          We want to optimize:
          </p>

          
          <div className="text-center mt-4 text-lg">
            <p className="mr-10">n</p>
            <p>S = ∑ Y<sub>i</sub>C<sub>i</sub> x 1<sub>yi</sub>  </p>
            <p className="mr-10">i=1</p>
          </div>

          <p className="mt-4 text-lg text-left">
            We also have the constraints:
          </p>
          <div className="text-center mt-4 text-lg">
            <p className="ml-3">n</p>
            <p>M = ∑ Y<sub>i</sub> </p>
            <p className="ml-3">i=1</p>
          </div>
          <p className="mt-4 text-lg text-left">
            as well as
          </p>
          <p className="mt-4 text-lg text-center">
          yi ≤ Ti∀ 1 ≤ i ≤ n
          </p>
          <p className="mt-4 text-lg text-left">
          This problem is quite complicated, as we have indicator variables appearing in the picture. In the area of linear programming and regression, there is a technique that deals with indicator variables called sparse regression and convexifying non-linear programming problems. What we do here is basically use mathematical algorithms to simplify the use of indicator variables, which we will exclude from this paper, as it is already a huge research topic
          </p>
          <p className="mt-4 text-lg text-left">
          Once we source the materials, we move ahead to the next and the final component: Materials Handling.
          </p>

          
          <h5 className="text-[21px] font-semibold text-gray-800 mt-6">Materials Handling</h5>
          <p className="mt-2 text-lg text-left">
          Materials handling can be considered as a "controlled" execution of production planning. The fact is that things may not go as expected, and that gap is what we call delta. To control that delta, we are calling materials handling as a controlled execution of our plan. Here is where an extension of process management comes into picture: Process Control.
          </p>
          <p className="mt-2 text-lg text-left">
          The efficiency and effectivity of the process should be measurable, in which sense, there should be benchmarks which can point the level of process quality. The controlling of these parameters is called process control.
          </p>
          <p className="mt-2 text-lg text-left">
          A vague picture of the measure in quality of processes can easily be figured out while proofreading the output. But the major challenge is to figure out the exact process and aspect that is getting out of control. In order to measure that, we have some techniques
          </p>
          <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Control Charts
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              5 Whys
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Cause and Effect Diagram
            </li>
          </ul>

          <p className="mt-4 text-lg text-left">
          Control charts are a pictorial representation of variations in the process. Control charts contain two limit lines, the UCL and LCL. If an attribute exceeds the control limits, then that attribute requires serious care, else we are good to go.
          </p>
          <p className="mt-4 text-lg text-left">
          5 Whys analysis is a singular approach to to understanding the root cause of the problem by repeatedly asking 5 Whys. The answer you get in the end is the root cause.
          </p>
          <p className="mt-4 text-lg text-left">
          Cause and Effect diagram is a multilingual approach to finding out all the root causes of an effect. Each and every aspect is discussed in detail in this analysis, unlike the 5 Whys which only goes to the root causes and does not understand the entire context behind it.
          </p>
          <p className="mt-4 text-lg text-left">
          In contrast, process controls are a form of feedback and feedforward controllers, feedback controllers being taking action after the effect and feedforward controllers being taking action before the effect.
          </p>
          <p className="mt-4 text-lg text-left">
          Investing on feedforward controllers is a lot more beneficial than investing on feedback controllers, because the effect doesn't even happen!
          </p>
        </section>

        <section className="mb-8">
          
          <h4 className="text-orange-400 text-[23px] font-semibold text-left uppercase">Physical Distribution</h4>
          <p className="mt-4 text-lg text-left">
            Physical distribution is focused towards the other half of the supply chain. There are two primary components in this framework: job scheduling and order processing.
          </p>
          <p className="mt-4 text-lg text-left">
            I will elaborate more on what we mean by "Order". An order to a node is a situation that commands that node to execute a certain action, in this context, transmitting. 
            So, an order does not necessarily have to be placed by a consumer; an order can be placed by any other node (including that node itself). Customer servicing is also an order.
          </p>
          <p className="mt-4 text-lg text-left">
            Now, the first thing that happens in physical distribution is the wait for an order by any node. Once we get that order, we process that order and schedule distribution jobs 
            amongst other nodes, for example, transport facilities. These are the two major components in the physical distribution framework, and now we shall dig deeper into them.
          </p>

          
          <h5 className="text-[21px] font-semibold text-gray-800 mt-6">Order Processing</h5>
          <p className="mt-2 text-lg text-left">
            We must first note that the flow of information through the supply chain is as important as that of the materials.
          </p>
          <p className="mt-2 text-lg text-left">
            When an order is placed, it is important to inform the node that placed the order about the status of the delivery. Again, delivery here is a very broad term that tries to represent 
            the expected response to an order. So, when a product arrives, it is a delivery; when a technician comes to service a repaired fridge, that is a delivery as well.
          </p>
          <p className="mt-2 text-lg text-left">
            When an order has been placed, we need to first validate whether the order can be delivered or not. If not, we have to pass back information that the order cannot be completed.
          </p>
          <p className="mt-2 text-lg text-left">
            Next, if the order can be processed, it is important to state the time taken for the order to be processed. Once the order is processed, we have to inform the receiving node that 
            the order has been processed.
          </p>
          <p className="mt-2 text-lg text-left">
            These are the fundamental concepts of order processing.
          </p>

          
          <h5 className="text-[21px] font-semibold text-gray-800 mt-6">Job Scheduling</h5>
          <p className="mt-2 text-lg text-left">
            Job scheduling in the context of optimized logistics is executing a medley of tasks in an optimal amount of time. Therefore, we present the generalized assignment problem:
          </p>
          <p className="mt-2 text-lg text-left">
            Assume that we have to complete tasks t<sub>1</sub>, . . . , t<sub>n</sub> and we have resources r<sub>1</sub>, . . . , r<sub>m</sub>. The cost to assign task t<sub>i</sub> 
            to resource r<sub>j</sub> is c<sub>i,j</sub> for all 1 ≤ i ≤ n and 1 ≤ j ≤ m. Find the most optimal way to execute these tasks.
          </p>
          <p className="mt-2 text-lg text-left">
            We say that x<sub>i,j</sub> = 1 if task t<sub>i</sub> is done by resource r<sub>j</sub> and 0 otherwise. Then, we want to optimize:
          </p>

          <div className="text-center mt-4">
            <p className="mr-14">n  m</p>
            <p>∑ ∑ x<sub>i,j</sub> ⋅ c<sub>i,j</sub></p>
            <p className="mr-12">i=1 j=1</p>
          </div>

          <p className="mt-2 text-lg text-left">
            This can, yet again, be solved using linear programming techniques.
          </p>

          
          <h4 className="text-[21px] font-semibold text-gray-800 mt-6">Inventory Management</h4>
          <p className="mt-4 text-lg text-left">
            As we said earlier, inventory management fills the gap between materials management and physical distribution, but why? First, let's understand the concept of an inventory.
          </p>
          <p className="mt-4 text-lg text-left">
            The most common mistake that is made by people is that they consider an inventory as a godown. This is what firms thought in the 1950s, i.e., the misconception era, 
            but an inventory is a lot more than that.
          </p>
          <p className="mt-4 text-lg text-left">
            Formally, an inventory is the element that connects two disjoint processes in the supply chain. In the entire supply chain, we have multiple disjoint chains; 
            a product cannot be engineered in one go from the raw materials. When materials go through a process and transform into artifacts that conclude a chain, 
            we need to store those artifacts in an inventory, and then those artifacts are pushed in as materials in another chain.
          </p>
          <p className="mt-4 text-lg text-left">
            The creation of artifacts falls under the materials management framework, while the distribution of artifacts from one chain to another falls under the physical distribution framework. 
            This is exactly why we claimed that inventory management bridges the gap between the two frameworks.
          </p>

          <p className="mt-4 text-lg text-left">
            In the optimized logistics framework, the primary objectives that we want to attain through inventory management are:
          </p>

          <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Easier locating of goods
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Minimizing physical risk and motion waste
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Coupling disjoint processes
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Controlling inflow and outflow of goods
            </li>
          </ul>

          <p className="mt-4 text-lg text-left">
            We are now ready to formally define inventory management.
          </p>
        </section>

        <section className="mb-8">
          
          <h4 className="text-orange-400 text-xl font-semibold text-left">Definition of InventoryManagement</h4>
          <p className="mt-4 text-lg text-left">
          Inventory management is the art of optimizing inventory costs, minimizing transportation cost and classifying inventory stock.
          </p>
          <p className="mt-4 text-lg text-left">
          Minimizing transportation costs has been discussed in the earlier chapter, where we presented the generic solution to the generic transportation problem, so we will be talking more about optimizing inventory costs and classifying inventory stock.
          </p>
          <h5 className="text-orange-400 text-xl font-semibold mt-6 text-left">Optimizing inventory costs</h5>
          <p className="mt-2 text-lg text-left">
          Inventory cost consists of three different costs:
          </p>
          <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Ordering cost - cost that is payed for ordering goods.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Holding cost - cost that is payed for storing the goods, such as, depreciation, deflation, taxes, spoilage, etc.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Shortage cost - cost that is payed when an order is placed by the customer but there is no stock in inventory.
            </li>
          </ul>
        
          <p className="mt-2 text-lg text-left">
          The firm's key goal must be to minimize these costs. The first and foremost cost that must be minimized is shortage costs. The other two costs don't make direct impact of the firm in the market, while shortage costs may deduce customer retention rate. The second most important cost is the holding cost. Storing too much of inventory is a phase of waste, especially for expire-able products, since they have a deadline of usage. Most importantly, overloading of inventory causes blockages in the supply chain, which is dangerous for the firm. The final and the least important cost is the ordering cost.
          </p>
          <p className="mt-2 text-lg text-left">
          Firstly, shortage cost should not exceed a penny. Secondly, holding cost must be minimized. That means, we can minimize both the shortage cost and holding cost by purchasing goods that are equal to the customer demands. This way, maximal goods shall take part in the supply chain, thus minimizing blockages. As professor showed us in the simulation exercise, minimal inventory is better than inventory overload. We can thus mathematically conclude that the reordering point would be when
          </p>
          <p className="mt-4 text-lg text-center">
          Stock at point = Forecasted demand x Receiving time
          </p>
          <p className="mt-4 text-lg text-left">
          and the reordering quantity would be
          </p>
          <p className="mt-4 text-lg text-center">
          Reordering quantity = (Receiving time + gap) x Forecasted Demand + U
          </p>
          <p className="mt-4 text-lg text-left">
          Here, receiving time is the time taken for the goods to enter the inventory. U here is the extra goods required in case there are any variations in the forecasting (buffer stock), and we are doing this because, shortage cost must equal zero. Finally, the gap is the number of days in which the reordering point appears. It is best that gap is minimized, because variations in demand shall cause blockages which can be painful. We have seen how industrialists worked with optimized logistics. Now in the next chapter, we will see how industrialists completely changed their thought process.
          </p>
          <h5 className="text-orange-400 text-xl font-semibold mt-6 text-left">Classifying Inventory Stock</h5>
          <p className="mt-2 text-lg text-left">
          The most important differentiation between an inventory and a godown is that, an inventory classifies its stock and maintains a proper catalogue of it's items. How exactly does the inventory classify its stock? First of all, inventory stock must be classified based on the demand of products. There are different analytical techniques to classify stock, such as <span className="font-semibold">ABC Analysis </span> and <span className="font-semibold">Movement Analysis</span> which were discussed in my previous article, <span className="font-semibold">MBO in Investments</span>. When we classify inventory stock appropriately, it becomes easier to locate items, and most importantly, keep the interfaces for delivering high-in demand products easier to access.
          </p>
          <p className="mt-4 text-lg text-left">
          To conclude with, inventory management is one of the most important components in optimized logistics that minimizes blockages, or bullwhips in the supply chain.
          </p>
          <h4 className="text-orange-400 text-[23px] uppercase font-semibold mt-8 text-left">Integration</h4>
          <p className="mt-4 text-lg text-left">
          Up till now, we saw how the world changed its views and perceptions on supply chain management from the second world war, till the 1980s, where industrialists considered supply chain management as a disparate functional unit. During this period, a double-dip recession hit the world, which caused severe inflation and unemployment. Why is it that this event occurred? What caused this recession? To understand that, let's first understand the situation that we can imply from the discussions above. As you might have noticed, firms at that point of time spend money on the delivery of a product without a foolproof plan. Why do we claim that they did not have a foolproof plan? Well that's simply because the forecasting of demand cannot be done without deriving concepts from marketing!
          </p>
          <p className="mt-4 text-lg text-left">
          Now let us understand what causes a double-dip recession. But before that, what is a double-dip recession? Well, a double-dip recession is a recession followed by another fresh recession before the old recession occurred.
          </p>
          <p className="mt-4 text-lg text-left">
          What causes the original recession then? Generally recession is caused when inflation increases, and inflation is caused when too many loans are pending to be fulfilled. The double-dip recession is caused when there is an imbalance between demand and supply, which would cause high levels of unemployment, or wages would be incredibly high.
          </p>
          <p className="mt-4 text-lg text-left">
          Getting back to the story, at this point of time, most firms did not forecast demand, and to execute the optimized logistics, they took loans from banks. But in the end, firms went in losses, since the demand wasn't forecasted, and loans were pending to be fulfilled. When most firms are facing losses, there would be one firm where a lot of traffic hits, and that is where the bullwhip occurs in the supply chain, unlike other firms where demand was less and supply was high, here, it would be the opposite, demand is high, while supplies are less. This made the few firms that hit a lot of traffic to increase prices in products, due to which inflation occurred, and this combination caused the double-dip recession.
          </p>

          <p className="mt-4 text-lg text-left">
          During this period in 1982, a man and his friend Tim Laser coined a term called <span className="font-semibold">Integrated Inventory Management</span>, and the main idea behind that is to integrate optimized logistics with the other functional departments such as marketing and finance.
          </p>
          <p className="mt-4 text-lg text-left">
          During an interview with electronics giant Philips, that man was triggered by a customer service manager Van T 'Hoff, where that man couldn't explain briefly about his idea of I2M. Due to this, he sub-consciously named his idea in that interview as... "Total supply chain Management". As you might have already guessed, that man is none other than Keith Oliver.
          </p>
          <p className="mt-4 text-lg text-left">
          From that point onward, in the near 1990s, firms started to integrate supply chain management not only with the operations team, but also with teams such as marketing, finance and HR. This re-shaped the way firms forecasted demand, and now you shall see the second part of demand forecasting:
          </p>
          <p className="mt-4 text-lg text-left">Forecasting is a concept that relies on three things:</p>

          <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Data
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Mathematics
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Approximations
            </li>
          </ul>
          <p className="mt-4 text-lg text-left">
          Which can be mathematically represented as
          </p>
          <p className="mt-4 text-lg text-center">Forecasting = f(Data, Mathematics, Approximations)</p>
          <p className="mt-4 text-lg text-left">
          Forecasting can be successful if and only if, the customer inputs are converted into an output, which means, the consumer behaviour and responses should be converted into a superior product with high quality measures.
          </p>
          <p className="mt-4 text-lg text-left">
          The most important aspect of all aspects in forecasting is the observational data that the firm has, in which sense, the data available about consumers on other firms. A combination of observational data and customer responses from appropriate questionnaires (which is carried out by the marketing team) shall reveal the problem that consumers are facing, and a vague figure of the demand that shall arise, for example high, medial and low.
          </p>
          <p className="mt-4 text-lg text-left">
          To come out with more accurate figures, the firm must measure customer responses by the most challenging problem they are facing, for example, scrolling down to the bottom of a page on button phones. Another important fact that must be taken into consideration is that when a consumer invests his time into answering the firm's questionnaire, he has some genuine interest towards the firm.
          </p>
          <p className="mt-4 text-lg text-left">Now the excitement and enthusiasm of the questionnaires responses shall be categorized into three:</p>
          <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              High
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Medial
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Low
            </li>
          </ul>
          <p className="mt-4 text-lg text-left">
          How do we measure excitement and enthusiasm? Well, excitement and enthusiasm are inversely proportional to the current comfort levels that the target market has with respect to the domain of our firm, so we can categorize the excitement and enthusiasm by reverse-engineering the responses given in those questionnaires.
          </p>
          <p className="mt-4 text-lg text-left">
          Assume that h are highly enthusiastic responses, m are medially enthusiastic responses and l have a low level of enthusiasm. If the marketing and quality combination is done very well, then those h customers shall be the first to purchase the product at it's release. The next question that arises is, how many of the m + l customers shall purchase the product? In order to answer that, more questionnaires should be released to samples asking them about their expressions about products of other firms when those firms sent them a set of questionnaires regarding their product. Sample size shall be selected through concepts in sampling theory which shall not be discussed here. When a set of a customers react to medial and b of those purchased the product, then b/a of the medial customers bought the product, while in the low category, d/c bought the product. Circulating such questionnaires to samples about different firms shall yield the percentage of medial and low customers that actually bought the product. Taking the poisson distribution shall tell the firm the two percentage rates ɑ and β of medial and low customers respectively who bought the product after it's release. So, the demand estimate would be
          </p>
          <div className="mt-4 text-lg text-center">
            <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;ɑm &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; βl</p>
            <p>h + -----  +  -----</p>
            <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;100 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 100</p>
          </div>
          <p className="mt-4 text-lg text-left">
          and thus the demand is forecasted.
          </p>
          <p className="mt-4 text-lg text-left">
          Note that this is a very simple model presented above, complicated models require gritty estimates which shall not be discussed in this article. From the observations above, we see how we instantiated objects from the marketing 2.0 framework, and how tight, marketing and supply chain management is.
          </p>
          <p className="mt-4 text-lg text-left">
          This decision by firms is one of the most remarkable decisions, where optimized logistics are aligned to various strategies that are present in the strategic growth framework. This was the turning point in the evolution of supply chain management, and of course, the most historical age since the past fifty years of evolving, and evolutions to come.
          </p>
        </section>
        <section className="mb-8">
        <h4 className="text-orange-400 text-[25px] uppercase font-semibold text-left mt-8">Automation</h4>
          <p className="mt-4 text-lg text-left">
            While supply chain management did evolve well, in the early 2010s, we entered the digital era. At this point of time, firms really needed to move from the traditional way of supply chain management to incorporating technologies in supply chain management.
          </p>
          
          <p className="mt-4 text-lg text-left">
            The first technology that was incorporated in supply chain was the IOIS, i.e. Interorganizational information systems. The IOIS tried to come close to the modern day technologies such as AI and IoT, but unfortunately, it failed, due to lower granularity levels. The IOIS had five levels of participation:
          </p>
          
          <ul className="list-none mt-4 ml-5">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Remote I/O node - This creates point-to-point interactions between firms and a sensor on the local I/O enables actuators to begin the processing.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Application processing node - This takes into consideration the details given by consecutive firms for packaging and delivery, and executes the task as needed.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Multi-participant exchange node - This is a degree addition of the previous node. This node enables multi-application processing, from one point to different low-level points.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Network control node - This node automates maintenance of inventory levels, figures out potential errors in the network and fixes them, so it is basically a feedback controller.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Integrating network node - This node allows other firms to integrate themselves in the supply chain, yet keeps the entire processes above stable and secure.
            </li>
          </ul>
          <p className="mt-4 text-lg text-left">
            The reason why it was less granular was because it couldn't manipulate information well. Now, we shall move on to the latest technologies, and how they escalate the quality of supply chain management. The two technologies that we will be talking about are:
          </p>
          <ul className="list-none mt-4 ml-5">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              AI & IoT
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Blockchain
            </li>
          </ul>
          <h5 className="text-gray-700 text-[23px] font-semibold mt-6">AI & IoT</h5>
          <p className="mt-4 text-lg text-left">
            The world is changing, earlier we used to have people doing physical jobs, such as delivery boys, drivers, cleaners, carpenters, technicians, and now we are going to have drones, self-driving cars, robots that clean entire houses and robots that can literally build themselves! The world ahead of us is going to be conquered by robots, robots shall replace humans, only innovators shall survive and the rest would be leading a miserable life! Drivers, cleaners, delivery boys, all go out on strikes, because if you don't, then you may not survive.
          </p>
          <p className="mt-4 text-lg text-left">
            This is a common misconception that the entire world has on AI. Many even go to the extent of demoting AI & IoT and many went out for strikes. The fact that the common man is not realizing is that AI & IoT are just regular devices and have boundaries. As Grady Booch explained in his ted-talk, "To create a machine that can replace human, it would require way too much of training". So what exactly are AI & IoT, and why can't they replace humans even at the most mundane job ever? To understand that, let's first grind some fundamentals out of AI & IoT.
          </p>
          <p className="mt-4 text-lg text-left">
            AI when expanded stands for "Artificial Intelligence". Before understanding what this term means, let us first understand what intelligence means.
          </p>
          <p className="mt-4 text-lg text-left">
            Intelligence contains two components:
          </p>
          <ul className="list-none mt- 4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Learning Ability
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Analytical Ability 
            </li>
          </ul>
          <p className="mt-4 text-lg text-left">
          Learning ability is about the ability to process information, mostly inputs and outputs. As mam cited an example, you have cats and dogs. When you feed yourself those images, and the labels, you realise that "if it looks like this, then it is a cat, otherwise it is a dog". Throughout our whole life, we have been learning. How else does a kid speak his mother tongue without any training? The kid hears the input, and sees the output, and then realises what his parents are talking about. When his mom says: "Darwaja Khol", which stands for "Open the Door" in Hindi, the kid sees, that when the Hindi word is uttered, that particular action has to take place, so the next time his mom says the same thing, he will go and open the door.
          </p>
          <p className="mt-4 text-lg text-left">
          Analytical ability is the ability to compare two different data sets and create an inference. When experienced HRs validate interviewees within seconds, it is not because they have magic inside of them, but they have seen multiple candidates. Here, they notice two different data sets, one, the set of answers to questions, and two, their performance. What they are doing here, is they are feeding themselves with data, which is then processed into experience, and next time when a candidate utters similar answers to a candidate that did not perform well, the HR wouldn't hire them at all.
          </p>
          <p className="mt-4 text-lg text-left">
          Artificial intelligence is trying to push these abilities inside that of a machine. When we do so, this might allow machines to give valuable "predictions" using big data.
          </p>
          <p className="mt-4 text-lg text-left">
          Now, what is IoT? Well, IoT, which is expanded as internet of things, is basically a data adaptor that converts a physical scenario, such as the tap of a button, into an expressible event inside the cloud.
          </p>
          <p className="mt-4 text-lg text-left">
          Generally, when we talk about modern day technology, we cant seem to separate AI and IoT, and instead, we talk about the Interplay between AI & IoT. The IoT collects information and passes it on to the AI, which then takes a decision and the IoT expresses that information back, physically. For example, consider the case of looking for firearms. The IoT sensor that takes an X-ray of the luggage sends the X-Ray-ed image to the cloud, where the AI exists, and the AI validates the information. If there is a firearm, the AI reports back to the IoT, which then expresses the result: an alarm.
          </p>
          <p className="mt-4 text-lg text-left">
          I will now answer the hot question: why can't AI& IoT replace humans. You see, the difference between us humans and machines is that, our brain is boundless. Humans have no boundaries, our brains can stretch to extreme limits, unlike machines, which have a boundary.
          </p>
          <p className="mt-4 text-lg text-left">
          In every class of situations, there exists a layer of situations, which we call ”Noise”. These noisy situations are known as unexpected situations. When an AI encounters unexpected situations, its analytical results could create ruckus. How? To understand that, let's take the case of self-driving cars.
          </p>
          <p className="mt-4 text-lg text-left">
          Assume that a driver is going across a street, and he encounters a man in the middle of the road, laying down, injured. Obviously, that man will stop the car and go help that man.
          </p>
          <p className="mt-4 text-lg text-left">
          When it comes to self-driving cars, the IoT sensor of the self-driving car would send the information of something ahead in the road. The AI device might not have been trained to identify injured people that it would stop, and so instead, it considers the injured man as a speed breaker. The moment this decision is taken by the self-driving car, the car would go over the injured man. This is an example of why AI & IoT cannot replace humans.
          </p>
          <p className="mt-4 text-lg text-left" >
          Another famous example, is the worlds first ever robot-staffed hotel. The guests of this hotel had a nightmare of a stay, since the robots misinterpreted the snoring of a man as a call for room service and kept belling the guests all night.
          </p>
          <p className="mt-4 text-lg text-left">
          The real question now is, how in the world then, do AI & IoT benefit us? The true benefit arises only when these technologies are used only where they are supposed to be used. If you give a carpenter a driller who uses it as a hammer, he would return with holes in walls, and of course, several smashed fingers.
          </p>
          <p className="mt-4 text-lg text-left">
          This is where the human-machine pyramid comes in. The human-machine pyramid gives a clear distinction as to what the roles of a machine are, and what the roles of a human are. Here is the pyramid below. The blue sections are tasks that would be carried out by a human, and the green sections are those which should be carried out by machines.
          </p>
          <div className="flex justify-center my-6">
            <img src={sp3} alt="Core Process Design Example" className="w-full max-w-md" />
          </div>
            <p className="mt-4 text-lg text-left">
            Let us describe these six roles in detail:
            </p>
            <h5 className="text-orange-400 text-lg font-semibold mt-6 text-left">Wisdom</h5>
            <p className="mt-4 text-lg text-left">
            Wisdom is something that is purely attainable only by a human, and wisdom is about making wise decisions. This stands on top of the pyramid, since this is the exact reason why we humans are much more intelligent than robots
            </p>
            <h5 className="text-orange-400 text-lg font-semibold mt-6 text-left">Insight</h5>
            <p className="mt-4 text-lg text-left">
            Insights are something that relate to the analytical abilities, the conclusions we can draw from situations. This is also something that has to be majorly taken care of by a human
            </p>
            <h5 className="text-orange-400 text-lg font-semibold mt-6 text-left">Knowledge</h5>
            <p className="mt-4 text-lg text-left">
            This is the repository of inputs and outputs that the machine stores, which it will use to take a decision in future.
            </p>
            <h5 className="text-orange-400 text-lg font-semibold mt-6 text-left">Information</h5>
            <p className="mt-4 text-lg text-left">
            Information in this context is about converting the data that comes in different forms into something expressible.
            </p>
            <h5 className="text-orange-400 text-lg font-semibold mt-6 text-left">Data</h5>
            <p className="mt-4 text-lg text-left">
            Data is just the set of inputs and outputs of a given situation in an unorganized way.
            </p>
            <h5 className="text-orange-400 text-lg font-semibold mt-6 text-left">Noise</h5>
            <p className="mt-4 text-lg text-left">
            As described earlier, noise is an unexpected situation, which must be left for a human to handle.
            </p>
            <p className="mt-4 text-lg text-left">
            As you may notice, we have made a clear distinction between the roles of a machine and the roles of a human. The reason why data, information and knowledge is given to the machine, is because machines are much better than humans at processing data. They can organize disorganized information way better than humans, and can easily deal with non-noisy situations. When we make use of machines from this angle, experienced is escalated. But how can we make use of AI precisely? Well, we can let AI handle very basic scenarios and use it as an advisor and not an actuator to slightly complicated scenarios which would then be validated by a human.
            </p>
            <p className="mt-4 text-lg text-left">
            But how does all of this relate to supply chain? You see, AI & IoT primarily extend the original idea of IOIS, except that they provide better granularity. The usage of IoT in supply chain is primarily arched towards inventory management. IoT can help transfer data into a cloud which can then process and store data easily. We wouldn't need a supervisor that notes every single transaction, but instead, we would need a supervisor that "supervises" the information being processed. Using IoT, we can find the item that is the most moving, and when this information is fed into the cloud, the AI makes a recommendation to classify inventory stock differently. That recommendation is then validated by an actual human, and then implemented accordingly.
            </p>
            <p className="mt-4 text-lg text-left">
            AI also helps in the forecast of demand. The marketing team does an additional exercise of sending questionnaires related to the products of other related firms, the AI then takes the data set of responses and the actual output (the results) that happened, and tries to create a correlation between those data sets. Once we do that, we feed the AI with the responses of the current market survey, through which the AI makes a prediction of the amount of demand. How does it make this prediction? We use tools from mathematics such as simple regression, polynomial regression, sparse regression and so on
            </p>
            <h5 className="text-[21px] font-semibold text-gray-800 mt-6">Blockchain</h5>
            <p className="mt-4 text-lg text-left">
            Centralization is something that always co-exists, there is one guy that takes all the decisions. Blockchain aims to get rid of that central entity, the decisions are made by participating entities. The primary idea of a blockchain is to decentralize all centralized decisions which we, the public have no idea of. The blockchain idea was first implemented in currencies, the end product being bitcoin, which was published in
            </p>
            <p className="mt-4 text-lg text-left">
            2008 by Satoshi Nakomoto. The main idea of bitcoin was to make secure transactions, transactions that were immutable, and validated by a consensus.
            </p>
            <p className="mt-4 text-lg text-left">
            To express the concept of blockchain, we will align the main ideas of blockchain with bitcoin.
            </p>
            <p className="mt-4 text-lg text-left">
            Firstly, there are three aspects when it comes to decentralized electronic peer-to-peer cash systems:
            </p>
            
            <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Transaction Validation
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Immutability
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Security
            </li>
          </ul>
          <p className="mt-4 text-lg text-left">
          In addition to these, bitcoin provides us with an extra functionality which we call a smart contract, that would create a blueprint for the transaction to be executed. A smart contract plays an important role within blockchain. We shall understand how bitcoin attained these in detail.
            </p>
            <h5 className="text-orange-400 text-xl font-semibold mt-6 text-left">Immutability</h5>
          <p className="mt-4 text-lg text-left">
          Immutability is something that is necessary in our day to day life, we need to make sure that information is legit. If the set of transactions that have been committed are tamper proof, then the whole ledger is trustworthy and note that each and every node has the latest copy of the ledger.
            </p>
          <p className="mt-4 text-lg text-left">
          Satoshi presented a neat solution to execute immutability, that is, by introducing the notion of a block and the notion of a chain. A block is a combination of two objects, a header and a body. The body contains all the validated transactions under a time-limit, while the header contains metadata of the block, as in, it contains the hash value of itself, the hash value of the previous block, the time-stamp and the Merkle-root hash. Take everything granted for now, we will explain in detail how exactly they work, but just notice a property of the block: It contains the hash value of itself and the hash value of the previous block. How to find this hash value? That will be explained in the later sections, but as of now, consider hash value as an unique identification number. By containing the hash value of itself and the previous block, the two consecutive blocks get "chained". This means, all the transactions can be segregated into blocks with respect to time, and chained together. The entire ledger is distributed into blocks that are chained in a consecutive manner. The first block in this chain is known as the genesis block, which is a special block, since it has no previous block.
          </p>
          <p className="mt-4 text-lg text-left">
          How does introducing blocks and chains help us here? Well, if an evil node wants to change any valid transaction, he must first change the block that contains it, but changing the block causes dramatic change in the hash value, thus breaking the chain! And that is a notification to all the nodes in the network that there is some problem, and the change in transaction shall be rejected by all.
          </p>
          <h5 className="text-orange-400 text-xl font-semibold mt-6 text-left">Transaction Validation</h5>
          <p className="mt-4 text-lg text-left">
          Transaction validation is primarily about checking whether a transaction is a double spend or not. What is double spending? Double spending occurs when two amounts of the same value are transacted, but only one amount is deducted. This problem can be solved by introducing the notion of a timestamp server. If the latest digital signature and the timestamp (of when the transaction occurred) are the same for two coins, the miner shall reject the transaction. While if one miner accepts one transaction and another accepts the other, then by the longest chain algorithm, only one of those two blocks are going to be valid, thus rejecting the double-spend.
          </p>
          <p className="mt-4 text-lg text-left">
          Since blockchain is decentralized, there needs to be some form of democracy in this transaction validation, how does that happen? This is exactly where the concept of consensus comes into picture.
          </p>
          <p className="mt-4 text-lg text-left">
          There are two types of consensus, qualitative consensus and quantitative consensus.
          </p>
          <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Quantitative Consensus - Number of people deciding upon a single transaction's validity.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Qualitative Consensus - Systems deciding one person who decides a number of transaction's validity.
            </li>
          </ul>
          <p className="mt-4 text-lg text-left">
          Qualitative consensus is better than quantitative consensus in many ways. One reason is scalability, but the major reason is, evil nodes can create thousands of alts, and the evil side will win the consensus, so quantitative is completely eradicated.
          </p>
          <p className="mt-4 text-lg text-left">
          How does the qualitative consensus work? All the nodes in the network will be given a certain task, and the winner of the task gets to validate the transactions. What exactly is this task? Here is where the hash value of a block comes in. The task, that will be given to all the nodes is a computationally difficult problem, which is known as proof of work. The problem is to find a hash value less than or equal to the target hash. This can be done by taking the previous completed hash and adding a nonce to it and re-hashing the result. A nonce is an integer that is used only once. The difficulty here is to find the nonce value that gives us a valid hash that is at most a target hash. All the nodes work on finding the nonce value, and whomsoever finds the proper nonce value wins. What if two people found the nonce value in the same time? In that case, both of them get to validate the block, and there are two "brothers" in the chain.
          </p>
          <p className="mt-4 text-lg text-left">
          This causes serious problems. To solve this, we adopt the ”longest chain” algorithm. What this does is, it takes the longest chain as the current state of the ledger, because nodes can choose to work on either one of the blocks, and the chain that's the shortest among both brothers would be simply broken.
          </p>
          <p className="mt-4 text-lg text-left">
          How does all this guarantee that the ledger is valid? That's simply because, the plausibility of assuming that the winner of the proof of work is honest is equal to the plausibility of assuming that the individual who has a computer with maximal computing power is honest. And that's pretty true, because authorized entities only own quantum computers. The longest chain algorithm also shows that the longest chain between brothers is more valid, why else will honest nodes invest their time onto it?
          </p>
          <p className="mt-4 text-lg text-left">
          Even though what we said above seems intuitively good enough, to convert it into code, it requires a lot more details. So, let us understand how hash functions work.
          </p>
          <p className="mt-4 text-lg text-left">
          A hash function is a 1-way trapdoor function, which means, it's easy to go from the input to the output, but very difficult the other way around. Another important property of the hash function is that, any minor change in the input causes extreme changes in the output, in which sense, there is no pattern in the hash inputs and outputs. Another interesting fact of the hash functions is that, their output string length is precisely 256 bits, no matter how small or large the input is.
          </p>
          <p className="mt-4 text-lg text-left">
          A question that arises is, since the length of the string is fixed, there are only finitely many possibilities, precisely 2256, so what if, between some two inputs, a collision happens? That is,
          </p>
          <p className="mt-4 text-lg text-center">
          H(X) = H(Y ),X ≠ Y</p>
          <p className="mt-4 text-lg text-left">
          The best possible thing we can do, is to reduce the collisions. A hash function is more collision resistant when the algorithm behind it is very good. The hash function that is used in blockchain is called SHA256, that is, Secure Hashing Algorithm 256, and has been designed through the Merkle-Damgard construction. Let us understand this a little bit:
          </p>
          <p className="mt-4 text-lg text-left">
          We begin by padding bits to a multiple of 256, which means, if the string length is a, then we pad -a (mod 256) more bits to the original string, and the additional b bits that we're concatenating, the first bit is 1 and all the others are zeroes. Assume that the resulting string has string length 256n, where n is a positive integer.
          </p>
          <div className="flex justify-center my-6">
            <img src={sp4} alt="Core Process Design Example" className="w-full max-w-3xl" />
          </div>
          <p className="mt-4 text-lg text-left">
          Divide the bits into n chunks, each containing 256 bits. Initialize a value, IV, which is 512 bit and choose a compressor function f, such that when two inputs are entered, and one of them is 256 bit, the output is 256 bits too. This can be done through logical, bitwise left and right operators. Apply f on IV and the first chunk, and you get a result. Apply f again on that result and the second chunk to get another result. Apply f yet again, on the final result and the third chunk and keep iterating this process until you reach the final chunk. Apply f on the final chunk and the result you got after doing this process n - 1 times to get the hash output FI. The figure above illustrates what we are saying.
          </p>
          <p className="mt-4 text-lg text-left">
          Now, the question is, what is the basis of validation? We told that it's respect to time, but how exactly? First of all, the process of finding a valid hash for the block is known as mining, and the set of people who work on mining are known as miners. On average, a block is mined in 10 minutes, and within those 10 minutes, the transactions that have been committed would be validated, and the valid transactions
          </p>
          <p className="mt-4 text-lg text-left">
          Would be filled in the body of the block. The next 10 minutes would receive more transactions, those would be validated too and put in the block, and so on. An approximate of 2016 transactions are made within these ten minutes.
          </p>
          <h5 className="text-orange-400 text-xl font-semibold mt-6 text-left">Security</h5>
          <p className="mt-4 text-lg text-left">
          Transactions between two parties must be uninterrupted, which means no third party can interfere. To ensure security between two parties, cryptographic algorithms, such as Diffie-Hellman, RSA and ECC are imparted.
          </p>
          <p className="mt-4 text-lg text-left">
          The most common theme of all cryptography algorithms is the Public key, Private key algorithm. It's more of a ”lock and key” method, but let's follow standards for brevity.
          </p>
          <p className="mt-4 text-lg text-left">
          The public key, private key algorithm works as follows:
          </p>
          <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Let A,B be the communicating parties and E be the eavesdropper.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              A sends a lock to B, a copy of which is gone to E, since he's eavesdropping.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              B uses the lock A sent and encrypts the message he wants to send, and sends it publicly.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              A receives the locked message, uses his key and opens it, while E is busy trying to find out how he's going to unlock the locked message only using the lock.
            </li>
          </ul>
          <p className="mt-4 text-lg text-left">
          The strength of the entire algorithm lies on how hard it is to find the key from the lock, and the crux of the algorithm is to be able to find the lock and the key.
          </p>
          <p className="mt-4 text-lg text-left">
          Converting into mathematical terms, let's learn the RSA algorithm. As of now, we shall be talking in numbers, and not in words.
          </p>
          <p className="mt-4 text-lg text-left">
          The RSA algorithm makes use of a very unique fact. That is, when p and q are sufficiently large primes, multiplying them maybe easy, but knowing that pq is the product of p and q is very difficult. Now, choose e such that gcd(e, φ(pq)) = 1 and find the multiplicative inverse d &lt; ϕ(pq) of e modulo φ(pq). Here are the following steps for RSA:
          </p>

          <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              A sends B the public key (e, pq).
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              B encrypts the message m as me (mod pq), the resulting answer that he gets is sent to A.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              A encrypts the message by doing (me)d ≡ m (mod pq), and thus the communication is successful.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Now, E has (e, pq) and me (mod pq). He won't be able to do anything with this, because to find m, he needs φ(pq), which cannot be found through pq, and thus the transaction is secure.
            </li>
          </ul>
          <p className="mt-4 text-lg text-left">
          Although the RSA algorithm seems good, it takes a lot of CPU time. There's another algorithm known as ECC, which stands for elliptic curve cryptography.
          </p>
          <p className="mt-4 text-lg text-left">
          Upcoming texts are going to involve pure mathematics, we begin with the notion of a field. A field is any set (possibly infinite) which is algebraically closed. The set of reals, rationals, complexes are a field, while the integers are not, because division is not closed. The field which we will be emphasizing more on is Fp, which is the set of integers modulo p, and remember, this is indeed a field.
          </p>
          <p className="mt-4 text-lg text-left">
          We define elliptic curves over Fp as
            </p>
            <p className="mt-4 text-lg text-center">
            y2 = x3 + ax + b
            </p>
            <p className="mt-4 text-lg text-left">
            where 0 ≤ x, y ≤ p and 4a3 + 27b2 ≠ 0. This expression is the discriminant of the curve equation above, and we don't want it to be 0, because we don't want double roots in our cubic.
            </p>
            <p className="mt-4 text-lg text-left">
            Now to actually consider elliptic curves with the specified conditions, a field, it must be algebraically closed. So, we need addition, multiplication and inverses to be defined, and moreover the algebraic properties such as associativity must hold. Remember, in all the mathematical expressions, we take modulo p to make sure that we are talking in Fp.
            </p>

            <p className="mt-4 text-lg text-left">
            We define point addition of two points A and B, as the reflection of the point C over the x-axis, which is the intersection of the elliptic curve and the line AB. How do we know if such a point exists? Well that's the property of the elliptic curve we chose! For any two points on the curve, there exists a third point on the curve such that those three points are collinear! Note that A + B = B + A here, because the line will anyway hit C. Proving associativity is a good exercise, as well as highly computational, hence we shall omit it in this text. For the reader's information, we have:
            </p>
            <div className="flex justify-center my-6">
              <img src={sp6} alt="Core Process Design Example" className="w-full max-w-2xl" />
            </div>
            <p className="mt-4 text-lg text-left">
            where all indices are taken modulo p.
            </p>
            <p className="mt-4 text-lg text-left">
            Before we define point multiplication, let me define point doubling. Point doubling is when you add a point P to itself, which means, the line that we're considering is the tangent to P at the curve, and that intersects the curve at Q. Then the reflection of Q over the x-axis is the point that is doubled.
            </p>
          
            <div className="flex justify-center my-6">
              <img src={sp7} alt="Core Process Design Example" className="w-full max-w-2xl" />
            </div>
            <p className="mt-4 text-lg text-left">
            where a is the unique positive integer such that 2<sup>a</sup> &lt; k ≤ 2a+1 and ϵi are all 0,1 integers in  for all 0 ≤ i ≤ a. So, we have
            </p>
            <div className="flex justify-center my-6">
              <img src={sp9} alt="Core Process Design Example" className="w-20 h-15" />
          </div>
            <p className="mt-4 text-lg text-left">
            We now calculate
            </p>
            <div className="flex justify-center my-6">
            <img src={sp8} alt="Core Process Design Example" className="w-full max-w-3xl" />
          </div>
            <p className="mt-4 text-lg text-left">
            where 2iP is defined to be P being point-doubled i times. Then we use the associativity property of point addition to add the entire sum one by one and finally we reach our point Q. Again, indices are taken modulo p. Now why did we go for the binary notation? That's because multiplying a point by 2 is well defined, and associativity of point addition exists too, so by using binary notation we can successfully and uniquely calculate any scalar multiple of P.
            </p>
            <p className="mt-4 text-lg text-left">
            All the heavy math is done, but how are we going to use all this into the public key private key algorithm? The experienced reader would have noticed that, if Q = k · P, and we know (P,Q), we won't be able to find k, which means going from (P, k) to Q is easy, but going from (P,Q) to k is very difficult. Although shor's algorithm in quantum computing has cracked this, not all hackers have quantum computers, so we're relatively safe. Whether this is super strong or not, it's surely a lot more secure and less costlier than RSA algorithm.
            </p>
            <p className="mt-4 text-lg text-left">
            Let's now go to the elliptic curve cryptography algorithm:
            </p>
            <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              A sends B the public key P = nG, where n is the private key and G is the base point on the curve.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              B sends A the ciphertext, which is (kG,M + kP), where k is a private key known only by B.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              B sends A the ciphertext, which is (kG,M + kP), where k is a private key known only by B.l.
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              On the other hand, E has P and (kG,M + kP) and can't do anything with it, because to decipher this, he needs to know n.
            </li>
          </ul>
          <p className="mt-4 text-lg text-left">
          This algorithm is a slight modification of the public key private key algorithm, since we have two private keys here.
          </p>
          <p className="mt-4 text-lg text-left">
          We now have a concrete understanding towards encrypting/decrypting protocols. But cryptography in blockchain does not end there! Assume that A makes a transaction with B. To make sure that the transaction has not been interrupted, blockchain uses the digital signature algorithm, which is DSA. What this algorithm does is, using a public key which has been sent by the sender A, it will verify if the digital sigature in the transaction matches with the output of the algorithm. And the public key has been designed in such a way that when the transaction is interrupted, then the digital signature would have changed. And this implies that the public key has something to do with hash functions.
          </p>
          <p className="mt-4 text-lg text-left">
          The most common digital signature algorithm, is the Elliptic Curve Digital Signature Algorithm, or in short, ECDSA.
          </p>
          <p className="mt-4 text-lg text-left">
          The algorithm has three steps, generating the public key, creating the signature and finally verifying the signature. Let us understand them one by one:
          </p>
          <ul class="list-none mt-4 ml-5 max-w-32xl">
          <li class="mb-2.5 flex items-start">
            <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
            <p>Generating Keys. We set the elliptic curve for this algorithm to be a multiple of a sufficiently large prime p and let P = (x, y) be a point in the curve E. Generate a private key d ∈ [0, p - 1]. Compute Q = dP and let the public key be (E, P, p, Q).</p>
          </li>
          
          <li class="mb-2.5 flex items-start mt-4">
            <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
            <div>
              <p>Creating Signature. To sign a message t, we have the steps:</p>
              <ul class="list-none mt-4 ml-4">
                <li class="mb-2.5 flex items-start">
                  <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
                  <p>Choose k ∈ [0, p - 1] and compute (x1, y1) = kP, and set r ≡ x1 (mod p). If r = 0, restart the whole process.</p>
                </li>
                <li class="mb-2.5 flex items-start mt-2">
                  <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
                  <div>
                    <p>Compute</p>
                    <p class="text-center text-lg mt-1">s = k<sup>-1</sup>(H(t) + dr) (mod p)</p>
                    <p>If s = 0, restart the whole process.</p>
                  </div>
                </li>
                <li class="mb-2.5 flex items-start mt-2">
                  <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
                  <p>We now have our signature (r, s).</p>
                </li>
              </ul>
            </div>
          </li>
          <li class="mb-2.5 flex items-start mt-4">
            <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
            <div>
              <p>Verifying Signature. To verify the signature (r, s), we have the steps:</p>
              <ul class="list-none mt-4 ml-4">
                <li class="mb-2.5 flex items-start">
                  <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
                  <p>Verify that r, s ∈ [0, p - 1].</p>
                </li>
                <li class="mb-2.5 flex items-start mt-2">
                  <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
                  <div>
                    <p>Compute H(t'), where t' is the received message.</p>
                  </div>
                </li>
                <li class="mb-2.5 flex items-start mt-2">
                  <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
                  <p>Compute u = H(t')s-1 (mod p) and v = rs-1 (mod p).</p>
                </li>

              </ul>
            </div>
          </li>
        </ul>
        <p className="mt-4 text-lg text-left">
        Very well, how exactly do we implement this into blockchain? Well, the definition of an electronic coin is a set of chronological digital signatures. If an interferer tries to change the signature, then the algorithm will detect the change and thus reject the transaction.
        </p>
        <h5 className="text-orange-400 text-xl font-semibold mt-6 text-left">The Merkle Root Hash</h5>
        <p className="mt-4 text-lg text-left">
        Computer science algorithms and graph databases play a prominent role in blockchain. When a node wants to validate any previous transaction in the ledger, it would be way easier to search the transaction, than continuously downloading latest copies of it, which is huge in size. Here is where Merkle root hash comes into picture. This is a graph database algorithm which allows us to efficiently sort transactions. Merkle root hash and B+ tree have a lot of similarities, the major similarity being the sorting principle. We would actually like to say that merkle root hash is the general hashed version of B+ tree, but we won't be discussing too much about the B+ tree, so let's dive into the algorithm right away.
        </p>
        <p className="mt-4 text-lg text-left">
        For brevity purposes, assume that there are only eight transactions in a block, A,B,C,D,E, F, G,H. We have their hashes H(A),H(B),H(C),H(D). Then define
        </p>
        <p className="mt-4 text-lg text-center">
        H(XY ) = H(H(X) + H(Y ))
        </p>
        <p className="mt-4 text-lg text-left">
        and also H(ABCD) = H(H(AB) + H(CD)) and finally H(ABCDEFGH) = H(H(ABCD) + H(EFGH)). So the tree goes like this:
        </p>
        <div className="flex justify-center my-6">
            <img src={sp5} alt="Core Process Design Example" className="w-full max-w-xl" />
          </div>
        <p className="mt-4 text-lg text-left">
        To reach to the destination of the transaction, we impart a similar idea as used in B+ tree, which is indexing. Here, the indexing is the concatenated transactions, so we can surf through indexes and easily land onto our desired transaction.
        </p>
        <p className="mt-4 text-lg text-left">
        A question is, why do we need to keep all these complicated hashes? Merkle root hash has another job too, and it falls in the immutability category. When we said that if a transaction is interfered, the entire block is interfered, that is because when you change even one transaction, the merkle root of the block, which is the topmost vertex in the graph, i.e. the vertex from which the tree begun, changes. We can also figure out which transaction is invalid by checking the previous state of the block, comparing the hash values in the tree. One by one we descend down the tree by traversing through vertices whose hash values don't match and we find the transaction that has been changed.
        </p>
        <h5 className="text-orange-400 text-xl font-semibold mt-6 text-left">Smart Contracts</h5>
        <p className="mt-4 text-lg text-left">
        Smart contracts are nothing but a piece of code which execute a particular task, provided pre-determined conditions are satisfied. In other words, they are contracts, but automated. Let's consider this example:
        </p>
        <p className="mt-4 text-lg text-left">
        Alice and bob sign a smart contract that if bitcoin's value is more than ethereum's value in the next week, Alice shall pay 10 bitcoins, and Bob shall do the same otherwise.
        </p>
        <p className="mt-4 text-lg text-left">
        Now, if the condition above is true, 10 bitcoins shall be automatically deducted from Alice's account. If it's false, the same shall happen with Bob.
        </p>
        <p className="mt-4 text-lg text-left">
        This is just a vague example that we have taken, but you may wonder, what is the application of smart contracts in blockchain? What is the power of smart contracts? We would say that the power of smart contracts is huge, but for now let's understand how bitcoin smart contracts work
        </p>
        <p className="mt-4 text-lg text-left">
        When we, earlier told that an electronic coin is a chain of digital signatures, the signatures are signed on a smart contract which then deduct the amount from the payer's account. Which means, if A wants to send B 100 bitcoins, A signs a smart contract which then deducts 100 bitcoins from A and transfers it to B. Now to actually verify that the signature in the smart contract is the signature on the bitcoin, a miner uses the digital signature algorithm and validates the payment.</p>
        <p className="mt-4 text-lg text-left">
        The applications of smart contract in bitcoin is not that vast, but it surely is when we change the point of focus to ethereum. Ethereum has a lot more features apart from those of bitcoin, some with more granularity, and some are completely new.
        </p>
        <p className="mt-4 text-lg text-left">
        Some basic examples are running funds. So, five people have a common ethereum account and they have boundaries as to how much ether they can withdraw every day. Someone has one hundred percent rights, someone has five percent rights and etc.
        </p>
        <p className="mt-4 text-lg text-left">
        A very good example is the internal consensus. What happens here is, there are a set of people (not everyone) in a common ethereum account and an internal consensus is held to take a decision, whether to keep a particular node in their private network or not. If majority says yes, then he is in, else he is out. Ethereum has also enabled liquid democracy delegation.
        </p>
        <p className="mt-4 text-lg text-left">
        Apart from all this, we at gboxz family believe that smart contracts can be used to change the way this world works. Making violation of financial agreements practically impossible, and the concept of a smart contract can be given another dimension of extension, taking it from finance to other aspects of the world. But in this paper we will be talking only about the financial aspects.
        </p>
        <p className="mt-4 text-lg text-left">
        Talking about finance, ethereum has incorporated financial derivatives through smart contracts.
        </p>
        <p className="mt-4 text-lg text-left">
        What happens here is, when A has purchased the right, but not the obligation to buy some shares of an ethereum account (fund). Now, if A does not want to buy the shares, the smart contract stays silent, while if A does want to buy the shares, the amount needed to buy the shares is automatically deducted from A and transferred to B and A gets the shares of the company.
        </p>
        <h5 className="text-orange-400 text-xl font-semibold mt-6 text-left">PBFT - A misconception</h5>
        <p className="mt-4 text-lg text-left">
        In many articles and websites across the internet, there are claims that show that PBFT is used for deciding a state of the ledger, but there is no notion of game theory in the bitcoin whitepaper. In the ethereum whitepaper, it is clearly written that "The main roadblock that all pre-Bitcoin currency protocols faced is the fact that, while there had been plenty of research on creating secure Byzantine-fault-tolerant multiparty consensus systems for many years, all of the protocols described were solving only half of the problem."
        </p>
        <p className="mt-4 text-lg text-left">
        And it's very true, because PBFT assumes the fact that at least 75% of the nodes are honest, but this can easily be countered when all evil nodes create thousands of alts.
        </p>
        <p className="mt-4 text-lg text-left">
        When the Byzantine generals problem was published, we were talking about individual people. One person cannot have two different faces in real life, so assumptions like above are plausible. But in the internet era, one person can have not two, but thousands of faces, making it practically impossible to satisfy the hypothesis.
        </p>

        <h5 className="text-orange-400 text-xl font-semibold mt-6 text-left">Types of Blockchains</h5>
        <p className="mt-4 text-lg text-left">
        There are four kinds of blockchains:
        </p>
        <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Private Blockchains
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Public Blockchains
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Permission-ed Blockchains
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Consortium Blockchains
            </li>
          </ul>
        <p className="mt-4 text-lg text-left">
        Private blockchains are those blockchains that work within an institution. Public blockchains are blockchains where anyone can participate. Permission-ed blockchains are those blockchains where people that pass through certain regulators can participate, and finally, consortium blockchains are a collaboration of private blockchains, where the nodes that participate in the consensus are pre-defined
        </p>
        <h5 className="text-orange-400 text-[21px] font-semibold mt-6 text-left">Blockchain for supply chain</h5>

        <p className="mt-4 text-lg text-left">
        Now we come to the real question: how can we use blockchain for supply chain? Blockchain can be used in supply chain in a multitude of ways:
        </p>
        <ul className="list-none mt-4 ml-5 max-w-32xl">
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Getting rid of counterfeit markets
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Imparting contracting between nodes in the supply chain network
            </li>
            <li className="mb-2.5 flex items-center">
              <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
              Allows user to track their product
            </li>
          </ul>
        <p className="mt-4 text-lg text-left">
        The first aspect is a very very sensitive one. As you can notice, many eatables and drugs are sold at a much higher price than the original one. So, when a counterfeit institution makes a transaction from a legit institution, the transaction is recorded, and therefore if the counterfeit institution increases the prices, by querying his transaction, we can figure out that the institution is counterfeit.
        </p>
        <p className="mt-4 text-lg text-left">
        Contracts between nodes in the supply chain can be automated through smart contracts, as mentioned earlier.
        </p>
        <p className="mt-4 text-lg text-left">
        Users can track their product from the manufacturer all the way to the post office, since every successful delivery is a transaction, and that allows users to feel more secure to transact with an organization.
        </p>
        <h5 className="text-orange-400 text-[25px] uppercase font-semibold mt-6 text-left">Conclusion</h5>
        <p className="mt-4 text-lg text-left">
        supply chain management has been evolving ever since the second world war, and we got to see multiple drastic changes within the concept. The ways in which people looked at supply chain management, from an absolutely disparate fragmented functional silo, to a completely integrated robust system within all organizational activities such as marketing and finance. In the end, as all practices surrender to modern-day tech, the dominance of AI, IoT and Blockchain is apparent.
        </p>
        <p className="mt-4 text-lg text-left">
        Technology for supply chain management is a holistic concept, AI& IoT help enhance precision in the day to day supply chain management decisions, while Blockchain enhances trust within an organization through immutability. Overall, supply chain management is an evolving concept, which shall continue to evolve, for time now, and for generations to come.
        </p>
      </section>
    </div>
  );
};

export default SupplyChain;
