// src/components/UrlShortener.jsx
import React, { useState } from 'react';
import logger from '../logger';

function UrlShortener() {
  const [userInput, setUserInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    logger("User submitted URL", userInput);  // 🔍 Logging here

    // Here you'd typically call an API to shorten the URL
    // Example:
    // axios.post("/api/shorten", { url: userInput }).then(...)
  };

  return (
    <div>
      <h1>URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Enter long URL"
        />
        <button type="submit">Shorten</button>
      </form>
    </div>
  );
}

export default UrlShortener;