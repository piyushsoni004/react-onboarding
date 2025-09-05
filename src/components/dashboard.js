import React from 'react';

export default function Dashboard({ formData }) {
  return (
    <div style={{
      maxWidth: 800,
      margin: "40px auto",
      padding: "30px",
      borderRadius: "12px",
      boxShadow: "0 4px 18px rgba(0,0,0,0.1)",
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#fff"
    }}>
      <h1 style={{ color: "#0073b1", marginBottom: 20 }}>Welcome to Your Dashboard</h1>
      <p style={{ marginBottom: 30, color: "#555" }}>
        Below is a summary of the information you provided during setup:
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        {Object.entries(formData).map(([key, value]) => (
          <div
            key={key}
            style={{
              background: "#f9f9f9",
              padding: "16px",
              borderRadius: "8px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
            }}
          >
            <strong style={{ textTransform: "capitalize", color: "#333" }}>
              {key.replace(/([A-Z])/g, " $1")}:
            </strong>
            <div style={{ marginTop: 6, color: "#555" }}>
              {Array.isArray(value) ? value.join(", ") : value || "Not provided"}
            </div>
          </div>
        ))}
      </div>

      <button
        style={{
          marginTop: 40,
          padding: "12px 28px",
          backgroundColor: "#0073b1",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold"
        }}
        onClick={() => window.location.reload()} // simple reset (reloads the form)
      >
        Restart Onboarding
      </button>
    </div>
  );
}
