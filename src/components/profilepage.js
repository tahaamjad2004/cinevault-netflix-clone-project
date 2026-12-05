import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const navigate = useNavigate();

  const goNext = () => { navigate("/home"); 
  };

  const profileTileBase = {
    width: "160px",
    height: "160px",
    backgroundColor: "#2f2f2f",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "88px",
    fontWeight: 800,
    color: "#ffffff",
    cursor: "pointer",
    boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
    border: "2px solid transparent",
    transition: "border 0.15s ease",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#141414",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        padding: "40px 16px",
      }}
    >
      {/* Heading */}
      <h1
        style={{
          fontSize: "56px",
          fontWeight: 700,
          marginBottom: "40px",
          textAlign: "center",
        }}
      >
        Who&apos;s watching?
      </h1>

      {/* Profiles */}
      <div
        style={{
          display: "flex",
          gap: "48px",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "40px",
          flexWrap: "wrap",
        }}
      >
        {/* Taha Profile */}
        <div style={{ textAlign: "center" }}>
          <div
            role="button"
            tabIndex={0}
            onClick={goNext}
            style={profileTileBase}
            onMouseOver={(e) => (e.currentTarget.style.border = "2px solid #ffffff")}
            onMouseOut={(e) => (e.currentTarget.style.border = "2px solid transparent")}
          >
            T
          </div>
          <div style={{ marginTop: "14px", color: "#b3b3b3", fontSize: "18px" }}>
            Taha
          </div>
        </div>

        {/* Add Profile */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: "140px",
              fontWeight: 700,
              color: "#ffffff",
              cursor: "pointer",
              transition: "color 0.15s ease",
              lineHeight: "160px",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "#b3b3b3")}
            onMouseOut={(e) => (e.currentTarget.style.color = "#ffffff")}
          >
            +
          </div>
          <div style={{ marginTop: "14px", color: "#b3b3b3", fontSize: "18px" }}>
            Add Profile
          </div>
        </div>
      </div>

      {/* Manage Profiles Button */}
      <button
        type="button"
        style={{
          padding: "12px 24px",
          background: "transparent",
          color: "#b3b3b3",
          border: "1px solid #6d6d6d",
          borderRadius: "4px",
          fontSize: "18px",
          cursor: "pointer",
          transition: "border 0.15s ease, color 0.15s ease",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.border = "1px solid #ffffff";
          e.currentTarget.style.color = "#ffffff";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.border = "1px solid #6d6d6d";
          e.currentTarget.style.color = "#b3b3b3";
        }}
      >
        Manage Profiles
      </button>
    </div>
  );
}
