
import React from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  const [movies, setMovies] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    const fetchMovies = async () => {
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
        const response = await fetch(url, options);
        if (!response.ok) throw new Error("Failed to fetch movies");
        const data = await response.json();
        setMovies(data || []);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#141414",
        color: "#fff",
        position: "relative",
        padding: "20px",
        overflowX: "hidden",
        overflowY: "auto", 
      }}
    >
      {/*Netflix + Search */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          left: "30px",
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <div
          style={{
            fontSize: "36px",
            fontWeight: "900",
            color: "#b20710",
            fontFamily: "Arial, Helvetica, sans-serif",
            letterSpacing: "1.5px",
            textShadow: "2px 2px 4px rgba(0,0,0,0.8)",
            cursor: "default",
          }}
        >
          NETFLIX
        </div>

        <div
          role="button"
          tabIndex={0}
          onClick={() => navigate("/search")}
          onKeyDown={(e) => (e.key === "Enter" ? navigate("/search") : null)}
          style={{
            fontSize: "18px",
            color: "#e5e5e5",
            cursor: "pointer",
            userSelect: "none",
            transition: "color 0.15s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = "#ffffff")}
          onMouseOut={(e) => (e.currentTarget.style.color = "#e5e5e5")}
        >
          Search
        </div>
      </div>

      {/* Top-right: Profile */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "30px",
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          backgroundColor: "#666",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "bold",
          fontSize: "18px",
          cursor: "pointer",
          color: "#fff",
          userSelect: "none",
        }}
        title="Profile"
        onClick={() => navigate("/profiles")}
      >
        T
      </div>

      {/* Movies Grid  */}
      <div style={{ marginTop: "90px", padding: "0 30px 40px" }}>
        {loading && <div>Loading…</div>}
        {error && <div style={{ color: "red" }}>{error}</div>}

        {!loading && !error && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(8, 160px)", 
              gap: "12px 16px",
              justifyContent: "center",
            }}
          >
            {movies.map((movie) => (
              <div
                key={movie.rank}
                onClick={() => navigate(`/movie/${movie.rank}`)} 
                style={{
                  width: "160px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  cursor: "pointer",
                }}
                title={movie.title}
              >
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
                    maxWidth: "160px",
                    textAlign: "center",
                  }}
                >
                  {movie.title}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
