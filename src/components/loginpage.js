
import React from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  const handleSignIn = () => navigate("/profiles");

  return (
    <div
      style={{
        backgroundImage: "url('/netflix.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Netflix text */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          left: "30px",
          fontSize: "36px",
          fontWeight: "900",
          color: "#b20710",
          fontFamily: "Arial, Helvetica, sans-serif",
          letterSpacing: "1.5px",
          textShadow: "2px 2px 4px rgba(0,0,0,0.8)",
        }}
      >
        NETFLIX
      </div>

      {/* Signin form */}
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.75)",
          padding: "60px",
          borderRadius: "8px",
          display: "flex",
          flexDirection: "column",
          width: "300px",
        }}
      >
        <h1 style={{ color: "white", marginBottom: "20px", textAlign: "center" }}>
          Sign In
        </h1>
        <input
          type="email"
          placeholder="Email"
          style={{
            padding: "10px",
            marginBottom: "10px",
            border: "none",
            borderRadius: "4px",
            backgroundColor: "rgba(51,51,51,0.9)",
            color: "white",
            outline: "none",
          }}
        />
        <input
          type="password"
          placeholder="Password"
          style={{
            padding: "10px",
            marginBottom: "20px",
            border: "none",
            borderRadius: "4px",
            backgroundColor: "rgba(51,51,51,0.9)",
            color: "white",
            outline: "none",
          }}
        />
        <style>{`input::placeholder { color: #b3b3b3; }`}</style>

        <button
          onClick={handleSignIn}
          style={{
            padding: "10px",
            backgroundColor: "#e50914",
            color: "white",
            border: "none",
            borderRadius: "4px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Sign In
        </button>
      </div>
    </div>
  );
}
