import React, { useState } from 'react';

const hotelSizes = [
  "Small (under 50 rooms)",
  "Medium (50-150 rooms)",
  "Large (150+ rooms)"
];

export default function Step3({ formData, setFormData, nextPage, prevPage }) {
  const [hotelName, setHotelName] = useState(formData.hotelName || '');
  const [hotelSize, setHotelSize] = useState(formData.hotelSize || '');
  const [hotelLocation, setHotelLocation] = useState(formData.hotelLocation || '');

  const handleContinue = () => {
    setFormData({
      ...formData,
      hotelName,
      hotelSize,
      hotelLocation,
    });
    nextPage();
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
      <div style={{ margin: '20px 0' }}>
        <strong>Let's start with general details about your hotel</strong>
      </div>
      <div style={{ marginBottom: 16 }}>
        <label>Name of the Organization</label>
        <input
          type="text"
          value={hotelName}
          onChange={e => setHotelName(e.target.value)}
          placeholder="Enter organization name"
          style={{ width: '100%', padding: 8, marginTop: 8, fontSize: 16 }}
        />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label>Size of the Organization</label>
        <select
          value={hotelSize}
          onChange={e => setHotelSize(e.target.value)}
          style={{ width: '100%', padding: 8, marginTop: 8, fontSize: 16 }}
        >
          <option value="">Select size</option>
          {hotelSizes.map(size => (
            <option key={size} value={size}>{size}</option>
          ))}
        </select>
      </div>
      <div style={{ marginBottom: 16 }}>
        <label>Location of the Organization</label>
        <input
          type="text"
          value={hotelLocation}
          onChange={e => setHotelLocation(e.target.value)}
          placeholder="Enter organization location"
          style={{ width: '100%', padding: 8, marginTop: 8, fontSize: 16 }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20 }}>
        <button
          onClick={prevPage}
          style={{
            padding: '10px 20px',
            background: 'transparent',
            border: '1px solid #aaa',
            borderRadius: 6,
            cursor: 'pointer'
          }}
        >
          Back
        </button>
        <button
          onClick={handleContinue}
          style={{
            padding: '10px 20px',
            backgroundColor: '#0073b1',
            color: 'white',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer'
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
