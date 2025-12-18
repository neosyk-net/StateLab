import { useState } from "react";

export default function StateLab() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  const [showMessage, setShowMessage] = useState(true);
  const [transform, setTransform] = useState("SUPA");
  const [mood, setMood] = useState("Calm");
  const [counter, setCounter] = useState(0);
  const [scoreA, setScoreA] = useState(0)
  const [scoreB, setScoreB] = useState(0)

  return (
    <div style={{ padding: 32, fontFamily: "sans-serif" }}>
      <h1>StateLab 🧪</h1>
      <p>Learning useState step by step</p>

      <h2>Counter</h2>
      <p style={{ fontSize: 24 }}>Count: {count}</p>

      <div style={{ display: "flex", gap: 12 }}>
        <button onClick={() => setCount(count - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>

      <h2 style={{ paddingTop: 16 }}>Text Mirror</h2>

      <input
        type="text"
        placeholder="text here ..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p style={{ fontSize: 20 }}>You Typed: {text}</p>

      <h2 style={{ paddingTop: 16 }}>Toggle Message</h2>

      <button onClick={() => setShowMessage(!showMessage)}>
        {showMessage ? "Hide Message" : "Show Message"}
      </button>

      {showMessage && (
        <p style={{ fontSize: 20 }}>
            Viola!
        </p>
      )}
      <h2 style={{ paddingTop: 16, fontSize: 26}}>Transform</h2>

      <p>{transform}</p>

      <button onClick={() => setTransform(transform === "SUPA" ? "SYK" : "SUPA")}>+++</button>

      <h2 style={{ fontSize: 24 }}>Mood</h2>

      <p>{ mood }</p>

      <button onClick={() => setMood(mood === "Calm" ? "Syk'd" : "Calm")}>000</button>

      <h2 style={{ fontSize: 24 }}>Increments of 5</h2>

      <p>Step: {counter}</p>

      <button onClick={() => setCounter(counter + 5)}>+</button>
      <button onClick={() => setCounter(counter - 5)}>-</button>
      <button onClick={() => setCounter(0)}>Reset</button>

      <h2 style={{ fontSize: 24 }}>Team A & B</h2>

      <p>Team A: {scoreA}</p>
      <p>Team B: {scoreB}</p>

      <button onClick={() => setScoreA(scoreA + 1)}>A</button>
      <button onClick={() => setScoreB(scoreB + 1)}>B</button>
      <button onClick={() => {
          setScoreA(0);
          setScoreB(0); }}>Reset</button>

       

    </div>
  );
}
