import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// ✅ Context Providers
import { AuthProvider } from "./context/AuthContext";
import { BlockchainProvider } from "./context/BlockchainContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    {/* Wrap App with global providers for authentication + blockchain */}
    <AuthProvider>
      <BlockchainProvider>
        <App />
      </BlockchainProvider>
    </AuthProvider>
  </React.StrictMode>
);