import React from "react";
import bulbOn from "../assets/on.png";
import bulbOff from "../assets/off.png";

import "../App.css";


const Bulb = ({ isOn }) => {
  return (
    <div className="relative flex justify-center items-center">
      <img
        src={isOn ? bulbOn : bulbOff}
        alt="Bulb"
        className={`w-40 md:w-56 transition-all duration-500 ${
          isOn ? "drop-shadow-[0_0_40px_#facc15]" : ""
        }`}
      />
    </div>
  );
};

export default Bulb;
