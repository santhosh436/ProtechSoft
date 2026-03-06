import React from 'react'
import listImage from './KnowledgeZoneImages/listdesign.webp'
import qc1 from './KnowledgeZoneImages/qc1.webp'
import qc2 from './KnowledgeZoneImages/qc2.webp'
import qc3 from './KnowledgeZoneImages/qc3.webp'
import qc4 from './KnowledgeZoneImages/qc4.webp'
import qc5 from './KnowledgeZoneImages/qc5.webp'
import qc6 from './KnowledgeZoneImages/qc6.webp'
const QualityControl = () => {
  return (
    <div>
        <div className="max-w-[1350px] mx-auto px-4 py-8 mt-20"> 
            <h1 className="text-orange-500 font-bold text-left mb-6 text-[33px]">
                Quality Control
            </h1>
            <section className="text-left mb-8">
                <h2 className="text-orange-500 text-[23px] font-semibold uppercase">What is Quality?</h2>
                <p className="mt-4 text-lg w-full">
                Product quality, in intuitive terms, is a measure to how good a product is. But professionally speaking, we define product quality as
                </p>
            </section>
            <section className="mb-8">
                <h3 className="text-gray-800 text-[23px] font-semibold ">Definition of Product Quality</h3>
                <p className="mt-4 text-lg">
                    Product quality is a characteristic that defines the degree of the customer's exclamatory sense in a positive way.
                </p>
                <p className="mt-4 text-lg">
                Total Quality management as a whole can be divided into three different parts
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Quality by Design
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Quality Control
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Quality Improvement
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                According to the father of quality, Dr. Juran, TQM, that is total quality management divides itself into eight different parts;
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Customer focus
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Customer focus
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Integrated systems
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Strategic & Systematic approach
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Communication                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Continuous improvement
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                    Let us briefly discuss each of these points:
                </p>
                <div className='mt-5 ml-10 text-lg'>
                    <h2 className="text-orange-500 text-xl font-bold mt-3">Customer Focus</h2>
                    <p className="mt-4 text-lg">
                        Focus must be towards customer satisfaction. No matter how much efforts have been put into creating the product, if the paradigm is not customer-centered, then the product will not reach it's targets
                    </p>
                    <h2 className="text-orange-500 text-xl font-bold mt-3">Employee involvement</h2>
                    <p className="mt-4 text-lg">
                        Here is where MBO comes into picture, employees shall give their best investments only if they are motivated, have rights to make decisions, and note that the employees of a firm from all hierarchies represent the quality of the product/products.                    
                    </p>
                    <h2 className="text-orange-500 text-xl font-bold mt-3">Process centered
                    </h2>
                    <p className="mt-4 text-lg">
                    Lack of set processes of a firm are the major cause of fall in quality. The firm must have set processes integrated in it's skeleton, in order to increase quality.                    
                    </p>
                    <h2 className="text-orange-500 text-xl font-bold mt-3">Integrated system</h2>
                    <p className="mt-4 text-lg">
                    Quality management systems play a crucial role in quality as they unite the design of a product with business processes in ways that benefit the firm and it's stakeholders.                    
                    </p>
                    <h2 className="text-orange-500 text-xl font-bold mt-3">Strategic & Systematic approach</h2>
                    <p className="mt-4 text-lg">
                    In order for a firm to achieve it's business goals, there must be quality-centered strategic plans that help the firm improve quality                    
                    </p>
                    <h2 className="text-orange-500 text-xl font-bold mt-3">Fact based decision making</h2>
                    <p className="mt-4 text-lg">
                    The performance of a firm must be determined through business figures and immediate action-plans must be enforced to increase performance.                    </p>
                    <h2 className="text-orange-500 text-xl font-bold mt-3"> Communication</h2>
                    <p className="mt-4 text-lg">
                    When a firm makes dramatic changes for business improvement, each and every employee must know the changes in order to invest their time and work appropriately that causes qualitative improvement.                    </p>
                    <h2 className="text-orange-500 text-xl font-bold mt-3">Continuous improvement</h2>
                    <p className="mt-4 text-lg">
                    Quality is all about improvement! Appropriate applications of quality principles installs kaizen slogans in the firm, thus causing drastic improvement in quality and increases business figures in a positive manner.
                    </p>
                </div>
                <p className="mt-4 text-lg">
                Earlier, we broke quality management into three different sectors, and now we have broken it into eight different crumbs. That means, each of these eight different crumbs belong to the three different sector in some sense. Thus, we classify the eight crumbs into the three sectors in the following way:
                </p>
                <div className='mt-5 ml-10 text-lg'>
                    <h2 className="text-orange-500 text-xl font-bold mt-3">Quality by Design</h2>
                    <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Customer focus
                        </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Employee involvement
                        </li>
                    </ul>
                    <h2 className="text-orange-500 text-xl font-bold mt-3">Quality Control</h2>
                    <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                        <li className="mb-2.5 flex items-left">
                            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Process centered
                            </li>
                        <li className="mb-2.5 flex items-center">
                            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Integrated systems                        </li>
                    </ul>
                    <h2 className="text-orange-500 text-xl font-bold mt-3">Quality Improvement</h2>
                    <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                        <li className="mb-2.5 flex items-left">
                            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Continuous improvement
                        </li>
                        <li className="mb-2.5 flex items-center">
                            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Communication
                        </li>
                        <li className="mb-2.5 flex items-center">
                            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Strategic & Systematic approach
                        </li>
                        <li className="mb-2.5 flex items-center">
                            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Fact based decision making
                        </li>
                    </ul>
                </div> 
                <p className="mt-4 text-lg">
                    Earlier, we broke quality management into three different sectors, and now we have broken it into eight different crumbs. That means, each of these eight different crumbs belong to the three different sector in some sense. Thus, we classify the eight crumbs into the three sectors in the following way:
                </p>
            </section>
            <section className="mb-8">
                <h3 className="text-gray-800 text-[23px] font-semibold">Definition of TQM</h3>
                <p className="mt-4 text-lg">
                The art of managing the whole, to get a high degree of excellence.
                </p>
                <p className="mt-4 text-lg">
                What are the benefits that is yielded when TQM principles are applied? Here are the benefits:                
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Reduce risk
                        </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Prevent problems
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Solve problems                        </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Control processes
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Reduce cost of quality
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Increase productivity
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Improve customer satisfaction
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                    And the most important benefit of them all is to increase quality of the firm in all aspects, not just the quality of a product.                
                </p>
                <p className="mt-4 text-lg">
                Although all this looks good, there is a cost that the firm must pay, which is known as the cost of quality. This cost can be visualized as:                
                </p>
                <div className="flex justify-center my-6">
                <   img src={qc1} alt="Optimized Logistics Management Components" className="w-full max-w-2xl" />
                </div>
                <p className="mt-4 text-lg">
                The cost that is payed due to poor quality of a product is known as the cost of poor quality. An intuitive approach to minimizing cost of quality is to invest appropriately into prevention which reduces failure cost.
                </p>
                <p className="mt-4 text-lg">
                The quality department is now broken into three groups, G1 who will work on quality by design, G2 who will control quality and G3 who will improve quality, and the common goal being to minimize cost of quality, and most importantly, cost of poor quality
                </p>

            </section>
            <section className="mb-8">
                <h2 className="text-orange-500 text-[25px] uppercase font-bold mb-4">Quality Action Plan</h2>
                <h3 className="text-gray-800 text-[23px] font-semibold">Quality by Design</h3>
                <p className="mt-4 text-lg">
                Quality by design is the art of designing a product that satisfies customers to the highest extent. Quality by design in quality management and creating value* in marketing are very similar, except that creating value emphasizes more towards the communication side and quality management emphasizes more towards the delivering side. Quality by design can be called as part two of creating value.
                </p>
                <p className="mt-4 text-lg">
                What exactly is the function of quality by design in a firm? Quality by design strengthens three correlations:
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Creator's perception about customer's needs
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Expected product design and the actual design
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Design and the final product
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                when graphed on a scatter plot.
                </p>
                <p className="mt-4 text-lg">
                Quality by design works more towards preventing failures, rather than detecting and fixing them, and as I said earlier, this reduces cost of quality and increases the customer base of the firm.
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Define
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Discover
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Design
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Develop
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Deliver
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                What is customer loyalty*? In professional terms, it is the retention capacity of a firm.
                </p>
                <h2 className="text-orange-500 text-xl font-bold my-4">Define</h2>
                <p className="mt-4 text-lg">
                The firm begins by defining the base foundation of it's product, selecting it's target market* and defining goals that are measurable.
                </p>
                <p className="mt-4 text-lg">
                The base-foundation for all industries are chosen by maximal area of expertise and innovative base ideas that differentiate the product amongst competitive products in the same area. For example, Zoho's CRM solutions and salesforce. Although the base ideas are the same, Zoho did differentiate between salesforce and itself by adding new features. When it comes to defining goals, both the service and manufacturing industries have a common list:
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Business figures
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Performance
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Customer loyalty
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                What is customer loyalty*? In professional terms, it is the retention capacity of a firm.
                </p>
                
                <h2 className="text-orange-500 text-xl font-bold mb-4 mt-3">Discover</h2>
                <p className="mt-4 text-lg">
                The firm must now understand the needs of the customer, provided the base foundation of the product and the target market. Which means, the design of the product is a function of the customer needs and the base-foundation. Mathematically speaking,
                </p>
                <div className="text-center mt-4 text-lg">
                <p>Design = f(Base-foundation, Customer needs)</p>
                </div>
                <p className="mt-4 text-lg">
                This makes the design of the product totally customer-centric. The design being customer centric alone is not sufficient, but the final product must be customer-centric too, which requires processes to be customer-centric. This ensures customer-centricity in the firm, thus embracing the first crumb of TQM.
                </p>
                <p className="mt-4 text-lg">
                A very interesting philosophy is the Pareto principle. This principle states that a small percentage of customers contribute to maximum revenue and the other large percentage contributes little. We break these groups of consumers as the ”vital few” and the ”trivial many”. In fact, this concept is not just applicable to customers, but also to root causes of problems, products that are liked by consumers and many more. Subsequently, we have the
                </p>
                <p className="mt-4 text-lg">
                Pareto diagram, that helps the firm visualize the vital few and the trivial many. This tool is pretty interesting, as it contains two graphs at once. The x-axis consists of attributes rather than numbers and the left side of the y-axis is the frequency, and the attributes are arranged in order, by the frequency count. While the right side is the cumulative percentage of total occurrences per attribute. Here is an example:
                </p>
                <div className="flex justify-center my-6">
                <   img src={qc2} alt="Pareto Chart of Late Arrivals by Reported Cause" className="w-full max-w-2xl" />
                </div>
                <h2 className="text-orange-500 text-xl font-bold mb-4">Design</h2>
                <p className="mt-4 text-lg">
                The data that has been collected must be converted into product jargons*, which must then be converted into a product that satisfies maximum customers. This process of converting customer needs into a design must be better that those of competitors in order to outperform them. The firm must come up with creative ideas that please the customer. The question that arises is, how can the firm outperform other firms? For that, the firm holds analysis that reveals the features/ideas that other firms don't have and enforcing those features into the design. Some methods of analysis are:
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Competitive assessment
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Evaluation of alternatives
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                In order for the design to be perfect, totally customer-centric, multiple design-reviews must take place, the design must be looked at in a customer perspective, and this must be done by a set of people, not just one person, since the views may turn out to be biased. The design of the product must be scalable, which means the construction of the design must be taken from a general point of view, and not from a numerical point of view.
                </p>
                <h2 className="text-orange-500 text-xl font-bold my-4">Development</h2>
                <p className="mt-4 text-lg">
                A design is a visualization of the product, but to actually create the product, the firm must begin the development process. The process should be developed in such a way that:
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Requirements are satisfied
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Chronic waste is eliminated
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Defect-free controls are incorporated
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                When it comes to the software industry, the only point the firm requires to be satisfied is the first one.
                </p>
                <h2 className="text-orange-500 text-xl font-bold mb-4 mt-4">Delivery</h2>
                <p className="mt-4 text-lg">
                This is the execution stage of the firm. We split this into two industries:
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-start">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2 mt-1" />
                        Manufacturing <br />
                        In this stage, the firm must make sure that the processes are actually in production, and a scale-up strategy is implemented to increase production units.
                    </li>
                    <li className="mb-2.5 flex items-start">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2 mt-1" />
                        Service <br />
                        In this stage, the firm must have well-trained human resource that can serve the customers in a pleasing way. The hospitality of the service is like features of a manufactured product, so the major players in the service industry are the front end staff.
                    </li>
                  
                </ul>

            </section>
            <section className="mb-8">
                <h2 className="text-gray-800 text-[21px] font-bold mb-4">Quality Control</h2>
                <p className="mt-4 text-lg">
                    Quality control is the art of preventing problems and detecting problems that helps control processes in ways that satisfies customers, pertaining loyalty. Preventing problems is generally known as quality assurance. Quality control allows the firm to make sure that the product is in the right hands and helps the firm maintain changes and processes in a controlled setting, thus providing stability to the operational ability* of the firm.
                </p>
                <p className="mt-4 text-lg">
                    Controlling the quality of a product is very important in order to understand consumer behaviour.
                </p>
                <p className="mt-4 text-lg">
                    From a control theory standpoint, prevention is a feedforward controller, while cure is a feedback controller. Let us understand how the feedback controller works:
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        The total quality of each aspect in a process is recorded. Total quality includes factors such as completeness, time and etc.
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        The recorded data is then sent into a controller which also knows the quality goals of the firm.
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        The controller then measures the expected performance and actual performance of each aspect, and if there is a huge gap in between, it initiates an actuator (work of G2) and positions the performance with the expected performance.
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        These steps are repeated again and again, which maintains a good control over the processes.
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                    The overall feedback control process has two key steps:
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Identify the problem.
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Understanding the problem in detail, and thus solving the problem.
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                which we will be discussing in the coming texts.
                </p>
                <p className="mt-4 text-lg">
                    To begin with, how does the firm measure the overall quality performance? Here is where control charts come into picture.
                </p>
                <p className="mt-4 text-lg">
                Control charts are charts that allow the firm to keep standard deviations in control provided the firm takes necessary actions to do so. Control charts have an upper control limit and a lower control limit, and a systematic and healthy process is generally considered when the data points are in between the control limits and get better and better when the data points go towards the average line. How do we calculate the upper and lower limits? Assume that we have a set of data points p1, p2, . . . , pn over equally spaced time limits t1, . . . , tn. We find the standard deviation
                </p>
                <div className="flex justify-center my-6">
                    <img src={qc3} alt="Optimized Logistics Management Components" className="w-[200px]" />
                </div>
                <p className="mt-4 text-lg">
                where p is the average of the data points (y co-ordinates). We divide the area between the upper limit line and the average line (equation is y = p) into three different areas, each with width σ. Similarly for the lower limit line, we divide the region into three different areas with width σ. If, in the set of data points, a point pi lies on the first level, it's generally good. If it lies on the second level, it's not bad. If it lies on the third level, it's close to bad and if it exceeds the three levels, there is a problem. The goal here should be to bring maximal data points under the first two levels, and thus minimize future chances of data points exceeding the upper or lower control limit line.
                </p>
                <p className="mt-4 text-lg">
                    Let's understand this better with an example. Assume that you are a team of six working for a project, and one week has elapsed. You want to find out if the work you are doing is productive or not, so you want to do a control chart analysis. The data points are
                </p>
                <div className="text-center mt-4 text-lg">
                    <p>(1, 45),(2, 50),(3, 20),(4, 80),(5, 15),(6, 66),(7, 81),(8, 90),( 10, 39),(11, 50),(12, 90),(13, 56),(14, 87),(15, 68),(16, 87),(17, 88),(18, 34),(19, 45),(20, 66)</p>
                </div>
                <p className="mt-4 text-lg">
                    We begin by calculating the mean, which is 58.35. And then we calculate the standard deviation σ which turns out to be 25.36 and so our control limits:
                </p>
                <div className="flex justify-center my-6">
                    <img src={qc4} alt="Optimized Logistics Management Components" className="w-[550px]" />
                </div>
                <p className="mt-4 text-lg">
                    I drew the LCL as 0 because negative LCL does not make sense.
                </p>
                <p className="mt-4 text-lg">
                    The most important factor that we must take into consideration is that, the average working hours of the team in those twenty days must be close to the expected average working hours for performance. Because, if the average working hours is 55, and everyone works together for 10 hours, with very little standard deviation, then the control chart won't show any error. But that's an incorrect read, the working hours has been reduced by more than a quarter. So, we conclude that the average line must be around the expected hours for performance.
                </p>
                <p className="mt-4 text-lg">
                    So the basis of deciding the excellence of a process is just two points:
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Gap between the average line and the expected performance.
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Control chart readings.
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                    Once the firm knows that there is a problem in a particular aspect such as overtime, production units and etc, by using control charts, the firm must understand the root cause of that problem (moving on to the second step of the feedback control process), because once the root cause is eradicated, there will not be much problems anymore. How can the firm find the root cause? There are some methods of analysis:
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        5 Why's
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Cause and Effect Diagram
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                    Let's understand each of these in detail:
                </p>
                <h3 className="text-orange-500 text-xl my-4 font-semibold">5 Whys</h3>
                <p className="mt-4 text-lg">
                    The 5 Whys is a chain of ”why” questions linked with each other in order. Here's an example that professor discussed:
                </p>
                <ul className="list-disc list-inside mt-4 max-w-3xl ml -5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Albert failed the exam.
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Why? - Because he wasn't feeling well
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Why? - Because he didn't sleep well.
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Why? - Because he had a headache.
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Why? - Because he rushed all the work in the end.
                    </li>
                    <li className="mb-2.5 flex items-center">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Why? - Because he didn't prepare in a planned manner.
                    </li>
                </ul>
                <p className="mt-4 text-lg">
                    And so we have reached to the root cause of the problem. Conducting a 5 Whys analysis seems trivial, but it actually is not, because going in a wrong direction of asking ”whys” shall lead to inconclusive discussions. So how can a firm conduct a 5 Whys analysis? Here are the steps:
                </p>
                <div className='ml-12'>
                    <h3 className='text-orange-500 font-semibold mt-4 mb-3 text-[18px]'>Understand the problem</h3>
                    <p className="mt-4 text-lg">
                        And so we have reached to the root cause of the problem. Conducting a 5 Whys analysis seems trivial, but it actually is not, because going in a wrong direction of asking ”whys” shall lead to inconclusive discussions. So how can a firm conduct a 5 Whys analysis? Here are the steps:
                    </p>
                    <h3 className='text-orange-500 font-semibold mt-4 mb-3 text-[18px]'>Ask 5 Whys</h3>
                    <p className="mt-4 text-lg">
                    The firm has identified the problem. The analyst must now ask 5 Whys to the ground workers and labourers. Let us take the loose screws example:
                    </p>
                    <ul className="list-disc list-inside mt-4 max-w-3xl ml -5">
                        <li className="mb-2.5 flex items-left">
                            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Products have loose screws.
                        </li>
                        <li className="mb-2.5 flex items-center">
                            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Why? - Because the labourers are in a hurry.
                        </li>
                        <li className="mb-2.5 flex items-center">
                            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Why? - - Because there is a lot of work overload.
                        </li>
                        <li className="mb-2.5 flex items-center">
                            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Why? -  Because the manager is overloading them with work.
                        </li>
                        <li className="mb-2.5 flex items-center">
                            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Why? - Because the senior manager is overloading the manager with work.
                        </li>
                        <li className="mb-2.5 flex items-center">
                            <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                            Why? - Because there is no set process for managing the work.
                        </li>
                    </ul>
                    <p className="mt-4 text-lg">
                    And thus the root cause of the problem is reached.
                    </p>
                    <h3 className='text-orange-500 font-semibold mt-4 mb-3 text-[18px]'>Find a solution</h3>
                    <p className="mt-4 text-lg">
                        Once the root cause is found, the entire team must work for finding a solution to the problem, and discuss with the labourers directly their concerns and opinions on this. If the firm subsequently employs a feedforward control mechanism, then the poka yoke method, which doesn't allow the drill and the screw loose until the screw is tight shall be an excellent preventive measure. But this doesn't mean the 5 Whys analysis is useless here, through the 5 Whys analysis the firm understands that there is no set process for managing the work between the labourers. So, a combination of feedforward and feedback controls shall provide operational excellence in the firm.
                    </p>
                    <h3 className='text-orange-500 font-semibold mt-4 mb-3 text-[18px]'>Sustain</h3>
                    <p className="mt-4 text-lg">
                        One-time solutions don't work. There should be a team that monitors the operational excellence of that aspect, the example of discussion here being loose screws so that such errors don't occur in the future.
                    </p>
                </div>
                <h3 className='text-orange-500 font-semibold mt-4 mb-3 text-[18px]'>Cause and effect diagram</h3>
                <p className="mt-4 text-lg">
                This is essentially the 5 Whys analysis but in a more in-depth and visual manner. Which means, the effect is divided into four major problems, and those four major problems are further broken into smaller problems, and the 5 Whys analysis is conducted into the small broken parts. So, the cause and effect diagram is a visual reduction of the effect, and thus helps all the teams related to the subject of the effect, discuss and come out with solutions and consistently monitor the processes, which shall eradicate the root causes, thus completely solving the problem. Before getting into solving the problem, the chains must be analysed to see if there are some logical mishaps, if there are none, the firm is good to go. Here's a visual:
                </p>
                <div className="flex justify-center my-6">
                    <img src={qc5} alt="Optimized Logistics Management Components" className="w-[650px]" />
                </div>
                <p className="mt-4 text-lg">
                And of course, when the root causes of the major problems are reached, an action plan must be designed to eradicate all those root causes, which will help the firm cherish, problem-free. More problems shall come later, but this problem identifying and root cause identifying analysis shall easily predict the problem, which means the firm must frequently conduct such an analysis.
                </p>
        </section>
        <section className="mb-8">
            <h2 className="text-gray-800 text-[21px] font-bold my-4">Quality Improvement</h2>
            <p className="mt-4 text-lg">
                Quality improvement is the art of increasing operational excellence. Before we understand what operational excellence is, let us understand what continuous improvement means.
            </p>
            <p className="mt-4 text-lg">
                Continuous improvement is the philosophy to continuously create and execute action plans in ways that benefit the firm. This includes:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Creating satisfactory products.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Increasing productivity.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Reducing defects.
                </li>
            </ul>
            <p className="mt-4 text-lg">
                On the other hand, operational excellence is a broader form of continuous improvement. Operational excellence is achieved when each and every employee can identify the error in the processes and fix it. This requires high amounts of employee involvement, which means group discussions between all hierarchies must be frequent.
            </p>
            <h3 className="text-orange-500 text-[23px] font-semibold mt-4">Core Principles of Operational Excellence</h3>
            <p className="mt-4 text-lg">
                What are the characteristics that must be embedded in a firm in order to achieve operational excellence? The 10 core principles of operational excellence are:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Treatment: All human parts of the firm must be treated with respect and without bias.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Employee Involvement: All employees must be given the right to contribute to the table.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Seek Perfection: The firm must always aim for 100% perfection.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Embrace Scientific Thinking: Involves observing, asking, predicting, and testing.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Process Pessimism: Always look at the worst aspect of the business processes.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Immediate Reaction: Ensure quality in the first place and react immediately to errors.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Continuity of Flow: The flow of processes must be uninterrupted.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Systematic Approach: Quality-centric plans must be in place to achieve business goals.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Sustained Purpose: The purpose of the firm must remain consistent.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Value for Customer: Customer centricity is essential for customer retention.
                </li>
            </ul>
            <h3 className="text-orange-500 text-[23px] font-semibold mt-4">Methods of Increasing Operational Excellence</h3>
            <p className="mt-4 text-lg">
                We have some methods of increasing operational excellence, which are:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Lean
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Six Sigma
                </li>
            </ul>
            <p className="mt-4 text-lg">
            Let us understand each of these concepts in detail.
            </p>
            <h3 className="text-orange-500 text-[18px] font-semibold mt-4">Lean</h3>
            <p className="mt-4 text-lg">
                The term lean, which means fat-free or waste-free, is the process of eliminating waste through continuous improvement. Let us understand this concept in three different areas:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Lean Manufacturing
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Lean Services
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Lean Software Development
                </li>
            </ul>
            <h3 className="text-orange-500 text-[18px] font-semibold mt-4">Lean Manufacturing</h3>
            <p className="mt-4 text-lg">
                Let us first understand the different kinds of waste:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Overproduction
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Waiting
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Transport
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Poor Process
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Inventory
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Unnecessary Movement
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Defects
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Unused Creativity
                </li>
            </ul>
            <p className="mt-4 text-lg">
                Before the firm begins the production process, the marketing activities should predict demand through mathematical tools and produce products accordingly. The time taken in the process must be minimized, and processes should be built to reduce waiting time to zero.
            </p>
            <p className="mt-4 text-lg">
                The time taken in the process must be minimized, so the process must be built in such a way that the waiting time, that is the time taken for a machine or person to respond should tend to zero. This process can be constructed by having sufficient backup plans, such as, extra machines in case a machine stops working, or purchase high quality machines.
            </p>
            <p className="mt-4 text-lg">
                Transporting products adds no value, and excessive inventory can be dangerous, especially for perishables. The firm must adopt the "zero inventory" technique to keep products in motion.
            </p>
            <p className="mt-4 text-lg">
                Processes are the heart of manufacturing. If the firm does not employ solid and systematic processes, the firm cannot scale, make changes or do any of the things discussed above.
            </p>
            <p className="mt-4 text-lg">
                Excessive inventory is not only a waste, but it can be dangerous too, when the products manufactured are expire-able, because they will waste money, more than time. Moreover, inventory causes blockages in the supply chain, so the firm must adopt the Japanese ”zero inventory” technique, which means, the products must be in motion, inventory is just like a guest-house for them. How can we find out the size of the inventory? This is discussed in the paper MBO in Investments, operational ability section.
            </p>
            <p className="mt-4 text-lg">
                Unnecessary movement for manpower can easily be eradicated if there are systematic processes that tell the employees and labourers the tasks they are supposed to complete by the end of the day. If the employees or labourers don't know what they're supposed to do, then they will do something that is not necessary, for example help someone else in shifting items from one place to another. Machinery movement can be eradicated if human movement is eradicated, and for the automated machinery movement, the instructions must be pre-set, in order for it to waste no time
            </p>
            <p className="mt-4 text-lg">
                Defects can be reduced by taking preventive measures and proper inspection. As said earlier, a mix of feedback and feedforward controls allow the firm to reduce defects to the minimum.
            </p>
            <p className="mt-4 text-lg">
                Unused creativity is the idea or skillset which is not being used. It is considered as a waste, because if that idea or skillset is employed, then the product can benefit, so in product terms, it is considered a waste. This problem can easily be solved if there is proper employee involvement.
            </p>
            <p className="mt-4 text-lg">
                Looking back at the whole discussion we had just now, what actually matters for the customer here is high quality products delivered in minimal time. Another parameter that matters for the firm is limitation of resources. Let us first discuss the customer's expectations.
            </p>
            <p className="mt-4 text-lg">
                We define flow time of an unit as the average time taken for it to be produced. Subsequently, we define expected flow time of an unit as the time that is required to keep up the customer's demand. As a consequence, the expected flow time (in hours) can be given by :
            </p>
            <p className='text-center text-lg my-4'>
            Working hours per day <hr className='text-orange-500 w-52 border-black border-b-2 mx-auto' />
            Demand in that day
            </p>
            <p className="mt-4 text-lg">
            The flow time and expected flow time must not have a huge gap, and so the question is, what must be the expected manpower? Let's pull some elementary math into this: Assume that one labourer can reduce the time taken to produce a product from indefinite to t. Then N such labourers can reduce the time to t/N. Let e denote the expected flow time. <br /> Then, we must have
            </p>
            <p className='text-center text-lg my-4'>
            t /N = e 
            </p>
            <p className='text-lg my-4'>
            so N = t/e
            </p>
            <p className="mt-4 text-lg">
            In order to achieve operational excellence, the current state of the product must be measured. One tool for doing so is the current value stream map. This map documents everything going on in the process from the supplier to the customer.
            </p>
            <p className="mt-4 text-lg">
            This map contains widgets, each widget specifying the process and various factors that relate to the process. Those factors include:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Time taken for each process
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Percentage defects for each process
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Process description
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Number of workers involved
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Delay time
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Number of products produced per shift
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Issues in the process
                </li>
            </ul>
            <p className="mt-4 text-lg">
            And the overall performance of all the processes:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Cycle time
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Value added time
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Lead time
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Demand
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Expected flow time
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Total percentage defect
                </li>
            </ul>
            <p className="mt-4 text-lg">
            Finally, the satisfaction of customers is also recorded
            </p>
            <p className="mt-4 text-lg">
            Subsequently, to improve the current state map, a future state map is constructed, which automatically objectivizes the goals required to accomplish that future state map within some time limit, because the widgets are already divided, and each step of the process is also described, this allows the firm to understand the major reasons of the negative factors in processes, and doing a 5 Whys and a cause and effect analysis shall reveal the root causes, and a discussion for solving the root cause shall reveal the measures that are needed to be taken, in order to increase overall quality.
            </p>
            <p className="mt-4 text-lg">
            More than removing waste, lean is about organizing the business. A very interesting technique that businesses use is the 5S technique, which stand  for
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Sort: Eliminate unnecessary tasks and equipment.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Set in Order: Arrange tasks and equipment logically.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Shine: Keep equipment and processes clean.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Standardize: Create organized processes.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Sustain: Maintain the established processes.
                </li>
            </ul>
            <p className="mt-4 text-lg">
            When it comes to lean servicing, the parameters of measurement change, for example, production here would be successfully servicing a customer, delay time would be customer waiting time and so on.
            </p>
        </section>
        <section className="mb-8">
            <h2 className="text-orange-500 text-xl font-bold mb-4">Lean Software Development</h2>
            <p className="mt-4 text-lg">
                The major difference between lean manufacturing and lean software development is that, in manufacturing, products must be repeatedly produced physically. In software development, one application is enough, and the rest can be created as copies.
            </p>
            <p className="mt-4 text-lg">
                This does not imply that lean software development is any easier than lean manufacturing, as there are other challenges:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Speed of functionalities
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Scalability
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Security
                </li>
            </ul>
            <p className="mt-4 text-lg">
                The code written for each functionality must be efficient, ensuring minimal execution time. Techniques to achieve this include rearranging code, introducing seemingly unnecessary variables, and intelligently rewriting code to enhance performance.
            </p>
            <p className="mt-4 text-lg">
                After the product's release, it must be scalable. The parameters used during construction should be generic rather than fixed. For instance, if a product can hold a maximum of 100 users, it should be designed to accommodate growth without crashing when 1000 users start using it.
            </p>
            <p className="mt-4 text-lg">
                Network security is crucial in software products. To prevent attacks, products must incorporate cryptographic algorithms such as RSA and ECC.
            </p>
            <p className="mt-4 text-lg">
            Before I classify waste in the software industry, let me explain how the software industry flow works:
            </p>
            <div className="flex justify-center my-6">
                <img src={qc6} alt="Optimized Logistics Management Components" />
            </div>
            <p className="mt-4 text-lg">
            The firm begins with the requirements of the product, which is designed from the customer responses and mathematical methods such as linear programming*. Let us assume that the requirements are r1, . . . , rn. Once these requirements are created, they are analyzed to decide if those requirements are feasible or not. Once the final set of requirements r1, . . . , rk are finalized, the skeleton of the product is created, and finally the programmers code the functionalities. Finally, after the product is made, it's tested, and compares the final product to the expected product. If there are any issues, the cycle repeats itself, starting from the analysis process. Subsequently, if the firm wants to update the software product, the process remains the same, except that it's easier than doing whole products.
            </p>

            <p className="mt-4 text-lg">
                Looking back at the software cycle, we can classify waste as:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Unclear requirements
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Extra time for task completion
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Unnecessary code
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Job-free employees
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Unused creativity
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Time delays
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Poor processes
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Lack of learning new concepts
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Bugs
                </li>
            </ul>
            <p className="mt-4 text-lg">
                An intriguing aspect of software development is that suppliers are often unnecessary, making the value stream map focus primarily on processes and customer feedback.
            </p>
            <p className="mt-4 text-lg">
                Unlike manufacturing, software development involves elements of uncertainty, as visualizing a physical product is easier than conceptualizing an abstract application. To ensure scalability and functionality, extensive testing and learning are essential, with decisions based on facts rather than assumptions.
            </p>
            <p className="mt-4 text-lg">
                To expedite the process, all reading, learning, and understanding should occur during the analysis stage, allowing for a smooth workflow and minimizing ambiguity.
            </p>
            <h2 className="text-orange-500 text-xl font-bold mb-4 mt-6">Six Sigma</h2>
            <p className="mt-4 text-lg">
                The fundamental concept of Six Sigma is to prioritize customer needs above all else. Six Sigma follows the DMAIC protocol for improvement, which stands for:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Define: Clearly identify the problem.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Measure: Understand performance levels and customer satisfaction.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Analyze: Identify the root cause of the problem.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Improve: Discuss and select appropriate solutions.
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Control: Ensure the problem is resolved and maintain control.
                </li>
            </ul>
            <p className="mt-4 text-lg">
                Implementing Six Sigma can result in just 3.4 defects per million opportunities. The term "sigma" refers to standard deviation, and Six Sigma aims to minimize this deviation, enhancing quality standards within a firm.
            </p>
            <p className="mt-4 text-lg">
                By viewing quality from a different perspective, Six Sigma allows firms to rethink their quality strategies. In conclusion, deploying Six Sigma strategies can lead to:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Optimizing equipment costs
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Reducing time
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Reducing non-preventive costs
                </li>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Increasing customer loyalty
                </li>
            </ul>
        </section>
        <section className="mb-8">
            <h2 className="text-orange-500 text-[25px] font-bold my-4 uppercase">Conclusion</h2>
            <p className="mt-4 text-lg">
                Looking at quality from an amateur's eye may seem trivial, as quality may seem like creating a product that is very good. But little does one know the entire process for achieving quality. Quality, indeed, is creating products that benefit both the firm and the customer, but if that definition is professionalized, it can be looked at as "fitness for purpose". Breaking this definition down will lead to areas that may not make sense unless connected in a systematic manner.
            </p>
            <p className="mt-4 text-lg">
                Summarizing the concepts discussed above, quality can be broken down as follows:
            </p>
            <ul className="list-disc list-inside mt-4 max-w-3xl ml-5">
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Quality Design
                </li>
                <ul className="list-disc list-inside ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Define
                    </li>
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Discover
                    </li>
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Design
                    </li>
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Develop
                    </li>
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Deliver
                    </li>
                </ul>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Quality Control
                </li>
                <ul className="list-disc list-inside ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Control charts
                    </li>
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        5 Whys
                    </li>
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Cause and Effect diagram
                    </li>
                </ul>
                <li className="mb-2.5 flex items-left">
                    <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                    Quality Improvement
                </li>
                <ul className="list-disc list-inside ml-5">
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Lean management
                    </li>
                    <li className="mb-2.5 flex items-left">
                        <img src={listImage} alt="list" className="w-4 h-4 mr-2" />
                        Six Sigma
                    </li>
                </ul>
            </ul>
        </section>
    </div>
</div>
  );
};

export default QualityControl
