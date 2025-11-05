import { useState } from "react";
import axios from "axios";

export default function Converter() {
  const [amount, setAmount] = useState("");
  const [to, setTo] = useState("USD");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const convert = async () => {
    if (!amount) {
      setError("Enter amount in INR.");
      return;
    }
    setError("");
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_BASE}/api/convert`, {
        params: { from: "INR", to, amount },
      });
      setResult(res.data);
    } catch {
      setError("Conversion failed. Check backend.");
      setResult(null);
    }
  };

  return (
    <div className="card">
      <h2>💱 Currency Converter</h2>
      <input
        type="number"
        placeholder="Amount in INR"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={to} onChange={(e) => setTo(e.target.value)}>
        <option value="USD">USD ($)</option>
        <option value="EUR">EUR (€)</option>
      </select>
      <button onClick={convert}>Convert</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {result && (
        <p style={{ marginTop: "1rem", fontSize: "1.2rem" }}>
          {result.amount} {result.from} ={" "}
          <strong>{result.result.toFixed(2)} {result.to}</strong>
        </p>
      )}
    </div>
  );
}
