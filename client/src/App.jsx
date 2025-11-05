// src/App.jsx
import { useState } from "react";
import "./App.css";
import Weather from "./components/Weather";
import Converter from "./components/Converter";
import Quote from "./components/Quote";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={`app-container ${dark ? "dark" : ""}`}>
      <header className="header">
        <div className="sparkle-bg"></div>
        <div className="header-content">
          <h1>InfoHub Dashboard 🌐 </h1>
          <p className="tagline">
            All tools — Weather, Converter, and Motivation in One Place
          </p>
        </div>
        <button 
          className="toggle-btn" 
          onClick={() => setDark(!dark)}
          aria-label="Toggle dark mode"        
       >
          <span className="toggle-icon">{dark ? "☀️" : "🌙"}</span>
        </button>
      </header>

      <main className="content">
        <div className="cards">
          <Weather />
          <Converter />
          <Quote />
        </div>
      </main>

      <footer className="footer">
        <p>
          Made by <strong>Nandi Vardhan Reddy Ekaashi</strong> | 2025
        </p>
      </footer>
    </div>
  );
}

export default App;
