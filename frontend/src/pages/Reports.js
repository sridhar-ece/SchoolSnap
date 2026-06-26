import React, { useState, useEffect } from 'react';
import './Reports.css';

function Reports() {
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadReport = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/reports', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error('Failed to load report');
        const data = await response.json();
        setReport(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadReport();
  }, []);

  if (!report) return <div className="reports-container"><p>{error || 'Loading...'}</p></div>;

  return (
    <div className="reports-container">
      <h2>System Reports</h2>
      <div className="report-stats">
        <div className="stat-box">
          <h3>Total Orders</h3>
          <p>{report.totalOrders || 0}</p>
        </div>
        <div className="stat-box">
          <h3>Completed Orders</h3>
          <p>{report.completedOrders || 0}</p>
        </div>
        <div className="stat-box">
          <h3>Completion Rate</h3>
          <p>{report.totalOrders ? Math.round((report.completedOrders / report.totalOrders) * 100) : 0}%</p>
        </div>
      </div>
    </div>
  );
}

export default Reports;
