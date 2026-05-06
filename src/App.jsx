import { useEffect, useState } from "react";
import QuoteCard from "./QuoteCard";
import "./App.css";

function App() {
  const [Quote, setquote] = useState({});
  const [error, setError] = useState("");

  async function fetchData() {
    setError("");

    try {
      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/quotes/quote/random",
      );
      if (!res.ok) {
        throw new Error(`${res.status} ${res.statusText}`);
      }

      const data = await res.json();
      setquote(data.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load a Quote right now. Please try again.");
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Random Quote</h1>
        <p>Enjoy a new Quote every time you refresh the card.</p>
      </header>

      <main className="app-content">
        {error && <div className="error">{error}</div>}
        <QuoteCard quote={Quote} onRefresh={fetchData} />
      </main>
    </div>
  );
}

export default App;
