import { useState } from "react";
import "./App.css";

function App() {
  const [health, setHealth] = useState(100);
  const [hasWeapon, setHasWeapon] = useState(false);
  const [hasFood, setHasFood] = useState(true);
  const [isZombieNear, setIsZombieNear] = useState(false);

  function takeDamage() {
    setHealth(health - 25);
  }

  function heal() {
    setHealth(health + 25);
  }

  return (
    <div className="app">
      <h1>Zombie Survival Dashboard</h1>

      <section className="card">
        <h2>Status</h2>

        <p>
          Health:{" "}
          <span className={health >= 75 ? "greenText" : "redText"}>
            {health}
          </span>
        </p>

        <p>
          Weapon:{" "}
          <span className={hasWeapon ? "greenText" : "redText"}>
            {hasWeapon ? "Yes" : "No"}
          </span>
        </p>

        <p>
          Food:{" "}
          <span className={hasFood ? "greenText" : "redText"}>
            {hasFood ? "Yes" : "No"}
          </span>
        </p>

        <p>
          Zombie nearby:{" "}
          <span className={isZombieNear ? "redText" : "greenText"}>
            {isZombieNear ? "Yes" : "No"}
          </span>
        </p>
      </section>

      <section className="card">
        <h2>Actions</h2>

        <button onClick={takeDamage}>Take damage</button>
        <button onClick={heal}>Heal</button>

        <button onClick={() => setHasWeapon(!hasWeapon)}>Toggle weapon</button>

        <button onClick={() => setHasFood(!hasFood)}>Toggle food</button>

        <button onClick={() => setIsZombieNear(!isZombieNear)}>
          Toggle zombie
        </button>
      </section>

      <section className="card result">
        <h2>Survival Message</h2>

        {health <= 0 && <p className="danger">Game over!</p>}

        {health > 0 && isZombieNear && hasWeapon && (
          <p className="success">Attack the zombie!</p>
        )}

        {health > 0 && isZombieNear && !hasWeapon && (
          <p className="danger">Run! You have no weapon!</p>
        )}

        {health > 0 && !isZombieNear && (
          <p className="success">You are safe for now.</p>
        )}

        {health > 0 && !hasFood && (
          <p className="warning">Warning: you need food!</p>
        )}
      </section>
    </div>
  );
}

export default App;
