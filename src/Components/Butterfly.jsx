import React from "react";
import butterflyImg from "../assets/wasp-12292_256.gif";

const Butterfly = () => {
  return (
    <img
      src={butterflyImg} alt="Butterfly"
      className="w-24 h-24 absolute animate-fly" // doubled size (96px × 96px)
      style={{ top: "40%", left: "50%" }}
    />
  );
  
};

export default Butterfly;
