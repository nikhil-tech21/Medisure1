import React, { useEffect } from "react";

export default function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`fixed bottom-6 right-6 px-5 py-3 rounded-xl shadow-xl text-white text-sm ${
        type === "error" ? "bg-red-500/90" : "bg-green-500/90"
      }`}
    >
      {message}
    </div>
  );
}