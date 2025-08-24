import React from "react";

const ToggleButton = ({ isOn, toggleBulb }) => {
  return (
    <button
      onClick={toggleBulb}
      className={`mt-6 px-8 py-3 rounded-2xl text-lg font-medium transition-all duration-500 ${
        isOn
          ? "bg-gray-800 text-white hover:bg-gray-700"
          : "bg-yellow-400 text-black hover:bg-yellow-500"
      }`}
    >
      {isOn ? "Turn Off" : "Turn On"}
    </button>
  );
};

export default ToggleButton;
