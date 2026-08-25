import { useState } from "react";
import "./Math.css";

export default function Math() {
  const [name, setName] = useState("");
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(0);
  const [count, setCount] = useState(0);

  function greet() {
    if (name === "") {
      alert("Please Enter Your Name");
    } else {
      alert("Welcome " + name);
    }
  }

  function add() {
    setResult(Number(num1) + Number(num2));
  }

  function subtract() {
    setResult(Number(num1) - Number(num2));
  }

  function multiply() {
    setResult(Number(num1) * Number(num2));
  }

  function divide() {
    if (Number(num2) === 0) {
      alert("Cannot divide by zero");
      return;
    }
    setResult(Number(num1) / Number(num2));
  }

  function modulus() {
    setResult(Number(num1) % Number(num2));
  }

  function square() {
    setResult(Number(num1) * Number(num1));
  }

  function cube() {
    setResult(Number(num1) * Number(num1) * Number(num1));
  }

  function incrementCounter() {
    setCount(count + 1);
  }

  function decrementCounter() {
    setCount(count - 1);
  }

  function reset() {
    setNum1("");
    setNum2("");
    setResult(0);
    setCount(0);
  }

  return (
    <div className="math-container">
      <h1>Basic Mathematics</h1>

      <label>Name</label>
      <input
        type="text"
        placeholder="Enter Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={greet}>Greet</button>

      <h2>{name}</h2>

      <label>First Number</label>
      <input
        type="number"
        placeholder="Enter First Number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <label>Second Number</label>
      <input
        type="number"
        placeholder="Enter Second Number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div className="btn-group">
        <button onClick={add}>Addition (+)</button>

        <button onClick={subtract}>Subtraction (-)</button>

        <button onClick={multiply}>Multiply (×)</button>

        <button onClick={divide}>Divide (÷)</button>

        <button onClick={modulus}>Modulus (%)</button>

        <button onClick={square}>Square</button>

        <button onClick={cube}>Cube</button>

        <button onClick={reset}>Reset</button>
      </div>

      <h2>Result : {result}</h2>

      <div className="counter">
        <button onClick={incrementCounter}>+</button>

        <h1>{count}</h1>

        <button onClick={decrementCounter}>-</button>
      </div>

      <div className="formula-box">
        <h3>Basic Math Formulas</h3>

        <p>Addition : a + b</p>

        <p>Subtraction : a - b</p>

        <p>Multiplication : a × b</p>

        <p>Division : a ÷ b</p>

        <p>Modulus : a % b</p>

        <p>Square : a²</p>

        <p>Cube : a³</p>
      </div>
    </div>
  );
}
