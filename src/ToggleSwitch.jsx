import React, { useState } from "react";
import "./ToggleSwitch.css";

function ToggleSwitch() {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn((prev) => !prev);
  };

  return (
    <button
      role="switch"
      aria-checked={isOn}
      onClick={handleToggle}
      className={`toggle-switch ${isOn ? "on" : "off"}`}
    >
      <span className="toggle-thumb" />
      <span className="sr-only">{isOn ? "Switch is On" : "Switch is Off"}</span>
    </button>
  );
}

export default ToggleSwitch;
