import React, { useState } from "react";
import "./index.css";

function App() {
  const [number, setNumber] = useState(null);
  const [rolling, setRolling] = useState(false);

  const rollDice = () => {
    setRolling(true);

    setTimeout(() => {
      const random = Math.floor(Math.random() * 6) + 1;
      setNumber(random);
      setRolling(false);
    }, 500);
  };

  return (
    <div className="container">
      <h1>🎲 Dice Roller</h1>

      <div className="dice" onClick={rollDice}>
        {rolling ? "🎲" : number ? number : "?"}
      </div>

      <p>
        {number === null
          ? "Click the dice to roll"
          : `You got: ${number}`}
      </p>
    </div>
  );
}

export default App;