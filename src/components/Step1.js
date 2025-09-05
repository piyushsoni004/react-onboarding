import React, { useState } from 'react';

export default function Step1({ formData, setFormData, nextPage }) {
  const [country, setCountry] = useState(formData.country || 'IN');
  const [phone, setPhone] = useState(formData.phone || '');
  const [name, setName] = useState(formData.name || '');
  const [errors, setErrors] = useState({});

  // ✅ Validation
  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (!validate()) return;
    setFormData({ ...formData, country, phone, name });
    nextPage();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', background: '#fff' }}>
      <div style={{ width: 420, marginTop: 60, padding: 36, boxShadow: '0 3px 16px #eee', borderRadius: 16 }}>
        <h2>Hello, I'm AgukenAI.</h2>
        <p>I’m an AI Agent helping you handle reception and support calls using GenAI-based phone call automation.</p>

        {/* Name Field */}
        <label>
          Nice to meet you, I’m <br />
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter your name"
            style={{ width: '100%', padding: 8, marginTop: 8, marginBottom: 5, fontSize: 16 }}
          />
          {errors.name && <div style={{ color: 'red', fontSize: 12 }}>{errors.name}</div>}
        </label>

        {/* Phone Field */}
        <div style={{ marginBottom: 12 }}>
          <div>You can reach out at</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <select value={country} onChange={e => setCountry(e.target.value)} style={{ fontSize: 16 }}>
              <option value="IN">IN +91</option>
              <option value="US">US +1</option>
            </select>
            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={e => {
                // ✅ Allow only digits and max 10 chars
                const val = e.target.value;
                if (/^\d*$/.test(val) && val.length <= 10) {
                  setPhone(val);
                }
              }}
              style={{ flex: 1, padding: 8, fontSize: 16 }}
            />
          </div>
          {errors.phone && <div style={{ color: 'red', fontSize: 12 }}>{errors.phone}</div>}
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          style={{
            marginTop: 16,
            width: '100%',
            background: "#0073b1",
            color: "#fff",
            border: "none",
            padding: 10,
            borderRadius: 6,
            fontWeight: "bold",
            fontSize: 16,
            cursor: "pointer"
          }}
        >
          Continue
        </button>

        <div style={{ fontSize: 12, color: "#888", marginTop: 16, textAlign: "center" }}>
          Created by Piyush Soni
        </div>
      </div>
    </div>
  );
}