import React from "react";

const StatusText = ({ isOn }) => {
  return (
    <h1
      className={`text-2xl font-semibold mt-6 transition-all ${
        isOn ? "text-yellow-500" : "text-gray-400"
      }`}
    >
      Bulb is {isOn ? "ON" : "OFF"}
    </h1>
  );
};

export default StatusText;
