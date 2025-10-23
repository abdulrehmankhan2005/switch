import React from "react";
import ToggleSwitch from "./ToggleSwitch";
import "./App.css"; // styling ke liye (neeche banaenge)

function App() {
  return (
    <div className="app-container">
      <h2 className="app-title">Accessible Toggle Switch</h2>
      <ToggleSwitch />
    </div>
  );
}

export default App;
