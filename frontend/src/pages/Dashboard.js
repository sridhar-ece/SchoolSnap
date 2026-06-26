import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getOrders } from "../services/orderService";
import { getSchools } from "../services/schoolService";
import { getStudents } from "../services/studentService";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [schoolsCount, setSchoolsCount] = useState(0);
  const [studentsCount, setStudentsCount] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  const [schoolsSparkline, setSchoolsSparkline] = useState([0, 0, 0, 0, 0, 0]);
  const [studentsSparkline, setStudentsSparkline] = useState([0, 0, 0, 0, 0, 0]);
  const [orderSparkline, setOrderSparkline] = useState([0, 0, 0, 0, 0, 0]);
  const [revenueSparkline, setRevenueSparkline] = useState([0, 0, 0, 0, 0, 0]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const stats = [
    {
      label: "Schools & Colleges",
      value: schoolsCount.toLocaleString('en-IN'),
      change: "Active partner campuses",
      color: "indigo",
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
      ),
      sparkline: schoolsSparkline
    },
    {
      label: "Total Students",
      value: studentsCount.toLocaleString('en-IN'),
      change: "Registered student profiles",
      color: "violet",
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
      ),
      sparkline: studentsSparkline
    },
    {
      label: "Total Orders",
      value: totalOrders.toLocaleString('en-IN'),
      change: "Live order sync",
      color: "pink",
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
      ),
      sparkline: orderSparkline
    },
    {
      label: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString('en-IN')}`,
      change: "Target tracking live",
      color: "blue",
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      ),
      sparkline: revenueSparkline
    }
  ];

  const actions = [
    {
      title: "Add School/College",
      desc: "Register a new partner institution",
      path: "/admin",
      color: "indigo",
      icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
    },
    {
      title: "Add Photo Day",
      desc: "Schedule a session or date",
      path: "/admin",
      color: "violet",
      icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
    },
    {
      title: "Upload Photos",
      desc: "Upload edited student portraits",
      path: "/upload",
      color: "pink",
      icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
    },
    {
      title: "Generate Report",
      desc: "Download sales & order reports",
      path: "/admin",
      color: "blue",
      icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
    }
  ];

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [ordersData, schoolsData, studentsData] = await Promise.all([
          getOrders(""),
          getSchools(),
          getStudents("")
        ]);

        const sorted = ordersData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setRecentOrders(sorted.slice(0, 4));

        // Calculate dynamic totals
        setSchoolsCount(schoolsData.length);
        setStudentsCount(studentsData.length);
        setTotalOrders(ordersData.length);
        
        const revenue = ordersData
          .filter(ord => ord.paymentStatus === 'paid')
          .reduce((sum, ord) => sum + (ord.total || 0), 0);
        setTotalRevenue(revenue);

        // Helper for cumulative sparklines
        const getCumulativeHistory = (items, valueExtractor = () => 1) => {
          if (!items || items.length === 0) return [0, 0, 0, 0, 0, 0];
          const sortedItems = [...items].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
          let runningTotal = 0;
          const history = [];
          sortedItems.forEach(item => {
            runningTotal += valueExtractor(item);
            history.push(runningTotal);
          });
          
          if (history.length >= 6) {
            const result = [];
            const step = (history.length - 1) / 5;
            for (let i = 0; i < 6; i++) {
              result.push(history[Math.round(i * step)]);
            }
            return result;
          }
          const result = new Array(6 - history.length).fill(0);
          return [...result, ...history];
        };

        setSchoolsSparkline(getCumulativeHistory(schoolsData, () => 1));
        setStudentsSparkline(getCumulativeHistory(studentsData, () => 1));
        setOrderSparkline(getCumulativeHistory(ordersData, () => 1));
        setRevenueSparkline(getCumulativeHistory(ordersData.filter(o => o.paymentStatus === 'paid'), o => o.total || 0));

      } catch (err) {
        console.error("Failed to load dashboard data:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  return (
    <div className="dashboard-page-container">
      <div className="dashboard-content-wrapper">
        
        {/* Welcome Header */}
        <div className="dashboard-welcome-row">
          <div>
            <h1>Studio Management Dashboard</h1>
            <p>Here is an overview of active sessions, sales statistics, and recent registrations.</p>
          </div>
          <div className="dashboard-time-badge">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span>Live Data Sync</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, idx) => {
            const min = Math.min(...stat.sparkline);
            const max = Math.max(...stat.sparkline);
            const range = max - min === 0 ? 1 : max - min;
            const points = stat.sparkline
              .map((val, i) => `${(i * 120) / 5},${40 - ((val - min) * 35) / range}`)
              .join(" ");

            return (
              <div key={idx} className="stat-card-modern">
                <div className="stat-card-top">
                  <div>
                    <span className="stat-label">{stat.label}</span>
                    <h2 className="stat-value">{stat.value}</h2>
                  </div>
                  <div className={`stat-icon bg-${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>
                <div className="stat-card-chart">
                  {/* Inline Sparkline SVG */}
                  <svg viewBox="0 0 120 40" width="100%" height="40" className="sparkline-svg">
                    <polyline fill="none" stroke={`var(--primary)`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={points} />
                  </svg>
                </div>
                <div className="stat-card-footer">
                  <span className="change-value">{stat.change}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions Grid */}
        <div className="dashboard-split-layout">
          <div className="quick-actions-section">
            <h3>Quick Actions</h3>
            <div className="actions-grid">
              {actions.map((act, idx) => (
                <div key={idx} className="action-card" onClick={() => navigate(act.path)}>
                  <div className={`action-icon bg-${act.color}`}>
                    {act.icon}
                  </div>
                  <div className="action-info">
                    <h4>{act.title}</h4>
                    <p>{act.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Orders Section */}
          <div className="recent-orders-section">
            <div className="section-title-row">
              <h3>Recent Student Registrations</h3>
              <button className="text-btn" onClick={() => navigate("/orders")}>View All</button>
            </div>
            <div className="table-responsive">
              <table className="recent-orders-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>School / College</th>
                    <th>Package</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>
                        Loading registrations...
                      </td>
                    </tr>
                  ) : recentOrders.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                        No student registrations found yet.
                      </td>
                    </tr>
                  ) : (
                    recentOrders.map((ord, idx) => (
                      <tr key={idx}>
                        <td>
                          <div className="table-student-cell">
                            <span className="student-avatar-init">
                              {ord.student?.name ? ord.student.name.split(" ").map(n => n[0]).join("") : "ST"}
                            </span>
                            <div>
                              <strong>{ord.student?.name || "Unknown"}</strong>
                              <span className="order-date">{ord.createdAt ? new Date(ord.createdAt).toLocaleDateString() : ""}</span>
                            </div>
                          </div>
                        </td>
                        <td>{ord.student?.school?.name || "Other"}</td>
                        <td>{ord.package?.name || ord.student?.packageName || "Custom Package"}</td>
                        <td>
                          <span className={`status-pill ${ord.paymentStatus === 'paid' ? 'paid' : 'pending'}`}>
                            {ord.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;