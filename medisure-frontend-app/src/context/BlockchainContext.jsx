import React, { createContext, useState, useEffect } from "react";
import { connectToBlockchain } from "../services/blockchain";

export const BlockchainContext = createContext();

export const BlockchainProvider = ({ children }) => {
  const [blockchain, setBlockchain] = useState({ web3: null, contract: null, account: null });

  useEffect(() => {
    (async () => {
      const connection = await connectToBlockchain();
      setBlockchain(connection);
    })();
  }, []);

  return (
    <BlockchainContext.Provider value={blockchain}>
      {children}
    </BlockchainContext.Provider>
  );
};
