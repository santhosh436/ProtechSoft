import React from 'react'
import listImage from './KnowledgeZoneImages/listdesign.webp'
import om1 from './KnowledgeZoneImages/om1.webp'
import om2 from './KnowledgeZoneImages/om2.webp'
import om3 from './KnowledgeZoneImages/om3.webp'
import om4 from './KnowledgeZoneImages/om4.webp'
import om5 from './KnowledgeZoneImages/om5.webp'
import om6 from './KnowledgeZoneImages/om6.webp'
import om7 from './KnowledgeZoneImages/om7.webp'
const Operations = () => {
  return (
    <div  className='max-w-[1350px] mx-auto px-4 py-8 mt-20'>
        <section className="mb-8">
            <h2 className="text-orange-500 text-4xl font-bold mb-4">Operations</h2>
            <h3 className="text-orange-500 text-[25px] uppercase font-semibold mt-4">What is Operations Management?</h3>
            <p className="mt-4 text-md sm:text-lg">
                Operations are the heart of a firm. Operations refer to the mandatory tasks that a firm must commit to in order to provide salaries, satisfy shareholders, and pay off debt. For example, operations in a manufacturing firm would be production. Knowing operations, we are now ready to formally define operations management.
            </p>
            
            <h3 className="text-orange-500 text-xl font-semibold mt-4">Definition of Operations Management</h3>
            <p className="mt-4 text-md sm:text-lg">
                Operations management is the art of managing operations through transformation processes in ways that keep the firm stable.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            I would like to clarify two points here, firstly, stability of a firm stands for the ability of a firm to reach its business goals. Secondly, transformation processes are process that convert an input to a valuable output. The term valuable here is very important, because converting inputs into garbage is not at all useful for the firm.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                In order for the firm to measure, and thus improve the operations, there should be control over the quality of inputs, transformation processes, and outputs. The vague solution goes by introducing feedback controllers at every step, so the operations flowchart goes like this:
            </p>
            <img src={om1} alt="Operations Flowchart" className="mt-4 mx-auto" />
            
            <p className="mt-4 text-md sm:text-lg">
                Operations management basically manages this flowchart. We can split operations management into two different sectors:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Manufacturing
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Service
                </li>
            </ul>
            
            <p className="mt-4 text-md sm:text-lg">
                The operations in manufacturing can be broken into <span className='font-semibold'>product design</span> and <span className='font-semibold'>inventory management</span>, while the operations in service can be broken into <span className='font-semibold'>operations control</span> and <span className='font-semibold'>scheduling</span>.
            </p>
            
            <p className="mt-4 text-md sm:text-lg">
                Overall, both industries contain <span className='font-semibold'>process management, supply chain management, resource planning</span>, and <span className='font-semibold'>demand forecasting</span> in their operations management exercise. This is visually drawn in a flow chart below:
            </p>
            <p className="mt-4 text-md sm:text-lg">
            This is visually drawn in a flow chart below
            </p>
            <img src={om2} alt="Operations Management Flowchart" className="mt-4 w-[600px] mx-auto" />
            
            <h3 className=" text-lg">Let us understand each of these points:</h3>
            
           <div className='ml-12'>
            <h4 className="text-orange-500 text-lg font-semibold mt-4">Manufacturing</h4>
                <ul className="list-disc list-inside w-full mt-4 ml-5">
                    <li className="my-2 flex items-left w-full">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Product Design - converting the requirements, needs, and specifications into a manual for laborers.
                    </li>
                    <li className="my-2 flex items-left w-full">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Inventory Management - keeping the inventory levels as low as possible, which minimizes blockages in the supply chain.
                    </li>
                </ul>
                
                <h4 className="text-orange-500 text-lg font-semibold mt-4">Service</h4>
                <ul className="list-disc list-inside mt-4  ml-5">
                    <li className="my-2 flex items-left">
                        <img src ={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Service Design - converting the requirements, needs, and specifications into a manual for customer-service representatives to follow.
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Waiting Management - managing the customer service allocation for all customers, which means reducing wait time.
                    </li>
                </ul>
                
                <h4 className="text-orange-500 text-lg font-semibold mt-4">Common</h4>
                <ul className="list-disc list-inside mt-4  ml-5">
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Process Management - syncing business goals and processes in ways that keep the customers satisfied.
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Resource Planning - minimizing usage of resources and allocating them in the most beneficial manner.
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Supply Chain Management - managing the flow of goods or services from the origin to the customer. Flows in services may include contracts and sub-contracts.
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Forecasting - the ability to visualize business figures in the future. Variations may occur, and resisting those variations comes under process management.
                    </li>
                </ul>
            
           </div>
            <p className="mt-4 text-md sm:text-lg">
                Between any two processes or steps in a process, there are feedback controllers such as quality controls that keep the variations between the business goals and the actual results in this entire flowchart to a minimum. In order for the controls to be executed perfectly, continuous analysis must take place. To learn more about feedback controls, refer to MBO in Product Quality.
            </p>
        </section>
        <section className="mb-8">
            <h2 className="text-orange-500 text-[25px] font-bold my-3 uppercase">Detailed Action Plan</h2>
            <h3 className="text-gray-800 text-[21px] font-semibold mt-4">Product & Service Design</h3>
            <p className="mt-4 text-md sm:text-lg">
                In order to come up with a design that satisfies maximal customers, the firm must first understand the needs of the customers. For that purpose, we have various methods of collecting data:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Observational Research
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Ethnographic Research
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Questionnaires
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Qualitative Research
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                More details about these methods are discussed in MBO in Marketing. Back to the point, using such methods of analysis, the firm can extract the customer's needs, which also involves converting responses and results derived from the analysis into product jargon and then using modeling concepts such as linear programming that satisfies maximal customers. This concept is very well known as creating value in marketing management.
            </p>
            
            <p className="mt-4 text-md sm:text-lg">
                While working on the product design, the firm must take some aspects into consideration:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Reliability
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Robustness
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Degree of Originality
                </li>
            </ul>
            
            <h4 className="text-lg mt-6 mb-3">Let us understand each of these points:</h4>

            <h5 className="text-orange-500 text-xl font-semibold mt-4">Reliability</h5>
            <p className="mt-4 text-md sm:text-lg">
                Reliability is the measure of how well the product or service fits for the prescribed purpose. This is basically a part of product quality, and reliability can be improved by:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Testing
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    User education
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Multiple design reviews
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                The reliability of the entire product is a function of the reliability of each functionality or component in the product and the degree of user education, so in mathematical terms:
            </p>
            <p className="mt-4 text-md sm:text-lg text-center font-mono">
                R(Product) = f(R(f1), . . . , R(fk), Degree of User-Education)
            </p>
            <p className="mt-4 text-md sm:text-lg">
                where R(t) denotes the reliability of component/functionality/product/service t.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                In order to improve the reliability of each functionality, the firm must conduct in-depth analysis and measure the degree of excellence in every aspect of the product while designing the product and the execution process. To learn more about this, visit <span className='font-semibold'>MBO in Product Quality.</span>
            </p>
            
            <h5 className="text-orange-500 text-lg font-semibold mt-4">Robustness</h5>
            <p className="mt-4 text-md sm:text-lg">
                Robustness need not necessarily mean the strength of a physical item. The robustness of a product is the ability of the product to function in multiple states or conditions. For example, consider two balms: one that only works for cough and cold, and the other that works for severe headaches, sprains, twists, fever, etc. The second balm is definitely more robust than the first one, since it can be used in multiple states or conditions.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                In the name of robustness, if the needs of customers are sacrificed, then there is no point in keeping the product robust. Robustness must act like an extra layer of customer satisfaction; for example, customers would prefer a fragile phone with high features than a non-fragile phone with lesser features.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                A good example of products that continue keeping customers satisfied while being robust is Tesla's truck. The windows are so strong that it would require three hammer hits to successfully break them, but the aesthetics and features of the truck are well maintained.
            </p>
            
            <h5 className="text-orange-500 text-lg font-semibold mt-4">Originality</h5>
            <p className="mt-4 text-md sm:text-lg">
                If the firm is looking to improve an already existing product, for example, Samsung after the iPhone, then the firm must conduct a multiple alternative analysis to the pre-existing product to find the extra features that can be added which shall cause diversion in customers. Pricing plays a very big role too; for example, if Samsung priced its phones high, it wouldn't have gained the market share it has today.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                The originality of the design can be tested by the percentage of functionalities that are not existing in the market up to date. Again, completely original products with low quality don't gain any market share; instead, someone else copies the ideas, increases quality, and wins the market.
            </p>
        </section>
        <section className="mb-8">
            <h2 className="text-gray-800 text-[21px]  font-bold mb-4">Inventory Management</h2>
            <p className="mt-4 text-md sm:text-lg">
                To begin with, inventory is a place where manufactured goods ready to be sold are stored. Note that there is a huge difference between inventories from the trade sector and the inventories from the manufacturing sector. Inventory in the manufacturing sector can alternatively be defined as the conjoining element between a sequence of processes that is broken into two disjoint processes. So, when there is a gap between a sequence of processes, that is, the sequence is broken into two disjoint chains, the element that fills the gap is an inventory. While the inventory in the trade sector is a warehouse where the products from the distributor are stocked.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Inventory, in general, is not a dump where products are stored. Inventory is a systematic arrangement of goods that help the firm in:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Locating goods
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Minimizing physical risk and motion waste
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Coupling disjoint processes
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Controlling inflow and outflow of goods
                </li>
            </ul>
            
            <h3 className="text-orange-500 text-xl font-semibold mt-4">Definition of Inventory Management</h3>
            <p className="mt-4 text-md sm:text-lg">
                Inventory management is the art of optimizing inventory costs, minimizing transportation costs, and classifying inventory stock.
            </p>
            
            <h4 className=" text-lg mt-4">Let us understand each of the three points in the definition above in detail:</h4>
            
            <h5 className="text-orange-500 text-lg font-semibold mt-4">Optimizing Inventory Costs</h5>
            <p className="mt-4 text-md sm:text-lg">
                Inventory cost consists of three different costs:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Ordering cost - cost that is paid for ordering goods.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Holding cost - cost that is paid for storing the goods, such as depreciation, deflation, taxes, spoilage, etc.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Shortage cost - cost that is paid when an order is placed by the customer but there is no stock in inventory.
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                The firm's key goal must be to minimize these costs. The first and foremost cost that must be minimized is shortage costs. The other two costs don't make a direct impact on the firm in the market, while shortage costs may deduce customer retention rates. The second most important cost is the holding cost. Storing too much inventory is a phase of waste, especially for perishable products, since they have a deadline of usage. Most importantly, overloading inventory causes blockages in the supply chain, which is dangerous for the firm. The final and the least important cost is the ordering cost.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Firstly, shortage cost should not exceed a penny. Secondly, holding cost must be minimized. That means we can minimize both the shortage cost and holding cost by purchasing goods that are equal to customer demands. This way, maximal goods shall take part in the supply chain, thus minimizing blockages. As the professor showed us in the simulation exercise, minimal inventory is better than inventory overload. We can thus mathematically conclude that the reordering point would be when:
            </p>
            <p className="mt-4 text-md sm:text-lg text-center font-mono">
                Stock at point = Forecasted demand × Receiving time
            </p>
            <p className="mt-4 text-md sm:text-lg">
                and the reordering quantity would be:
            </p>
            <p className="mt-4 text-md sm:text-lg text-center font-mono">
                Reordering quantity = (Receiving time + gap) × Forecasted Demand + U
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Here, receiving time is the time taken for the goods to enter the inventory. U here is the extra goods required in case there are any variations in the forecasting (buffer stock), and we are doing this because shortage cost must equal zero. Finally, the gap is the number of days in which the reordering point appears. It is best that the gap is minimized, because variations in demand shall cause blockages which can be painful.
            </p>
            
            <h5 className="text-orange-500 text-xl font-semibold mt-4">Minimizing Transportation Cost</h5>
            <p className="mt-4 text-md sm:text-lg">
                Cost here includes both money and lead time. Lead time is the time taken for goods to travel between two consecutive elements in the supply chain. What we are trying to do here is to reduce transportation waste. To do so, we have a mathematical model, which is known as the transportation model. Let us convert the general transportation problem for monetary cost into mathematical terms:
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Assume that there are m different ways of transport, t1, . . . , tm, n different destinations d1, . . . , dn and distance D1, . . . , Dn and a total of T1, . . . , Tn goods to be transported to the n destinations. Using transport ti has cost ci per mile and gi number of goods need to be transported to destination di, while the total capacity that ti can hold is Ci. The expressions that we want to minimize are:
            </p>
            <p className="mt-4 text-md sm:text-lg italic text-center">
            <p className="mr-1 text-md6sm:">m</p>
                ∑ o<sub>ij</sub> C<sub>j</sub> D<sub>i</sub>
                <p className="mr-1 text-md6sm:">j=1</p>
            </p>
            <p className="mt-4 text-md sm:text-lg">
            where oij is the number of times transport means tj has been used to reach destination di for all i. Another constraint we have for the above expression is that:
            </p>
            <p className="mt-4 text-md sm:text-lg italic text-center">
            <p className="mr-1 text-md6sm:">m</p>
                ∑ o<sub>ij</sub> C<sub>j</sub> ≥ g<sub>i</sub>
                <p className="mr-1 text-md6sm:">j=1</p>
            </p>
            <p className="mt-4 text-md sm:text-lg">
                because the transportation should be able to deliver all the goods successfully to the respective destinations.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                To reduce lead time, the best option is to do all of it simultaneously, because definitely there will be enough trucks for transportation, and there is no use waiting for the truck to go and come and send them for delivery again, since the cost is the same, but the time is getting wasted. So the best solution for lead time reduction is to simultaneously deliver the goods to all dealers.
            </p>
        </section>
        <section className="mb-8">
            <h2 className="text-orange-500 text-xl font-bold mb-4">Classifying Inventory Stock</h2>
            <p className="mt-4 text-md sm:text-lg">
                Organizing inventory is one of the most important aspects when it comes to inventory management. If everything is messed up, then it would be very difficult to identify the goods needed to be transported, and it would take hours to locate the product. Following the 5S principles shall allow the firm to organize the inventory. The question that arises is, how does the firm know which products are most valuable and which are the least? For that, we have two methods of analysis:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    ABC Analysis
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Movement Analysis
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                To learn more about these, visit MBO in Investments.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Let us now look at the visualization of inventory management:
            </p>
            <img src={om3} alt="Inventory Management Visualization" className="mt-4 w-[600px] mx-auto" />
            
            <h2 className="text-gray-800 text-[21px] font-bold mb-4 mt-8">Waiting Management</h2>
            <p className="mt-4 text-md sm:text-lg">
                Waiting lines occur when there is an imbalance between supply and demand in timely terms. If the servicemen are waiting for jobs, then there is less demand and more supply, whereas if customers are waiting for their service, it indicates more demand and less supply.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                The costs that the firm will incur when there is an imbalance in demand and supply are:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Waiting space cost
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Customer dissatisfaction
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Salary waste
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Loss in customers
                </li>
            </ul>
            
            <p className="mt-4 text-md sm:text-lg">
                When it comes to services, the supply of manpower that services customers is dependent on:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Forecasted customer demand
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Working hours
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Difficulty of tasks
                </li>
            </ul>
            
            <p className="mt-4 text-md sm:text-lg">
            Working hours
            </p>
            <p className="mt-4 text-md sm:text-lg text-center font-mono">
                Manpower = f(Demand, Working Hours, Difficulty)
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Basically, the capacity of the firm is inversely related to the customer waiting time. Similarly, the demand of the customers is inversely related to salary waste. I am using the term "related" and not "proportional" because proportional follows equivalent ratios, while relations do not necessarily follow that.
            </p>
            
            <h4 className="text-orange-500 text-lg font-semibold mt-4 ">Characteristics of Waiting Lines</h4>
            <p className="mt-4 text-md sm:text-lg">
                First, we understand the characteristics of waiting lines:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Channelization
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Queuing Order
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                Channelization is basically the process of distributing customers arriving for one purpose into different channels, while queuing order is the discipline that is followed for servicing customers. A very common and intuitive discipline is the "first come, first serve" basis.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                We now define customer arrival and service rates:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Arrival Rate - the rate at which customers arrive in every unit of timely measurement per channel.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Service Rate - the rate at which customers are serviced in every unit of measurement per channel.
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                These two rates shall be denoted by µ and λ respectively. Before going any further, here are some results:
            </p>
            
            <p className="mt-4 text-md sm:text-lg">
                The average customers that are being served is:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    <p className='text text-md-sm:center'> <span className='font-semibold'>Customers Served</span> - The average customers that are being served is <br />                    
                        <div className='text-center text-2xl my-3 '>
                            <math>
                                <mfrac>
                                    <mi>µ</mi>
                                    <mi>λ</mi>
                                </mfrac>
                            </math>
                        </div> 
                    </p>

                    
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    <p><span className='font-semibold w-[450px] '>Customers Served per channel</span> - the rate at which customers are serviced in every unit of measurement per channel.
                    <div className='text-center text-2xl my-3 '>
                            <math>
                                <mfrac>
                                    <mi>µ</mi>
                                    <mi>λ × Number of Channels</mi>
                                </mfrac>
                            </math>
                        </div> 
                    </p>
                </li>
            </ul>
            
            <h4 className="text-orange-500 text-lg font-semibold mt-4">Waiting Time</h4>
            <p className="mt-4 text-md sm:text-lg">
                Assume that the timely measurement is t hours and µ is the arrival rate in the timely measurement t. That means, on average, a new customer comes in every t/µ hours. If:
            </p>
            <p className='text text-md-sm:[25px] mx-52 sm:mx-80  lg:mx-[650px] my-5 '>
                <div className='text-center'> 
                <math xmlns="http://www.w3.org/1998/Math/MathML"  className="text-xl text-center w-full mx-auto">
                    <mfrac className="text-lg">
                    <mi className="text-xl">t</mi>
                    <mi className="text-xl">μ</mi>
                    </mfrac>
                    <mo>&lt;</mo>
                    <msub>
                    <mi className="text-xl">S</mi>
                    <mi className="text-xl">t</mi>
                    </msub>
                </math>
                </div>
            </p>
            <p className="mt-4 text-md sm:text-lg">
                where st is the servicing time per channel (in hours), then the waiting time is zero. So, assume that:
            </p>
            <p className='text text-md-sm:[25px] mx-52 sm:mx-80  lg:mx-[650px] my-5 '>
                <div className='text-center'>
                <math xmlns="http://www.w3.org/1998/Math/MathML"  className="text-xl text-center w-full mx-auto">
                    <mfrac>
                    <mi className="text-xl" >t</mi>
                    <mi className="text-xl" >μ</mi>
                    </mfrac>
                    <mo>&ge;</mo>
                    <msub>
                    <mi className="text-xl">S</mi>
                    <mi className="text-xl">t</mi>
                    </msub>
                </math>
                </div>
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Then, the amount of time the nth customer waits is:
            </p>
            <p className='text text-md-sm:[25px] mx-32 sm:mx-64  lg:mx-[600px] my-5'>
                <div className='text-center'>
                    <math>
                        <div className='text-md'>
                            <mi className="text-xl">W</mi>
                            <mo>(</mo>
                            <mi className="text-xl">t</mi>
                            <mo>,</mo>
                            <mi className="text-xl">n</mi>
                            <mo>)</mo>
                            <mo>=</mo>
                        </div>
                    <mfenced className="border-r-2 border-black rounded-md ">
                        <mrow>
                        <mi className="text-xl">n</mi>
                        <mo>&#160;</mo>
                        <mfrac className="border-l-2 border-black rounded-md p-2">
                            <mi className="text-xl">t</mi>
                            <mi className="text-xl">μ</mi>
                        </mfrac>
                        <mo>-</mo>
                        <msub>
                            <mi className="text-xl">S</mi>
                            <mi className="text-xl">t</mi>
                        </msub>
                        </mrow>
                    </mfenced>
                    </math>
                </div>
            </p>
            <p className="mt-4 text-md sm:text-lg">
                If the number of channels is C, then the wait time reduces to:
            </p>
            <p className='text text-md-sm:[26px] mx-32 sm:mx-64  lg:mx-[600px] my-5'>
                <div className='text-center'>
                    <math>
                        <div className='text-md'>
                            <mi className="text-xl">W</mi>
                            <mo>(</mo>
                            <mi className="text-xl">t</mi>
                            <mo>,</mo>
                            <mi className="text-xl">n</mi>
                            <mo>)</mo>
                            <mo>=</mo>
                        </div>
                    <mfenced className="border-r-2 border-black rounded-md ">
                        <mrow>
                        <mfrac>
                            <mi className="text-xl">n</mi>
                            <mi className="text-xl">c</mi>
                        </mfrac>
                        <mo>&#160;</mo>
                        <mfrac className="border-l-2 border-black rounded-md p-2">
                            <mi className="text-xl">t</mi>
                            <mi className="text-xl">μ</mi>
                        </mfrac>
                        <mo>-</mo>
                        <msub>
                            <mi className="text-xl">S</mi>
                            <mi className="text-xl">t</mi>
                        </msub>
                        </mrow>
                    </mfenced>
                    </math>
                </div>
            </p>
        </section>
        <section className="mb-8">
            <h2 className="text-orange-500 text-xl font-bold mb-4">Expected Probability of Number</h2>
            
            <p className="mt-4 text-md sm:text-lg">
                The expected probability that there are n customers in the waiting line on average per channel is given by:
            </p>
            <p className='text text-md-sm:[26px]  sm:mx-64  lg:mx-[550px] my-5'>
                <div className='text-lg'>
                <math>
                    <div className='text-[19px] sm:mr-12 '>
                        <mi className="text-xl">P</mi>
                        <mo>(</mo>
                        <mi className="text-xl">n customers in waiting line</mi>
                        <mo>)</mo>
                        <mo>=</mo>
                    </div>
                <mfenced className="border-r-2 border-black rounded-md ">
                    <mrow  className="border-l-2 border-black rounded-md p-2">
                    <mi className="text-xl">1</mi>
                    <mo>-</mo>
                    <mfrac>
                        <mi className="text-xl">t</mi>
                        <mi className="text-xl">μ</mi>
                    </mfrac>
                    </mrow>

                </mfenced>
                    <mfrac className="border-r-2 border-l-2 border-black ml-2 p-2 rounded-md">
                        <mi className="text-xl">t</mi>
                        <mi className="text-xl">μ</mi>
                    </mfrac>
                </math>
                </div>
            </p>
            <p className="mt-4 text-md sm:text-lg">
                That's because:
            </p>
            <p className="mt-4 text-md sm:text-lg sm:text-center">
                P(n customers in waiting line) = P(n − 1 customers in waiting line)   
                <math>
                <mfrac className="border-r-2 border-l-2 border-black ml-2 p-2 rounded-md text-[27px]">
                        <mi className="text-xl">t</mi>
                        <mi className="text-xl">μ</mi>
                    </mfrac>
                </math>
            </p>
            <p className="mt-4 text-md sm:text-lg">
                The expected probability that no one is in the waiting line is given by:
            </p>
            <p className="mt-4 text-md sm:text-lg text-center font-mono">
                1 -
                <math>
                <mfrac className=" text-[27px]">
                        <mi className="text-xl">λ</mi>
                        <mi className="text-xl">μ</mi>
                    </mfrac>
                </math>
            </p>
            
            <h4 className="text-orange-500 text-lg font-semibold mt-4">Expected Customers in Line</h4>
            <p className="mt-4 text-md sm:text-lg">
                We know that the expected probability of n customers being in line is:
            </p>
            <math className="text-[26px] mx-32 sm:mx-64  lg:mx-[650px] my-5">
            <mfenced className="border-r-2 border-black rounded-md ">
                    <mrow  className="border-l-2 border-black rounded-md p-2">
                    <mi className="text-xl">1</mi>
                    <mo>-</mo>
                    <mfrac>
                        <mi className="text-xl">t</mi>
                        <mi className="text-xl">μ</mi>
                    </mfrac>
                    </mrow>

                </mfenced>
                    <msup>
                    <mfrac className="border-r-2 border-l-2 border-black ml-2 p-2 rounded-md">
                        <mi className="text-xl">t</mi>
                        <mi className="text-xl">μ</mi>
                    </mfrac>
                        <mi className="text-xl">n</mi>
                    </msup>
                </math>
            <p className="mt-4 text-md sm:text-lg">
                So, if the expected number of customers in line is E<sub>c</sub>, then:
            </p>
            <math className="text-[26px] mx-32 sm:mx-64  lg:mx-[650px] my-5">
            <mfenced className="border-r-2 border-black rounded-md ">
                    <mrow  className="border-l-2 border-black rounded-md p-2">
                    <mi className="text-xl">1</mi>
                    <mo>-</mo>
                    <mfrac>
                        <mi className="text-xl">t</mi>
                        <mi className="text-xl">μ</mi>
                    </mfrac>
                    </mrow>

                </mfenced>
                    <msup>
                    <mfrac className="border-r-2 border-l-2 border-black ml-2 p-2 rounded-md">
                        <mi className="text-xl">t</mi>
                        <mi className="text-xl">μ</mi>
                    </mfrac>
                        <msub>
                            <mi className="text-xl">E</mi>
                            <mo>c</mo>
                        </msub>
                    </msup>
                    <mo>=</mo>
                    <mi className="text-xl">1</mi>
                </math>
            <p className="mt-4 text-md sm:text-lg ">
                Thus, E<sub>c</sub> is a solution to the discrete logarithm above. We can better rewrite it as:
            </p>
            <math className="text-[26px] mx-32 sm:mx-64  lg:mx-[650px] my-5">
            <mfenced className="border-r-2 border-black rounded-md ">
                <div>
                    <mi className="text-xl">
                        <msub>
                            <mi className="text-xl">E</mi>
                            <mo>c</mo>
                        </msub>
                    </mi>
                    <mo>=</mo>
                </div>
                <msub>
                    <mi className="text-xl">log</mi>
                    <mo>
                        <mfrac>
                            <mi className="text-xl">λ</mi>
                            <mi className="text-xl">μ</mi>
                        </mfrac>
                    </mo>
                </msub>
                    <mrow  className="border-l-2 border-black rounded-md p-2">
                    <mi className="text-xl">1</mi>
                    <mo>-</mo>
                    <mfrac>
                        <mi className="text-xl">t</mi>
                        <mi className="text-xl">μ</mi>
                    </mfrac>
                    </mrow>

                </mfenced>
                    <mfrac className="border-r-2 border-l-2 border-black ml-2 p-2 rounded-md">
                        <mi className="text-xl">t</mi>
                        <mi className="text-xl">μ</mi>
                    </mfrac>
                </math>
            
            <p className="mt-4 text-md sm:text-lg">
                Before I approximate the function f, we understand that for each service s<sub>i</sub> in the firm, the total manpower is C, the number of channels.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                We are now ready to explicitly define f:
            </p>
            <p className="mt-4 text-md sm:text-lg ">
                Let µ<sub>i</sub> denote the arrival rate per channel for service s<sub>i</sub> and λ<sub>i</sub> be that of service rate with timely measurement t.
            </p>
            <img src={om4} alt="Operations Management Flowchart" className="mt-4 w-[500px] mx-auto" />

            <p className="mt-4 text-md sm:text-lg">
                where t(.) is the time function in hours and w is the working hours. The 60/13 came because each customer cannot wait for more than thirteen minutes, which means that the final customer in each channel should get a maximum of thirteen minutes in waiting time. Therefore, we set n = E<sub>c</sub> and W(t, E<sub>c</sub>) = 13. The last step follows because services are generally open for ten hours.
            </p>
            
            <h4 className="text-orange-500 text-lg font-semibold mt-4">Interesting Fact</h4>
            <p className="mt-4 text-md sm:text-lg">
                An interesting fact is that:
            </p>
            <p className="mt-4 text-md sm:text-lg text-center">
                λ = f(µ, channels)
            </p>
            <p className="mt-4 text-md sm:text-lg">
                which derives itself trivially from the equations above.
            </p>
            
            <p className="mt-4 text-md sm:text-lg">
                A very natural question that arises is, how can we calculate λ<sub>i</sub> and µ<sub>i</sub>? Before I proceed, let me introduce you to the notion of Poisson distribution.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Poisson distribution determines the probability of a situation occurring x times, which suits our problem of calculating λ<sub>i</sub> and µ<sub>i</sub>. In order to effectively evaluate these values, some amount of data is required to perform this act.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Consider a sample containing discrete data. If the curve of that sample is a function f, then the Poisson distribution of that curve is the point x on the curve such that:
            </p>
            <img src={om5} alt="Operations Management Flowchart" className="mt-4 w-[280px] mx-auto" />

            <p className="mt-4 text-md sm:text-lg text-center">
                ρ = E[x] = Var(x)
            </p>
            <p className="mt-4 text-md sm:text-lg">
                This means that ρ is the expected value of x such that it equals its variance.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Applying this on the samples of arrival and service rates in timely measurement t shall give us the rate in which customers arrive in timely measurement t and the rate in which they are serviced.
            </p>
        </section>
        <section className="mb-8">
            <h2 className="text-gray-800 text-[21px] font-bold mb-4">Forecasting</h2>
            <p className="mt-4 text-md sm:text-lg">
                Forecasting in the context of economics is the process of cultivating supply appropriately that keeps the supply chain healthy. This means there are no blockages or shortages.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Forecasting relies on three key components:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Data
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Mathematics
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Approximations
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                This can be mathematically represented as:
            </p>
            <div className="text-center mt-4 text-lg">
                <p>Forecasting = f(Data, Mathematics, Approximations)</p>
            </div>
            <p className="mt-4 text-md sm:text-lg">
                Taking back a look at the waiting management section, this actually makes sense, because to evaluate the λi and µi, we needed data, of course there was immense mathematical touches and most importantly, we were not super accurate with the model, and we can't be, because of the unpredictability in the behaviour of arrival rates. Although service rates can be controlled, because it's based on the firm, arrival surely is a lot less controllable than the service rate.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Forecasting can be successful if customer inputs are converted into outputs, meaning consumer behavior and responses should be transformed into a superior product with high-quality measures. This conversion is the crux of marketing management.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                The most important aspect of forecasting is the observational data that the firm has, particularly data about consumers from other firms. A combination of observational data and customer responses from appropriate questionnaires can reveal consumer problems and a vague figure of demand (high, medial, and low).
            </p>
            <p className="mt-4 text-md sm:text-lg">
            To come out with more accurate figures, the firm must measure customer responses by the most challenging problem they are facing, for example, scrolling down to the bottom of a page on button phones. Another important fact that must be taken into consideration is that when a consumer invests his time into answering the firm's questionnaire, he has some genuine interest towards the firm.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Now the excitement and enthusiasm of the questionnaires responses shall be categorized into three:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    High
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Medial
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Low
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
            Assume that h are highly enthusiastic responses, m are medially enthusiastic responses and l have a low level of enthusiasm. If the marketing and quality combination is done very well, then those h customers shall be the first to purchase the product at it's release. The next question that arises is, how many of the m + l customers shall purchase the product? In order to answer that, more questionnaires should be released to samples asking them about their expressions about products of other firms when those firms sent them a set of questionnaires regarding their product. Sample size shall be selected through concepts in sampling theory which shall not be discussed here. When a set of a customers react to medial and b of those purchased the product, then b/a of the medial customers bought the product, while in the low category, d/c bought the product. Circulating such questionnaires to samples about different firms shall yield the percentage of medial and low customers that actually bought the product. Taking the poisson distribution shall tell the firm the two percentage rates α and β of medial and low customers respectively who bought the product after it's release. So, the demand estimate would be
            </p>
        
            <div className="mt-4 text-lg text-center">
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;ɑm &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; βl</p>
                <p>h + -----  +  -----</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;100 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 100</p>
            </div>
            <p className="mt-4 text-md sm:text-lg">
                Note that this is a simplified model; more complex models require detailed estimates that are not covered here.
            </p>
            <h2 className="text-gray-800 text-[21px] font-bold mb-4 mt-4">Process Management</h2>
            <p className="mt-4 text-md sm:text-lg">
                Process management is the art of managing processes in ways that meet demand after successful forecasting. There are three types of processes:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Senior Processes
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Core Processes
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Supportive Processes
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                Senior processes govern and control core processes and strategies to keep deviations in statistical business figures under control. Core processes convert inputs into valuable outputs, while supportive processes assist core processes, such as parallel subprocesses in the chain.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Core processes should have a customer-centric design, which can be achieved by enforcing quality principles. There are three aspects of core processes:
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Supportive processes are processes that assist the core processes, for example, parallel subprocesses in the chain of core processes
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Core processes should pertain a customer-centric design, which can be done by enforcing quality principles. There are three aspects when it comes to core processe
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Process Design
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Process Improvement
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Process Control
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
            Let us understand these aspects in detail:
            </p>
            <h3 className="text-orange-500 text-xl font-semibold mt-4">Process Design</h3>
            <p className="mt-4 text-md sm:text-lg">
                This is the first step of the core process. Before designing a process, the firm must address several questions:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    What do we need?
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Why do we need it?
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Who do we need?
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
            The first question is in regard with the aspect that is lagging in the firm. For example, a car manufacturer lags windshields. The second question is in regard with the reason of that need. In the windshields situation, windshields are mandatory, because if it rains then drivers won't be able to see clearly. Finally, the third question is in regard with the set of ground workers who shall execute the task.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            When these questions are addressed, we ask this set of questions again. Which means, in order to successfully attach the windshield in the car, the questions are asked once more, what do we need, why do we need and who do we need. These questions are asked step by step until the entire design is very clear.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Designing requires high level of organization, after each set of questions, the needs should be arranged in order, so when we reach the final needs, where no more questions can be asked, the entire process design is in order. Here is the example of the ”what do we need” for a car windshield:
            </p>
            <img src={om6} alt="Operations Management Flowchart" className="mt-4 w-[500px] mx-auto" />
            <p className="mt-4 text-md sm:text-lg">
            And so the root needs are reached and organized. Another important fact that we must consider is that, when I put '+' between two non-machinery attributes, it means there is another machine that assembles them together. So for the motor leaf, between wires and frame design, there is a second machine that puts them together. Finally, all the three nodes, wiper, motor and pivot are all assembled together to make a windshield.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            This means, under a node, if there are n non-machinery attributes, there should be at least one more machine that combines those child-nodes together to make the parent node successful.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Drawing the design in the form of a flow chart always helps, because it gives a very good visual. Designing core processes are not the job of one man or one group. It requires the whole organization to work towards it.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            I have also discussed the notion of supportive processes above, the process that is subdesigned under the core process that assembles more than one non-machinery attribute is called as a supportive process. Supportive processes can also be called as parallel dependent processes.
            </p>
        </section>
        <section className="mb-8">
            <h2 className="text-orange-500 text-xl font-bold mb-4">Process Control</h2>
            <p className="mt-4 text-md sm:text-lg">
                The efficiency and effectiveness of the process should be measurable, which means there should be benchmarks to indicate the level of process quality.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                A vague picture of the quality of processes can be obtained by proofreading the output. However, the major challenge is to identify the exact process and aspect that is going out of control. To measure that, we have several techniques:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Control Charts
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    5 Whys
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Cause and Effect Diagram
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                Control charts are a pictorial representation of variations in the process. They contain two limit lines, the Upper Control Limit (UCL) and Lower Control Limit (LCL). If an attribute exceeds the control limits, it requires serious attention; otherwise, the process is considered stable.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                The 5 Whys analysis is a singular approach to understanding the root cause of a problem by repeatedly asking "Why?" until the root cause is identified.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                The Cause and Effect diagram is a more comprehensive approach to identifying all root causes of an effect. It discusses each aspect in detail, unlike the 5 Whys, which focuses solely on the root causes without understanding the entire context.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                In contrast, process controls can be categorized as feedback and feedforward controllers. Feedback controllers take action after an effect occurs, while feedforward controllers take action before the effect happens. Investing in feedforward controllers is often more beneficial than investing in feedback controllers, as it prevents issues from arising in the first place.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Investing on feedforward controllers is a lot more beneficial than investing on feedback controllers, because the effect doesnt even happen!
            </p>
            <h2 className="text-orange-500 text-xl font-bold mb-4 mt-4">Process Improvement</h2>
            <p className="mt-4 text-md sm:text-lg">
            Process improvement is equivalent to quality improvement. I am adding the texts of <span className='font-semibold'>MBO in Product Quality</span> on the Quality Improvement section here.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Continuous improvement is the philosophy to continuously create and execute action plans in ways that benefit the firm. This includes:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Creating satisfactory products.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Increasing productivity.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Reducing defects.
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                Operational excellence is a broader form of continuous improvement, achieved when every employee can identify and fix errors in processes. This requires high levels of employee involvement, with frequent group discussions across all hierarchies.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            What are the characteristics that must be embedded in a firm in order to achieve operational excellence?
            </p>
            <h3 className="text-orange-500 text-xl font-semibold mt-4">Core Principles of Operational Excellence</h3>
            <p className="mt-4 text-md sm:text-lg">
                The 10 core principles of operational excellence are:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    <p><span className='font-semibold'>Treatment:</span>  <br /> All human parts of the firm must be treated with respect and without bias.</p>
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt=" list" className="w-4 h-4 mr-2" />
                    <p><span className='font-semibold'>Employee Involvement:</span> <br /> As discussed earlier, all employees must be given the right to contribute to the table..</p>
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    <p><span className='font-semibold'>Seek Perfection:</span> <br /> The firm must always aim for 100% perfection; 99% is not enough.</p>
                </li>
                <li className="my-2 flex items-start">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    <p><span className='font-semibold'>Embrace Scientific Thinking:</span> <br />  This involves observing, asking, predicting, and testing.</p>
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    <p><span className='font-semibold'>Process Pessimism:</span> <br />  The firm must always look at the worst aspects of business processes.</p>
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    <p><span className='font-semibold'>Immediate Reaction:</span> <br /> Quality must be ensured from the start, with immediate reactions to errors.</p>
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    <p><span className='font-semibold'>Continuity of Flow:</span> <br />  Processes must flow uninterrupted to deliver high-quality products.</p>
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    <p><span className='font-semibold'> Systematic Approach:</span> <br /> Quality-centric plans must be in place to achieve business goals.</p>
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    <p><span className='font-semibold'>Sustained Purpose:</span> <br />  The firm’s purpose must remain consistent, allowing employees to innovate.</p>
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    <p><span className='font-semibold'>Value for Customer:</span> <br />  Customer-centricity is essential for retaining customers.</p>
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
            We have some methods of increasing operational excellence, which are:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Lean
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Six sigma
                </li>

            </ul>
            <h3 className="text-orange-500 text-[23px] font-semibold mt-4">Lean</h3>
            <p className="mt-4 text-md sm:text-lg">
                Lean, meaning waste-free, focuses on eliminating waste through continuous improvement. This concept applies to:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Lean Manufacturing
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Lean Services
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Lean Software Development
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                In lean manufacturing, various types of waste must be identified, including:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Overproduction
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Waiting
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Transport
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Poor Process
                </li>
                <li className="my-2 flex items-left">
                    <img src ={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Inventory
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Unnecessary Movement
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Defects
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Unused Creativity
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                Before starting production, marketing activities should predict demand using mathematical tools like regression to produce products according to forecasted results. The time taken in the process must be minimized, aiming for zero waiting time for machines or personnel.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                
            The time taken in the process must be minimized, so the process must be built in such a way that the waiting time, that is the time taken for a machine or person to respond should tend to zero. This process can be constructed by having sufficient backup plans, such as, extra machines in case a machine stops working, or purchase high quality machines.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Transporting the product from one place to another is a time waste, because it adds no value to the product, in which sense, the time that is spent in transportation is a waste for the product, because the product, before transporting is the same as the product after transporting. This also applies to labourers and managers.
            </p>
            <p className="mt-4 text-md sm:text-lg">Processes are the heart of manufacturing. If the firm does not employ solid and systematic processes, the firm cannot scale, make changes or do any of the things discussed above.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Excessive inventory is not only a waste, but it can be dangerous too, when the products manufactured are expire-able, because they will waste money, more than time. Moreover, inventory causes blockages in the supply chain, so the firm must adopt the Japanese ”zero inventory” technique, which means, the products must be in motion, inventory is just like a guest-house for them. How can we find out the size of the inventory? This is discussed in the paper <span className='font-semibold'>MBO in Investments</span>, operational ability section.
            </p>
            <div className="mt-4 text-lg">
                <p>EUnnecessary movement for manpower can easily be eradicated if there are systematic processes that tell the employees and labourers the tasks they are supposed to complete by the end of the day. If the employees or labourers don't know what they're supposed to do, then they will do something that is not necessary, for example help someone else in shifting items from one place to another. Machinery movement can be eradicated if human movement is eradicated, and for the automated machinery movement, the instructions must be pre-set, in order for it to waste no time.</p>
            </div>
            <p className="mt-4 text-md sm:text-lg">
            Defects can be reduced by taking preventive measures and proper inspection. As said earlier, a mix of feedback and feedforward controls allow the firm to reduce defects to the minimum.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Unused creativity is the idea or skillset which is not being used. It is considered as a waste, because if that idea or skillset is employed, then the product can benefit, so in product terms, it is considered a waste. This problem can easily be solved if there is proper employee involvement.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Looking back at the whole discussion we had just now, what actually matters for the customer here is high quality products delivered in minimal time. Another parameter that matters for the firm is limitation of resources. Let us first discuss the customer's expectations.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            We define flow time of an unit as the average time taken for it to be produced. Subsequently, we define expected flow time of an unit as the time that is required to keep up with the customer's demand. As a consequence, the expected flow time (in hours) can be given by :
            </p>
            <math className=" sm:mx-64 my-6 text-[26px] w-52 lg:mx-[600px]" >
                <mfrac>
                    <mi className="text-xl">Working hours per day</mi>
                    <mi className="text-xl">Demand in that day</mi>
                </mfrac>
            </math>
            <p className="mt-4 text-md sm:text-lg">
            The flow time and expected flow time must not have a huge gap, and so the question is, what must be the expected manpower? Let's pull some elementary math into this: Assume that one labourer can reduce the time taken to produce a product from indefinite to t. Then N such labourers can reduce the time to t/N . Let e denote the expected flow time. Then, we must have
            </p>
            <div className="text-center mt-4 text-2xl">
                <math>
                    <mfrac>
                        <mi className="text-xl">t</mi>
                        <mi className="text-xl">N</mi>
                    </mfrac>
                    <mo>=</mo>
                    <mi className="text-xl">e</mi>
                </math>
            </div>
            <p className="mt-4 text-md sm:text-lg">
                Therefore, N = t / e. To achieve operational excellence, the current state of the product must be measured using tools like the current value stream map, which visualizes the entire process.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            In order to achieve operational excellence, the current state of the product must be measured. One tool for doing so is the current value stream map, which visualizes the entire process. Subsequently, to improve the current state map, a future state map is constructed, which automatically objectivizes the goals required to accomplish that future state map within some time limit, because the widgets are already divided, and each step of the process is also described, this allows the firm to understand the major reasons of the negative factors in processes, and doing a 5 Whys and a cause and effect analysis shall reveal the root causes, and a discussion for solving the root cause shall reveal the measures that are needed to be taken, in order to increase overall quality.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            More than removing waste, lean is about organizing the business. A very interesting technique that businesses use is the 5S technique, which stand for
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Sort: Eliminate unnecessary tasks and equipment.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Set in Order: Arrange tasks and equipment based on their order of use.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Shine: Keep equipment and processes clean.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Standardize: Create organized processes for the above steps.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Sustain: Maintain the established processes.
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
            When it comes to lean servicing, the parameters of measurement change, for example, production here would be successfully servicing a customer, delay time would be customer waiting time and so on.
            </p>
        </section>
        <section className="mb-8">
            <h2 className="text-orange-500 text-xl font-bold mb-4">Lean Software Development</h2>
            <p className="mt-4 text-md sm:text-lg">
                The major difference between lean manufacturing and lean software development is that, in manufacturing, products must be repeatedly produced physically. In software development, however, one application is sufficient, and the rest can be created as copies.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                This does not imply that lean software development is any easier than lean manufacturing, as there are other challenges:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Speed of functionalities
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Scalability
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Security
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
            Before I classify waste in the software industry, let me explain how the software industry flow works:
            </p>
            <img src={om7} alt="Operations Flowchart" className="mt-4 w-48 mx-auto" />

            <p className="mt-4 text-md sm:text-lg">
                Looking back at the software cycle, we can classify waste in the software industry as follows:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Unclear requirements
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Extra time for completing tasks
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Unnecessary code
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Job-free employees
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Unused creativity
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Time delays
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Poor processes
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Lack of learning new concepts
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Bugs
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
            The very intriguing thing here is, suppliers are not even necessary. So, the value stream map consists mainly of the processes and the customer satisfaction/feedbacks. Six sigma. The fundamental concept of six sigma is to place customer needs before anything, even the business. Six sigma follow DMAIC protocols for improvement. DMAIC stands for:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Define: Be clear about the problem.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Measure: Understand the level of performance and customer satisfaction.
                </li>
                < li className="flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Analyze: Find the root cause of the problem.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Improve: Discuss and select appropriate solutions.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Control: Check if the problem still exists and control accordingly.
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                Applying Six Sigma to a process can result in just 3.4 defects per million opportunities. The term "sigma" refers to standard deviation, and Six Sigma aims to reduce this deviation to nearly zero. In control charts, 3σ represents the positive direction from the average line, while -3σ represents the negative direction. Thus, Six Sigma is a proven method for enhancing a firm's quality standards.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Six Sigma offers a fresh perspective on quality, prompting firms to rethink their quality strategies. In conclusion, implementing Six Sigma strategies can lead to:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Optimizing equipment costs.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Reducing time.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Reducing non-preventive costs.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Increasing customer loyalty.
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
            A lot of the concepts discussed here are highlighted. To learn these concepts in detail, please visit <span className='font-semibold'>MBO in Product Quality</span>.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            A problem that firms face is process variation. Process variation occurs when the design of the process, which is dependent on the forecasted demand varies from the actual requirements and customer demand. Variation can occur in four different sources:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Forecasting
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Assignable
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Variety
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Buffer
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
                Forecasting variation occurs when there is a significant gap between forecasted and actual demand, leading to blockages or shortages. To mitigate forecasting variation, observational and ethnographic research should be conducted.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Assignable variation arises from defective inputs, which can disrupt process control. Preventing this variation requires a feedback controller to verify input quality and reject defective inputs.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Variety variation occurs when there are excessive requirements for products and services. This can be addressed by incorporating the 5S principles to organize tasks and requirements effectively.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Buffer variation is the type of variation that cannot be completely eliminated. To minimize buffer variation, quality improvement techniques must be applied to the processes themselves, ensuring that they are robust enough to handle fluctuations in demand.
            </p>
            <h2 className="text-gray-800 text-[21px]  font-bold mb-4 mt-4">Resource Planning</h2>
            <p className="mt-4 text-md sm:text-lg">
                Resource planning involves identifying, organizing, and minimizing resources to meet the needs of the firm and forecasted demand. Identifying resource needs is known as Material Requirements Planning (MRP I), which has been discussed in the context of product structure trees.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                Organizing resource needs also involves aligning the requirements in a structured manner, ensuring that resources are available when needed. The focus now shifts to minimizing the resources required, which can be achieved through various optimization models.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                One such model is the assignment model, which aims to minimize the cost of assigning resources to tasks. The goal is to minimize the expression:
            </p>
            <div className="text-center mt-4 text-lg">
                <p><span className='text-[30px] mr-5'>&Sigma;</span>C<sub>ij</sub><span className='text-[30px]'>&epsilon;</span><sub>ij</sub></p>
                <p className='text text-md-sm:[16px] mr-6'>1≤i≤r, 1≤j≤n</p>
            </div>
            <p className="mt-4 text-md sm:text-lg">
                where ε<sub>ij</sub> = 1 if resource a<sub>i</sub> is used in task b<sub>j</sub> and 0 otherwise. This model requires flexibility in tasks, allowing any resource to be utilized as needed.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Note that this assignment model requires the tasks to be flexible, in which sense, any of the resources can be used in those tasks. For example, creating a wiper and creating a motor for the windshield are two inflexible tasks while creating a wiper and a stylish wiper are flexible, because what matters is the frame and the design can be coded into a computer program.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            In the name of optimizing resources, quality should not be sacrificed. In a set of flexible tasks, the resources offered should be over a buffer quality limit. Now the question is, what if a resource is slightly high in cost of a resource which is much lower in quality but is at least the expected quality limit? Of course, the resource which is much higher in quality and slightly higher in cost is a lot more worth than the other resource. In this case, we are only losing. The assignment model fails in this case. The solution to this problem is to create a measurement function f, which when inputted any particular resource gives an output as a numerical measurement. Coming out with such a function requires huge knowledge in mathematical modelling, as there are various parameters to be measured which is definitely, rocket science and hence is omitted in this article. Assume that we have such a measurement function f which gives us quality measures of the resource. In that case, the expression we will be minimizing is
            </p>
            <div className="text-center mt-4 text-lg">
                <p>
                    <math className="text-[30px]">
                    <mi className="text-xl" >∑</mi>
                            <mfrac>
                            <mi className="text-xl" >
                                <msub>
                                    <mi className="text-xl">C</mi>
                                    <mrow data-mjx-texclass="ORD"><mi className="text-xl">i</mi><mi className="text-xl">j</mi></mrow>
                                </msub>
                                <msub>
                                    <mi className="text-xl">&epsilon;</mi>
                                    <mrow data-mjx-texclass="ORD"><mi className="text-xl">i</mi><mi className="text-xl">j</mi></mrow>
                                </msub>
                            </mi>
                            <mi className="text-xl">f(ai)</mi>

                            </mfrac>
                    </math>
                </p>
                <p className='text text-md-sm:[16px] mr-7'>1≤i≤r, 1≤j≤n</p>
            </div>
            <h2 className="text-gray-800 text-[21px] font-semibold mb-4 mt-4">Supply Chain Management</h2>
            <p className="mt-4 text-md sm:text-lg">
            When a manufacturing firm comes out with a super-high quality product, the firm expects equivalent profits for their work. But coming out with a high quality product and staying idle never works. In fact, totally managing the firm itself wouldn't lead to much profitability. What matters here is if the super-high quality product has landed on the hands of the customer properly or not. This requires managing the entire supply chain point-to-point, including the firm itself.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            As I said earlier, supply chains are chains that visualize products moving from one firm to another until it lands on the hands of the customer, we also looked at how to eradicate blockages and shortages, which keep the supply chain healthy
            </p>
            <p className="mt-4 text-md sm:text-lg">
            But supply chain management isnt just knowing what goes where, when and how. Supply chain management is the process of managing every aspect in firms in the supply chain, point-to-point.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            The internal customers of the manufacturing firms are the point-to-point firms which belong to the supply chain.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            There are three components when it comes to supply chain management:
            </p>

            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Conformance: Ensuring that the required products and quantities are delivered to the desired locations.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Relationships: Strengthening relationships between firms in the supply chain to enhance profitability.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Inventory Management: Optimizing inventory levels across the supply chain to prevent blockages and shortages.
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
            Conformance is the process of guaranteeing that the required products and number are reached to the desired firm on a point-to-point basis.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Supply chain relationships are the relationships between point-to-point firms in the supply chain, which when is strengthened can cause profitability to all the firms in the chain.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Inventory management, as discussed earlier, is the art of optimizing inventory levels for all the firms. This is surely a difficult task, because the chain must flow from the first point (manufacturing firm) to the last point without blockages or shortages. Looking properly at this, one can realize that with proper time management, inventory levels can be minimized for all the firms.
            </p>

            <p className="mt-4 text-md sm:text-lg">
            This looks pretty intuitive, because in a chain, there are three components:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Widgets - Inventory Management
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Connections - Supply Chain Relationships
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Flow - Conformance
                </li>
            </ul>
            <p className="mt-4 text-md sm:text-lg">
            Conformance can be guaranteed through models like the transportation model in addition to some machinery which looks out for defective products at it's arrival.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            Supply chain relationships should be strengthened, in which sense, there should be no delay in arrival of goods, often discussions between point-to-point firms and etc. This keeps the internal customers satisfied, and their satisfaction is reflected on the customer's face.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            In the information era, supply chain management has incorporated a concept called IOIS. IOIS, which stands for Interorganizational Information System is a system that uses information technology to overcome physical difficulty in informing. Basically, IOIS is a software technology that automates conformance and inventory management between point-to-point firms in the chain. IOIS consists of five levels of participation:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Remote I/O Node: Enables point-to-point interactions between firms.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Application Processing Node: Manages packaging and delivery details.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Multi-Participant Exchange Node: Facilitates multi-application processing from one point to multiple lower-level points.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Network Control Node: Automates inventory maintenance and identifies potential errors in the network.
                </li>
                <li className="my-2 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Integrating Network Node: Allows other firms to integrate into the supply chain while maintaining stability and security.
                </li>
            </ul>
        </section>
        <section className="mb-8">
            <h2 className="text-orange-500 text-[25px] uppercase font-bold mb-4">Conclusion</h2>
            <p className="mt-4 text-md sm:text-lg">
                Operations management is a field where knowledge is primarily derived from experience rather than literature. Many topics within this domain cannot be easily explained in simple terms; they require real-time experiences to fully grasp their complexities. What can be articulated in writing represents only the surface of operations management, providing an overview of various concepts in detail.
            </p>
            <p className="mt-4 text-md sm:text-lg">
                There are six different aspects of operations management, four of which are common and two that are specific. Each aspect involves collaboration among six groups of people, denoted as G<sub>i</sub> for all 1 ≤ i ≤ 6.
            </p>
            <p className="mt-4 text-md sm:text-lg">
            The overall objectives thus are:
            </p>
            <div>
                <h3 className="text-orange-500 text-xl font-semibold mt-4">Product Design or Service Design</h3>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Reliability
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Robustness
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Originality
                    </li>
                </ul>
                <h3 className="text-orange-500 text-xl font-semibold mt-4">Originality</h3>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Optimizing inventory costs
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Minimizing transportation cos
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Classifying inventory stock
                    </li>
                </ul>
                <h3 className="text-orange-500 text-xl font-semibold mt-4">Waiting Management</h3>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Reduce salary waste
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Reduce wait time
                    </li>

                </ul>
                <h3 className="text-orange-500 text-xl font-semibold mt-4">Forecasting</h3>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Response measuring
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Observational & Ethnographical research
                    </li>
                </ul>
                <h3 className="text-orange-500 text-xl font-semibold mt-4">Process Management</h3>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Senior processes
                    </li>
 
                    <li class="flex my-2  items-start mt-4">
                        <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
                        <div>
                        <p>Core & Supportive processes</p>
                        <ul class="list-none mt-4 ml-4">
                            <li class="flex my-2  items-start">
                            <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
                            <p>Process design</p>
                            </li>
                            <li class="flex my-2  items-start mt-2">
                            <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
                            <div>
                                <p>Process control</p>
                            </div>
                            </li>
                            <li class="flex my-2  items-start mt-2">
                            <img src={listImage} alt="list" class="w-4 h-4 mr-2" />
                            <p>Process improvement</p>
                            </li>
                        </ul>
                        </div>
                    </li>
                </ul>
                <h3 className="text-orange-500 text-xl font-semibold mt-4">Resource Planning</h3>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Optimize resources
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Materials resource planning
                    </li>
                </ul>
                <h3 className="text-orange-500 text-xl font-semibold mt-4">Supply Chain Management</h3>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Conformance
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Relationships
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Inventory Management
                    </li>
                    <li className="my-2 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Using IOIS
                    </li>
                </ul>
            </div>
        </section>
    </div>
  )
}

export default Operations
