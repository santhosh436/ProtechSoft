import React from 'react';
import listImage from "../KnowledgeZoneComponents/KnowledgeZoneImages/listdesign.webp";

const BlockchainIndy = () => {
  return (
  <div>

    <div className="container mx-auto sm:h-[85vh] p-4 mt-20 bg-white">
      
      <div className="flex items-center mb-4">
        <div className="bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold">
          09
        </div>
        <h1 className="text-3xl font-bold ml-2 text-orange-600">
          BLOCKCHAIN INDY
        </h1>
      </div>

      <h2 className="text-xl font-bold mb-5 text-gray-400">PLATFORM</h2>
      
      
      <p className="mb-4 text-gray-800">
        Our Blockchain application is built on the generic Hyperledger Indy framework, which can be incorporated into any application requiring Self-Sovereign Identity and credential management. This includes credential issuance, credential presentation, verification, and revocation.
      </p>

      <p className="mb-4 text-gray-800">
        Solutions built on top of the Hyperledger framework simplify complex exchanges of information between different entities. These exchanges depend on the information or transaction results provided by other entities, ensuring information trust and increasing collaboration between unlike entities.
      </p>

      <p className="mb-4 text-gray-800">
        Smart contracts operate across all entity nodes, and once a consensus is reached, the transaction is committed to nodes run by each partner. This decentralized execution and storage mechanism establishes trust. The distributed ledger maintained among the nodes is immutable, ensuring reliability and security.
      </p>

      
      <ul className="list-none pl-0">
        
        <li className="flex items-start mb-4">
          <img src={listImage} alt="List icon" className="w-6 h-6 mr-3" />
          <div>
            <strong className="text-orange-600">Self-Sovereign Identity:</strong>{" "}
            Provides a decentralized identity solution for credential issuance, presentation, verification, and revocation.
          </div>
        </li>

        
        <li className="flex items-start mb-4">
          <img src={listImage} alt="List icon" className="w-6 h-6 mr-3" />
          <div>
            <strong className="text-orange-600">Simplified Information Exchange:</strong>{" "}
            Simplifies the exchange of information between entities with trusted and verified results.
          </div>
        </li>

        
        <li className="flex items-start mb-4">
          <img src={listImage} alt="List icon" className="w-6 h-6 mr-3" />
          <div>
            <strong className="text-orange-600">Decentralized Transactions:</strong>{" "}
            Smart contracts execute on all nodes, and once a consensus is reached, transactions are committed across partner nodes.
          </div>
        </li>

        
        <li className="flex items-start mb-4">
          <img src={listImage} alt="List icon" className="w-6 h-6 mr-3" />
          <div>
            <strong className="text-orange-600">Trust through Immutability:</strong>{" "}
            Distributed ledgers ensure that all transaction records are immutable and reliable.
          </div>
        </li>
      </ul>
    </div>
  </div>
  
  );
};

export default BlockchainIndy;
