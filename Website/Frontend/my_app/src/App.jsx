import React, { useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLeetCodeSelected, setIsLeetCodeSelected] = useState(true);
  const [isCodeForcesSelected, setIsCodeForcesSelected] = useState(false);
  const [isCodeChefSelected, setIsCodeChefSelected] = useState(false);

  const logos = {
    leetcode: "https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png",
    codeforces: "https://cdn.iconscout.com/icon/free/png-256/free-code-forces-3628695-3029920.png",
    codechef: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/codechef.svg"
  };

  const handleInputChange = (e) => setQuery(e.target.value);

  const handleSearch = async () => {
    if (!query) return;
    setResponse(null);
    setIsLoading(true);

    try {
      const data = await fetch(
        "https://coding-search-service.onrender.com/api/search",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query }),
        }
      );
      const outputList = await data.json();
      setResponse(outputList);
      setIsLoading(false);
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  const filterSearchResults = () => {
    if (!response || !response.results) return [];
    return response.results.filter((value) => {
      const [link] = value.split("*");
      if (
        (isLeetCodeSelected && link.includes("leetcode")) ||
        (isCodeForcesSelected && link.includes("codeforces")) ||
        (isCodeChefSelected && link.includes("codechef"))
      ) {
        return true;
      }
      return false;
    });
  };

  const searchResults = filterSearchResults();

  return (
    <div className="App">
      {/* Dynamic background lights */}
      <div className="light-blob blob-orange"></div>
      <div className="light-blob blob-blue"></div>

      <div className="main-wrapper">
        <header className="hero-header">
          <div className="typing-box">
            <h1 className="typing-text">CODE SEARCH</h1>
          </div>
          <p className="tagline">The bridge between you and your next AC</p>
          
          <div className="icon-row">
            <div className="floating-icon lc">
              <img src={logos.leetcode} alt="LC" />
            </div>
            <div className="floating-icon cf">
              <img src={logos.codeforces} alt="CF" />
            </div>
            <div className="floating-icon cc">
              <img src={logos.codechef} alt="CC" />
            </div>
          </div>
        </header>

        <section className="main-card-ui">
          <div className="input-box-area">
            <input
              placeholder="Search for problems, tags, or concepts..."
              className="glass-input"
              type="text"
              value={query}
              onChange={handleInputChange}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button 
              className={`search-trigger ${isLoading ? 'parrot-mode' : ''}`} 
              onClick={handleSearch}
            >
              {isLoading ? "Finding..." : "Search"}
            </button>
          </div>

          <div className="filter-shelf">
            <div className="pill-container">
              <label className={`filter-pill ${isLeetCodeSelected ? "on" : ""}`}>
                <input type="checkbox" checked={isLeetCodeSelected} onChange={() => setIsLeetCodeSelected(!isLeetCodeSelected)} />
                LeetCode
              </label>
              <label className={`filter-pill ${isCodeForcesSelected ? "on" : ""}`}>
                <input type="checkbox" checked={isCodeForcesSelected} onChange={() => setIsCodeForcesSelected(!isCodeForcesSelected)} />
                CodeForces
              </label>
              <label className={`filter-pill ${isCodeChefSelected ? "on" : ""}`}>
                <input type="checkbox" checked={isCodeChefSelected} onChange={() => setIsCodeChefSelected(!isCodeChefSelected)} />
                CodeChef
              </label>
            </div>
            <div className="counter-pill">
              Found {searchResults.length} Results
            </div>
          </div>
        </section>

        <main className="display-results">
          {isLoading ? (
            <div className="loading-card">
              <div className="loader-circle"></div>
              <h2>Finding Best Questions...</h2>
              <p>Curating problems for your coding session</p>
            </div>
          ) : (
            response && (
              <div className="results-grid">
                {searchResults.map((value, index) => (
                  <div key={index} className="problem-link-card">
                    <a href={value.split("*")[0]} target="_blank" rel="noopener noreferrer">
                      <span className="title-text">{value.split("*")[1]}</span>
                      <div className="solve-chip">Solve Now</div>
                    </a>
                  </div>
                ))}
              </div>
            )
          )}
        </main>
      </div>
    </div>
  );
}

export default App;