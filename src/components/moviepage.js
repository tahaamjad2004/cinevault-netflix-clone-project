
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function MoviePage() {
  const { rank } = useParams(); 
  const navigate = useNavigate();

  const [movie, setMovie] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    const fetchOne = async () => {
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
        const res = await fetch(url, options);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        const found = (data || []).find((m) => String(m.rank) === String(rank));
        if (!found) throw new Error("Movie not found");
        setMovie(found);
      } catch (e) {
        setError(e.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchOne();
  }, [rank]);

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
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            fontSize: 36,
            fontWeight: 900,
            color: "#b20710",
            fontFamily: "Arial, Helvetica, sans-serif",
            letterSpacing: "1.5px",
          }}
        >
          NETFLIX
        </div>
        <div
          onClick={() => navigate("/home")}
          style={{ marginLeft: "auto", cursor: "pointer", color: "#e5e5e5" }}
          title="Back to Home"
        >
          Home
        </div>
      </div>

      {loading && <div style={{ marginTop: 24 }}>Loading…</div>}
      {error && <div style={{ marginTop: 24, color: "#ff6b6b" }}>{error}</div>}

      {movie && (
        <div
          style={{
            marginTop: 24,
            display: "grid",
            gridTemplateColumns: "280px 1fr",
            gap: 24,
            alignItems: "start",
          }}
        >
          {/* Poster */}
          <div
            style={{
              width: 280,
              height: 420,
              borderRadius: 8,
              background: "#222",
              backgroundImage: movie.image ? `url(${movie.image})` : "none",
              backgroundSize: "cover",
              backgroundPosition: "center",
              boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
            }}
          />

          {/* Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontSize: 28, fontWeight: 800 }}>
              {movie.title}{" "}
              <span style={{ opacity: 0.7, fontWeight: 600 }}>
                ({movie.year})
              </span>
            </div>
            <div style={{ opacity: 0.85 }}>
              Rank: #{movie.rank}
              {movie.rating ? ` • IMDb ${movie.rating}` : ""}
              {movie.director ? ` • Dir. ${movie.director}` : ""}
            </div>
            {Array.isArray(movie.genre) && movie.genre.length > 0 && (
              <div style={{ opacity: 0.85 }}>Genres: {movie.genre.join(", ")}</div>
            )}
            {movie.description && (
              <div style={{ lineHeight: 1.5, color: "#ddd" }}>
                {movie.description}
              </div>
            )}

            <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
              <button
                onClick={() => navigate(-1)}
                style={{
                  padding: "10px 16px",
                  background: "#2b2b2b",
                  color: "#fff",
                  border: "1px solid #444",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                ← Back
              </button>
              <button
                onClick={() => navigate("/home")}
                style={{
                  padding: "10px 16px",
                  background: "#e50914",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                Go to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
