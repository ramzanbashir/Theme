import React, { useState } from "react";
import Bulb from "./Components/Bulb";
import StatusText from "./Components/StatusText";
import ToggleButton from "./Components/ToggleButton";
import Butterfly from "./Components/Butterfly";

function App() {
  const [isOn, setIsOn] = useState(false);

  const toggleBulb = () => {
    setIsOn(!isOn);
  };

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen transition-all duration-700 relative ${
        isOn ? "bg-yellow-50" : "bg-black"
      }`}
    >
      <Bulb isOn={isOn} />
      {isOn && <Butterfly />}
      <StatusText isOn={isOn} />
      <ToggleButton isOn={isOn} toggleBulb={toggleBulb} />
    </div>
  );
}

export default App;
