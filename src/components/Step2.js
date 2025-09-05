import React, { useState, useEffect } from 'react';

const businessTypes = [
  { id: 'hotels', label: 'Hotels', description: 'Serviced Hotels, Business Hotels, 3 star + Hotels' },
  { id: 'clinics', label: 'Clinics', description: 'Medical Clinics, Dental Clinics, Specialty Clinics' }
];

export default function Step2({ formData, setFormData, nextPage, prevPage }) {
  const [selected, setSelected] = useState(formData.businessType || '');

  useEffect(() => {
    setSelected(formData.businessType || '');
  }, [formData]);

  const handleContinue = () => {
    if (!selected) {
      alert('Please select a business type to continue.');
      return;
    }
    setFormData({ ...formData, businessType: selected });
    nextPage(); // ✅ goes to Step 3
  };

  return (
    <div style={{ width: 650, margin: 'auto', marginTop: 48, padding: 36,
      boxShadow: '0 3px 16px #eee', borderRadius: 16, fontFamily: 'Arial'}}>
      <h2>Hello, I&apos;m AgukenAI.</h2>
      <p style={{ marginBottom: 16, color: '#555' }}>
        I’m an AI Agent helping you handle reception and support calls using GenAI-based phone call automation.
      </p>

      <div style={{ marginBottom: 20, padding: 16, background: '#f7f7f7', borderRadius: 8 }}>
        <strong>Nice to meet you, </strong> {formData.name || 'User'}
      </div>

      <p>Please select the type of business you want to use receptionAI for:</p>

      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
        {businessTypes.map(({ id, label, description }) => (
          <div
            key={id}
            onClick={() => setSelected(id)}
            style={{
              flex: '1 1 45%',
              cursor: 'pointer',
              border: selected === id ? '2px solid #0073b1' : '1px solid #ddd',
              borderRadius: 8,
              padding: 16,
              boxShadow: selected === id ? '0 0 10px #0073b1' : 'none',
              userSelect: 'none'
            }}
          >
            <div style={{ fontWeight: 'bold', marginBottom: 6 }}>{label}</div>
            <div style={{ fontSize: 14, color: '#555' }}>{description}</div>
          </div>
        ))}
      </div>

      {/* ✅ Button Row with Continue on the Right */}
      <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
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
