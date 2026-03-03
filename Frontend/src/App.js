import { useState } from "react";

function App() {
  // State = variables that React watches and re-renders when they change
  const [sepalLength, setSepalLength] = useState("");
  const [sepalWidth, setSepalWidth] = useState("");
  const [petalLength, setPetalLength] = useState("");
  const [petalWidth, setPetalWidth] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // stoping page from reloading
    setLoading(true);

    const response = await fetch("http://localhost:8000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sepal_length: parseFloat(sepalLength),
        sepal_width: parseFloat(sepalWidth),
        petal_length: parseFloat(petalLength),
        petal_width: parseFloat(petalWidth),
      }),
    });
    const data = await response.json();
    setResult(data.predicted_species);
    setLoading(false);
  };
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>💮 Iris Flower Classifier</h1>
      <p>Enter the measurement and see the magic of ML!</p>
      <form onSubmit={handleSubmit}>
        <label>
          Sepal Length (cm): <br />
          <input
            type="number"
            step=".1"
            value={sepalLength}
            onChange={(e) => setSepalLength(e.target.value)}
            required
          />
        </label>
        <br />
        <label>
          Sepal Width (cm): <br />
          <input
            type="number"
            step=".1"
            value={sepalWidth}
            onChange={(e) => setSepalWidth(e.target.value)}
            required
          />
        </label>
        <br />
        <label>
          Petal Length (cm): <br />
          <input
            type="number"
            step=".1"
            value={petalLength}
            onChange={(e) => setPetalLength(e.target.value)}
            required
          />
        </label>
        <br />
        <label>
          Petal Width (cm): <br />
          <input
            type="number"
            step=".1"
            value={petalWidth}
            onChange={(e) => setPetalWidth(e.target.value)}
            required
          />
        </label>
        <br />
        <br />
        <button type="submit" disabled={loading}>
          {loading ? "Predicting..." : "Predict Species"}
        </button>
      </form>
      {result && (
        <h2 style={{ marginTop: "20px", color: "green" }}>
          Predicted Species: {result.toUpperCase()} 🌼
        </h2>
      )}
    </div>
  );
}

export default App;
