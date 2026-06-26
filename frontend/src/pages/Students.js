import React, { useState, useEffect } from 'react';
import { getStudents } from '../services/studentService';
import './Students.css';

function Students() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const data = await getStudents(search);
        setStudents(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadStudents();
  }, [search]);

  return (
    <div className="students-container">
      <h2>Students</h2>
      {error && <div className="error-message">{error}</div>}

      <input
        type="text"
        placeholder="Search students by name, class or school"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>School</th>
            <th>Class</th>
            <th>QR Code</th>
            <th>Payment</th>
            <th>Photo Number</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.school?.name || 'N/A'}</td>
              <td>{student.className || 'N/A'}</td>
              <td>{student.qrCode || 'N/A'}</td>
              <td>{student.paymentStatus || 'N/A'}</td>
              <td>{student.photoNumber || 'Not assigned'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Students;
