import React, { useState } from 'react';

const countryCodes = [
  { code: 'IN', label: 'IN +91' },
  { code: 'US', label: 'US +1' },
  // Add more as needed
];

export default function Step5({ formData, setFormData, nextPage, prevPage }) {
  const [country, setCountry] = useState(formData.routeCountry || 'IN');
  const [phone, setPhone] = useState(formData.routePhone || '');
  const [description, setDescription] = useState(formData.routeDescription || '');

  // Dummy add handler (demo)
  const handleAdd = () => {
    alert(
      `Forward number added:\nCountry: ${country}\nPhone: ${phone}\nDescription: ${description}`
    );
    setPhone('');
    setDescription('');
  };

  const handleContinue = () => {
    setFormData({
      ...formData,
      routeCountry: country,
      routePhone: phone,
      routeDescription: description,
    });
    nextPage();
  };

  return (
    <div style={{
      width: 650, margin: 'auto', marginTop: 48, padding: 36,
      boxShadow: '0 3px 16px #eee', borderRadius: 16, fontFamily: 'Arial'
    }}>
      <div style={{ marginBottom: 20 }}>
        <p style={{ fontWeight: 'bold', fontSize: 20 }}>Call Routing Setup</p>
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ fontWeight: 'bold' }}>Phone Numbers to Forward Calls To</label>
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <select
            value={country}
            onChange={e => setCountry(e.target.value)}
            style={{ fontSize: 16 }}>
            {countryCodes.map(c =>
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            )}
          </select>
          <input
            type="tel"
            placeholder="Enter phone number"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            style={{ flex: 1, padding: 8, fontSize: 16 }}
          />
        </div>
        <div style={{ fontSize: 12, color: "#888", marginTop: 6 }}>
          Format: +91 xxxx xxxx
        </div>
      </div>
      <div style={{ marginBottom: 16 }}>
        <label>Description</label>
        <input
          type="text"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Description"
          style={{ width: '100%', padding: 8, marginTop: 8, fontSize: 16 }}
        />
        <button
          onClick={handleAdd}
          style={{
            marginTop: 8,
            background: "#191919",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            padding: '6px 16px',
            fontWeight: 'bold'
          }}>
          Add
        </button>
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
          }}>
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
          }}>
          Continue
        </button>
      </div>
    </div>
  );
}
