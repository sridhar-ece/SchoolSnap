import React, { useState, useEffect } from "react";
import { getSchools, getPackages } from "../services/schoolService";
import { getOrders } from "../services/orderService";
import "./Admin.css";

function Admin() {
  const [activeTab, setActiveTab] = useState("schools");
  const [schools, setSchools] = useState([]);
  const [packages, setPackages] = useState([]);
  const [orders, setOrders] = useState([]);
  
  // Form states
  const [newSchool, setNewSchool] = useState({ name: "", address: "", email: "" });
  const [newPackage, setNewPackage] = useState({ name: "", price: "", description: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setError("");
    try {
      const [schoolsData, packagesData, ordersData] = await Promise.all([
        getSchools(),
        getPackages(),
        getOrders("")
      ]);
      setSchools(schoolsData);
      setPackages(packagesData);
      setOrders(ordersData);
    } catch (err) {
      setError("Failed to fetch admin details. Ensure backend and MongoDB are running.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSchoolSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/schools", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newSchool)
      });

      if (!response.ok) throw new Error("Failed to create school.");
      
      setMessage(`School "${newSchool.name}" added successfully!`);
      setNewSchool({ name: "", address: "", email: "" });
      loadData();
    } catch (err) {
      setError(err.message || "Failed to add school.");
    } finally {
      setLoading(false);
    }
  };

  const handlePackageSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/packages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newPackage)
      });

      if (!response.ok) throw new Error("Failed to create package.");

      setMessage(`Package "${newPackage.name}" added successfully!`);
      setNewPackage({ name: "", price: "", description: "" });
      loadData();
    } catch (err) {
      setError(err.message || "Failed to add package.");
    } finally {
      setLoading(false);
    }
  };

  // Mock Photo day pairing
  const mockPhotoDays = [
    { school: "ABC Secondary School", name: "Spring Portrait 2026", date: "April 15, 2026", status: "Completed" },
    { school: "XYZ High School", name: "Graduation Shoot 2026", date: "May 20, 2026", status: "Active" },
    { school: "Greenwood Academy", name: "Autumn Sports Day", date: "Oct 10, 2026", status: "Scheduled" }
  ];

  const totalSales = orders
    .filter(o => o.paymentStatus === 'paid')
    .reduce((sum, o) => sum + (o.total || 0), 0);
  const activeInvoices = orders.length;
  const commissionPaid = totalSales * 0.1;

  const getQuarterlyRevenue = () => {
    const quarters = [0, 0, 0, 0];
    orders.forEach(o => {
      if (o.paymentStatus === 'paid' && o.createdAt) {
        const month = new Date(o.createdAt).getMonth(); // 0-11
        const q = Math.floor(month / 3); // 0-3
        quarters[q] += (o.total || 0);
      }
    });
    return quarters;
  };
  const [q1, q2, q3, q4] = getQuarterlyRevenue();
  const maxQ = Math.max(q1, q2, q3, q4, 1000);

  return (
    <div className="admin-page-container">
      <div className="admin-content-wrapper">
        <div className="admin-header-row">
          <div>
            <h1>System Administrator Console</h1>
            <p>Configure partner schools & colleges, manage price packages, assign photographers, and check analytical reports.</p>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}
        {message && <div className="success-message">{message}</div>}

        <div className="admin-grid-layout">
          {/* Sidebar Menu */}
          <aside className="admin-sidebar">
            <button className={`admin-menu-item ${activeTab === "schools" ? "active" : ""}`} onClick={() => { setActiveTab("schools"); setMessage(""); setError(""); }}>
              🏢 Manage Schools/Colleges
            </button>
            <button className={`admin-menu-item ${activeTab === "packages" ? "active" : ""}`} onClick={() => { setActiveTab("packages"); setMessage(""); setError(""); }}>
              📦 Manage Packages
            </button>
            <button className={`admin-menu-item ${activeTab === "photodays" ? "active" : ""}`} onClick={() => { setActiveTab("photodays"); setMessage(""); setError(""); }}>
              📅 Photo Days
            </button>
            <button className={`admin-menu-item ${activeTab === "reports" ? "active" : ""}`} onClick={() => { setActiveTab("reports"); setMessage(""); setError(""); }}>
              📊 Financial Reports
            </button>
          </aside>

          {/* Tab Content Panels */}
          <main className="admin-main-panel">
            
            {/* SCHOOLS TAB */}
            {activeTab === "schools" && (
              <div className="tab-panel-content animate-fade">
                <div className="panel-title-action">
                  <h2>Registered Schools & Colleges ({schools.length})</h2>
                </div>

                <div className="panel-grid-split">
                  <div className="list-items-container">
                    {schools.length === 0 ? (
                      <p className="empty-panel-text">No registered schools or colleges yet. Add one using the form.</p>
                    ) : (
                      <div className="data-cards-grid">
                        {schools.map((school) => (
                          <div key={school._id} className="data-list-card">
                            <h4>{school.name}</h4>
                            <p>📍 {school.address || "No address listed"}</p>
                            <p>✉️ {school.email || "No contact listed"}</p>
                            <div className="card-badge">Partner Institution</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="action-form-container">
                    <h3>Add School / College</h3>
                    <form onSubmit={handleSchoolSubmit} className="admin-form-element">
                      <div className="form-group">
                        <label className="form-label">School/College Name</label>
                        <input type="text" placeholder="e.g. Standard High or National College" value={newSchool.name} onChange={(e) => setNewSchool({ ...newSchool, name: e.target.value })} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Institution Address</label>
                        <input type="text" placeholder="e.g. 10 Pine St" value={newSchool.address} onChange={(e) => setNewSchool({ ...newSchool, address: e.target.value })} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Contact Email</label>
                        <input type="email" placeholder="e.g. info@institution.edu" value={newSchool.email} onChange={(e) => setNewSchool({ ...newSchool, email: e.target.value })} required />
                      </div>
                      <button type="submit" className="btn btn-primary-gradient w-full form-submit" disabled={loading}>
                        {loading ? "Adding..." : "Add Institution"}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* PACKAGES TAB */}
            {activeTab === "packages" && (
              <div className="tab-panel-content animate-fade">
                <h2>Product & Memory Packages ({packages.length})</h2>
                
                <div className="panel-grid-split">
                  <div className="list-items-container">
                    {packages.length === 0 ? (
                      <p className="empty-panel-text">No packages configured. Setup pricing options using the form.</p>
                    ) : (
                      <div className="data-cards-grid">
                        {packages.map((pkg) => (
                          <div key={pkg._id} className="data-list-card">
                            <h4>{pkg.name}</h4>
                            <p className="highlight-price">₹{pkg.price}</p>
                            <p className="pkg-desc-text">{pkg.description || "Prints and download delivery options included."}</p>
                            <div className="card-badge bg-primary-light text-primary">Active Offer</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="action-form-container">
                    <h3>Configure Package</h3>
                    <form onSubmit={handlePackageSubmit} className="admin-form-element">
                      <div className="form-group">
                        <label className="form-label">Package Name</label>
                        <input type="text" placeholder="e.g. Elite Portrait Set" value={newPackage.name} onChange={(e) => setNewPackage({ ...newPackage, name: e.target.value })} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Pricing (INR)</label>
                        <input type="number" placeholder="e.g. 1199" value={newPackage.price} onChange={(e) => setNewPackage({ ...newPackage, price: e.target.value })} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Package Description</label>
                        <textarea placeholder="e.g. Includes digital downloads and portrait prints" value={newPackage.description} onChange={(e) => setNewPackage({ ...newPackage, description: e.target.value })} rows="3" required></textarea>
                      </div>
                      <button type="submit" className="btn btn-primary-gradient w-full form-submit" disabled={loading}>
                        {loading ? "Adding..." : "Add Package"}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* PHOTO DAYS TAB */}
            {activeTab === "photodays" && (
              <div className="tab-panel-content animate-fade">
                <h2>Photography Session Schedule</h2>
                <div className="panel-grid-split">
                  <div className="list-items-container">
                    <div className="data-cards-grid">
                      {mockPhotoDays.map((day, idx) => (
                        <div key={idx} className="data-list-card">
                          <h4>{day.name}</h4>
                          <p>🏫 Institution: {day.school}</p>
                          <p>📅 Date: {day.date}</p>
                          <div className={`card-badge ${day.status === 'Completed' ? 'status-pill paid' : 'bg-primary-light text-primary'}`}>
                            {day.status}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="action-form-container">
                    <h3>Schedule Session</h3>
                    <form onSubmit={(e) => { e.preventDefault(); setMessage("Session scheduled successfully!"); }} className="admin-form-element">
                      <div className="form-group">
                        <label className="form-label">Session Name</label>
                        <input type="text" placeholder="e.g. Spring 2026 portraits" required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Select Institution Partner</label>
                        <select required>
                          <option value="">Select school or college...</option>
                          {schools.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Target Date</label>
                        <input type="date" required />
                      </div>
                      <button type="submit" className="btn btn-primary-gradient w-full form-submit">
                        Schedule Session
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* REPORTS TAB */}
            {activeTab === "reports" && (
              <div className="tab-panel-content animate-fade">
                <h2>Financial & Orders Analytics</h2>
                
                <div className="reports-stats-row">
                  <div className="report-stat-card">
                    <span>Total Sales</span>
                    <h3>₹{totalSales.toLocaleString('en-IN')}</h3>
                    <p>All-time packages ordered</p>
                  </div>
                  <div className="report-stat-card">
                    <span>Active Invoices</span>
                    <h3>{activeInvoices}</h3>
                    <p>Processed transactions</p>
                  </div>
                  <div className="report-stat-card">
                    <span>Commission Paid</span>
                    <h3>₹{commissionPaid.toLocaleString('en-IN')}</h3>
                    <p>Given back to institutions (10%)</p>
                  </div>
                </div>

                <div className="report-details-section">
                  <h3>Quarterly Revenue Metrics</h3>
                  <div className="report-bar-chart">
                    <div className="chart-bar-item">
                      <div className="bar-fill" style={{ height: `${(q1 / maxQ) * 100}%` }}></div>
                      <span>Q1 (₹{q1.toLocaleString('en-IN')})</span>
                    </div>
                    <div className="chart-bar-item">
                      <div className="bar-fill" style={{ height: `${(q2 / maxQ) * 100}%` }}></div>
                      <span>Q2 (₹{q2.toLocaleString('en-IN')})</span>
                    </div>
                    <div className="chart-bar-item">
                      <div className="bar-fill" style={{ height: `${(q3 / maxQ) * 100}%` }}></div>
                      <span>Q3 (₹{q3.toLocaleString('en-IN')})</span>
                    </div>
                    <div className="chart-bar-item font-bold">
                      <div className="bar-fill bg-primary" style={{ height: `${(q4 / maxQ) * 100}%` }}></div>
                      <span>Q4 (₹{q4.toLocaleString('en-IN')})</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
}

export default Admin;