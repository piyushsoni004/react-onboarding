import React, { useState } from 'react';

export default function Step6({ formData, setShowDashboard }) {
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = () => {
    setShowPopup(true);
  };

  return (
    <div style={{
      width: 650, margin: 'auto', marginTop: 48, padding: 36,
      boxShadow: '0 3px 16px #eee', borderRadius: 16, fontFamily: 'Arial'
    }}>
      <h2>Hello, I'm AgukenAI.</h2>
      <div style={{ marginBottom: 12 }}>
        I’m an AI Agent helping you handle reception and support calls using GenAI-based phone call automation.
      </div>

      <div style={{
        margin: '24px 0 0 0',
        padding: 20,
        background: "#f3f3f3",
        borderRadius: 10,
        textAlign: "center",
      }}>
        <strong style={{ fontSize: 22, color: "#222" }}>Setup Complete!</strong>
        <p style={{ marginTop: 18, fontSize: 16, color: "#444" }}>
          Your organization is now configured for AI voice receptionist and support.<br />
          I’ll use this data to assist your clients with bookings, inquiries, and more.
        </p>
        <p style={{ marginTop: 14, fontSize: 15, color: "#888" }}>
          You can always update your information or settings.
        </p>

        <button
          style={{
            marginTop: 24,
            padding: '10px 36px',
            backgroundColor: "#0073b1",
            color: "#fff",
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: 16,
            fontWeight: "bold"
          }}
          onClick={handleSubmit}
        >
          Submit & Show Data
        </button>
      </div>

      {/* ✅ Popup Modal */}
      {showPopup && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000
        }}>
          <div style={{
            background: "#fff",
            padding: 30,
            borderRadius: 10,
            width: "500px",
            maxHeight: "80vh",
            overflowY: "auto"
          }}>
            <h3 style={{ marginBottom: 16, color: "#0073b1" }}>📋 Review Your Data</h3>

            <div style={{ textAlign: "left", lineHeight: "1.6" }}>
              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>Phone:</strong> {formData.phone}</p>
              <p><strong>Country:</strong> {formData.country}</p>
              <p><strong>Business Type:</strong> {formData.businessType}</p>
              <p><strong>Operating Days:</strong> {formData.operatingDays?.join(', ')}</p>
              <p><strong>From Time:</strong> {formData.fromTime}</p>
              <p><strong>To Time:</strong> {formData.toTime}</p>
              <p><strong>Menu Group Name:</strong> {formData.groupName}</p>
              <p><strong>Description:</strong> {formData.description}</p>
              <p><strong>Uploaded File:</strong> {formData.file?.name || "None"}</p>
            </div>

            <div style={{ marginTop: 20, textAlign: "right" }}>
              <button
                style={{
                  padding: '8px 20px', marginRight: 10,
                  background: 'transparent', border: '1px solid #aaa',
                  borderRadius: 6, cursor: 'pointer'
                }}
                onClick={() => setShowPopup(false)}
              >
                Close
              </button>
              <button
                style={{
                  padding: '8px 20px',
                  backgroundColor: '#0073b1',
                  color: 'white', border: 'none',
                  borderRadius: 6, cursor: 'pointer'
                }}
                onClick={() => {
                  setShowPopup(false);
                  setShowDashboard(true);
                }}
              >
                Confirm & Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
