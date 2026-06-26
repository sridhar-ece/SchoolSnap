import React, { useState, useEffect } from 'react';
import { getSchools } from '../services/schoolService';
import './Schools.css';

function Schools() {
  const [schools, setSchools] = useState([]);
  const [error, setError] = useState('');
  const [newSchool, setNewSchool] = useState({ name: '', address: '', contact: '' });

  useEffect(() => {
    const loadSchools = async () => {
      try {
        const data = await getSchools();
        setSchools(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadSchools();
  }, []);

  const handleAddSchool = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/schools', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newSchool),
      });

      if (!response.ok) throw new Error('Failed to add school');
      const data = await response.json();
      setSchools([...schools, data]);
      setNewSchool({ name: '', address: '', contact: '' });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="schools-container">
      <h2>Schools</h2>
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleAddSchool} className="school-form">
        <input
          type="text"
          placeholder="School Name"
          value={newSchool.name}
          onChange={(e) => setNewSchool({ ...newSchool, name: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Address"
          value={newSchool.address}
          onChange={(e) => setNewSchool({ ...newSchool, address: e.target.value })}
        />
        <input
          type="text"
          placeholder="Contact"
          value={newSchool.contact}
          onChange={(e) => setNewSchool({ ...newSchool, contact: e.target.value })}
        />
        <button type="submit">Add School</button>
      </form>

      <table className="schools-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Contact</th>
          </tr>
        </thead>
        <tbody>
          {schools.map((school) => (
            <tr key={school._id}>
              <td>{school.name}</td>
              <td>{school.address || 'N/A'}</td>
              <td>{school.contact || 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Schools;
