// src/services/blockchain.js
import Web3 from "web3";
// ✅ Optional: If you later have a contract ABI, import it here
// import ContractABI from "../assets/contractABI.json";
// eslint-disable-next-line no-unused-vars
const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000"; // placeholder

export const connectToBlockchain = async () => {
  try {
    if (window.ethereum) {
      const web3 = new Web3(window.ethereum);

      // Request wallet connection
      await window.ethereum.request({ method: "eth_requestAccounts" });

      const accounts = await web3.eth.getAccounts();
      // const contract = new web3.eth.Contract(ContractABI, CONTRACT_ADDRESS);

      console.log("🟢 Connected to Blockchain:", accounts[0]);

      return {
        web3,
        account: accounts[0],
        contract: null, // Update later when contract ABI available
      };
    } else {
      alert("Please install MetaMask to connect blockchain!");
      return { web3: null, contract: null, account: null };
    }
  } catch (error) {
    console.error("❌ Blockchain connection error:", error);
    return { web3: null, contract: null, account: null };
  }
};