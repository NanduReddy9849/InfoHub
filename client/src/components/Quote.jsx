import { useState } from "react";
import axios from "axios";

export default function Quote() {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(false);

  const getQuote = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_BASE}/api/quote`);
      setQuote(res.data.quote);
    } catch {
      setQuote("Could not fetch quote. Try again later.");
    }
    setLoading(false);
  };

  return (
    <div className="card">
      <h2>💬 Motivational Quote</h2>
      <button onClick={getQuote} disabled={loading}>
        {loading ? "Loading..." : "Get Quote"}
      </button>
      {quote && (
        <p
          style={{
            marginTop: "1rem",
            fontStyle: "italic",
            color: "#444",
            lineHeight: "1.5",
          }}
        >
          “{quote}”
        </p>
      )}
    </div>
  );
}
