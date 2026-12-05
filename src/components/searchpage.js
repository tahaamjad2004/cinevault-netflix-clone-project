
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!query.trim()) return;
    const url = "https://imdb-top-100-movies.p.rapidapi.com/";
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "25502999b4mshc8e1bf2dcd3405ep16b56ajsnc2c3f52d9bee",
        "x-rapidapi-host": "imdb-top-100-movies.p.rapidapi.com",
      },
    };

    try {
      setLoading(true);
      setError("");
      const res = await fetch(url, options);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      const filtered = (data || []).filter((m) =>
        (m.title || "").toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } catch (e) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#141414",
        color: "#fff",
        padding: "20px 30px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          marginBottom: "16px",
        }}
      >
        <div
          style={{
            fontSize: "36px",
            fontWeight: "900",
            color: "#b20710",
            fontFamily: "Arial, Helvetica, sans-serif",
            letterSpacing: "1.5px",
          }}
        >
          NETFLIX
        </div>
        <div style={{ fontSize: "20px", color: "#e5e5e5" }}>Search</div>
        <div
          onClick={() => navigate("/home")}
          style={{
            marginLeft: "auto",
            cursor: "pointer",
            color: "#e5e5e5",
            transition: "color 0.15s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = "#ffffff")}
          onMouseOut={(e) => (e.currentTarget.style.color = "#e5e5e5")}
          title="Back to Home"
        >
          Home
        </div>
      </div>

      {/* Search controls */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "4px",
            border: "none",
            outline: "none",
            background: "#2b2b2b",
            color: "#fff",
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: "10px 18px",
            backgroundColor: "#e50914",
            border: "none",
            borderRadius: "4px",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {loading && <div>Loading…</div>}
      {error && <div style={{ color: "#ff6b6b" }}>{error}</div>}

      {/* Results grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 160px)",
          gap: "12px 16px",
          justifyContent: "center",
        }}
      >
        {results.map((movie) => (
          <div key={movie.rank} style={{ width: "160px" }}>
            <div
              style={{
                width: "160px",
                height: "240px",
                borderRadius: "6px",
                background: "#222",
                backgroundImage: movie.image ? `url(${movie.image})` : "none",
                backgroundSize: "cover",
                backgroundPosition: "center",
                boxShadow: "0 6px 16px rgba(0,0,0,0.6)",
              }}
            />
            <div
              style={{
                fontSize: "14px",
                color: "#ddd",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                textAlign: "center",
                marginTop: "6px",
              }}
              title={movie.title}
            >
              {movie.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
