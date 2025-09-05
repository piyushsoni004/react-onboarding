import React, { useState } from 'react';

const FileUpload = ({ file, setFile }) => (
  <div style={{
    border: '1px dashed #aaa', borderRadius: 6, padding: 20, textAlign: 'center', marginBottom: 8
  }}>
    <input
      type="file"
      onChange={e => setFile(e.target.files[0])}
      style={{ display: 'none' }}
      id="menu-files"
      accept=".pdf,.png,.jpg,.jpeg"
    />
    <label htmlFor="menu-files" style={{ cursor: 'pointer', color: '#0073b1' }}>
      {file ? file.name : 'Upload a file or drag and drop'}
    </label>
    <div style={{ fontSize: 12, color: '#888', marginTop: 5 }}>
      PDF, PNG, JPG, JPEG (MAX. 10MB)
    </div>
  </div>
);

const daysArr = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export default function Step4({ formData, setFormData, nextPage, prevPage }) {
  const [operatingDays, setOperatingDays] = useState(formData.operatingDays || []);
  const [fromTime, setFromTime] = useState(formData.fromTime || '');
  const [toTime, setToTime] = useState(formData.toTime || '');
  const [groupName, setGroupName] = useState(formData.groupName || '');
  const [file, setFile] = useState(formData.file || null);
  const [description, setDescription] = useState(formData.description || '');

  // Day selection handlers
  const toggleDay = day => {
    setOperatingDays(prev =>
      prev.includes(day)
        ? prev.filter(d => d !== day)
        : [...prev, day]
    );
  };
  const selectAllDays = () => setOperatingDays([...daysArr]);
  const selectWeekdays = () => setOperatingDays(daysArr.slice(0, 5));
  const selectWeekend = () => setOperatingDays(daysArr.slice(5));
  const clearDays = () => setOperatingDays([]);

  // Add menu file (not persistent for multiple files, just demo for one)
  const handleAddMenu = () => {
    alert("Menu added: " + groupName + ", File: " + (file && file.name ? file.name : "none") + ", Description: " + description);
    // Clear after adding
    setGroupName('');
    setFile(null);
    setDescription('');
  };

  const handleContinue = () => {
    setFormData({
      ...formData,
      operatingDays,
      fromTime,
      toTime,
      groupName,
      file,
      description,
    });
    nextPage();
  };

  return (
    <div style={{
      width: 650, margin: 'auto', marginTop: 48, padding: 36,
      boxShadow: '0 3px 16px #eee', borderRadius: 16, fontFamily: 'Arial'
    }}>
      {/* Reception Operating Hours */}
      <div style={{ marginBottom: 25 }}>
        <label style={{ fontWeight: 'bold' }}>Reception Operating Hours</label>
        <div style={{ margin: '7px 0 5px 0', fontSize: 13 }}>
          <span style={{ cursor: 'pointer', marginRight: 8 }} onClick={selectAllDays}>All Days</span>
          <span style={{ cursor: 'pointer', marginRight: 8 }} onClick={selectWeekdays}>Weekdays</span>
          <span style={{ cursor: 'pointer', marginRight: 8 }} onClick={selectWeekend}>Weekend</span>
          <span style={{ cursor: 'pointer' }} onClick={clearDays}>Clear</span>
        </div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
          {daysArr.map(day => (
            <button
              key={day}
              onClick={() => toggleDay(day)}
              style={{
                backgroundColor: operatingDays.includes(day) ? '#0073b1' : '#eee',
                color: operatingDays.includes(day) ? '#fff' : '#333',
                border: 'none', borderRadius: 4, padding: '4px 12px', cursor: 'pointer', fontSize: 13
              }}
              type="button"
            >
              {day}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          <div>
            <label style={{ fontSize: 13 }}>From</label><br />
            <input
              type="time"
              value={fromTime}
              onChange={e => setFromTime(e.target.value)}
              style={{ padding: 6, fontSize: 14 }}
            />
          </div>
          <div>
            <label style={{ fontSize: 13 }}>To</label><br />
            <input
              type="time"
              value={toTime}
              onChange={e => setToTime(e.target.value)}
              style={{ padding: 6, fontSize: 14 }}
            />
          </div>
        </div>
      </div>

      {/* Upload Menu */}
      <div style={{ marginBottom: 18 }}>
        <label style={{ fontWeight: 'bold' }}>Upload More Info (for any inquiries)</label>
        <input
          type="text"
          value={groupName}
          onChange={e => setGroupName(e.target.value)}
          placeholder="Info Name"
          style={{ width: '100%', padding: 8, marginTop: 8, fontSize: 16, marginBottom: 6 }}
        />
        <FileUpload file={file} setFile={setFile} />
        <input
          type="text"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Description"
          style={{ width: '100%', padding: 8, fontSize: 16, marginBottom: 6 }}
        />
        <button
          onClick={handleAddMenu}
          style={{
            background: "#191919", color: "#fff", border: "none", borderRadius: 4,
            padding: '6px 16px', marginBottom: 8, fontWeight: 'bold'
          }}
          type="button"
        >
          Add
        </button>
      </div>

      {/* Navigation Buttons */}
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
