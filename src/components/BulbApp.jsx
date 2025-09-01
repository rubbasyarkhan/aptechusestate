import React, { useState } from "react";

export default function BulbApp() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {/* Bulb */}
      <div className="mb-6">
        <div
          className={`w-32 h-32 rounded-full shadow-lg transition-all duration-500 ${
            isOn ? "bg-yellow-400" : "bg-gray-400"
          }`}
        ></div>
      </div>

      {/* Button */}
      <button
        onClick={() => setIsOn(!isOn)}
        className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-600 transition"
      >
        {isOn ? "Turn Off" : "Turn On"}
      </button>
    </div>
  );
}
