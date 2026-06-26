import React, { useState } from "react";
import { getOrders, assignPhotoNumber } from "../services/orderService";
import "./Photographer.css";

function Photographer() {
  const [studentQR, setStudentQR] = useState("");
  const [photoNo, setPhotoNo] = useState("");
  const [order, setOrder] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadOrder = async (e) => {
    e.preventDefault();
    if (!studentQR.trim()) return;

    setError("");
    setMessage("");
    setOrder(null);
    setLoading(true);

    try {
      const results = await getOrders(studentQR);
      const matched = results[0] || null;
      setOrder(matched);
      if (!matched) setError('No registered order found matching this QR code.');
    } catch (err) {
      setError(err.message || 'Failed to search student. Ensure database is running.');
    } finally {
      setLoading(false);
    }
  };

  const savePhoto = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!order) {
      setError('Please scan or search a student first.');
      return;
    }
    if (!photoNo.trim()) {
      setError('Please input the taken camera photo file name or number.');
      return;
    }

    setSaving(true);
    try {
      await assignPhotoNumber(order._id, photoNo);
      setMessage(`Photo #${photoNo} successfully mapped to ${order.student?.name}!`);
      setOrder({ ...order, photoNumber: photoNo, status: 'completed' });
      setPhotoNo("");
      setStudentQR("");
    } catch (err) {
      setError(err.message || 'Failed to link photo with student.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="photographer-page-container">
      <div className="photographer-content-wrapper">
        <div className="photographer-header-row">
          <div>
            <h1>On-Site Photographer Dashboard</h1>
            <p>Scan student QR slips to automatically load records, and map their taken photo file names instantly.</p>
          </div>
          <div className="photographer-status-tag">
            <span className="pulse-indicator"></span>
            <span>Studio Session Mode</span>
          </div>
        </div>

        <div className="photographer-split-layout">
          {/* Scan/Input Form */}
          <div className="photographer-control-panel">
            <div className="control-card">
              <h3>1. Scan Student QR Code</h3>
              <form onSubmit={loadOrder} className="control-form">
                <div className="form-group">
                  <label className="form-label">Student QR ID</label>
                  <div className="input-with-btn">
                    <input
                      type="text"
                      placeholder="e.g. ST-29384"
                      value={studentQR}
                      onChange={(e) => setStudentQR(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary-gradient form-inline-btn" disabled={loading}>
                      {loading ? "..." : "Load"}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <div className="control-card" style={{ marginTop: '24px' }}>
              <h3>2. Map Camera Photo File</h3>
              <form onSubmit={savePhoto} className="control-form">
                <div className="form-group">
                  <label className="form-label">Camera Frame File Name or Number</label>
                  <input
                    type="text"
                    placeholder="e.g. DSC_9021.JPG"
                    value={photoNo}
                    onChange={(e) => setPhotoNo(e.target.value)}
                    disabled={!order}
                  />
                </div>
                <button type="submit" className="btn btn-primary-gradient w-full save-btn" disabled={saving || !order}>
                  {saving ? "Saving..." : "Pair Photo & Complete Order"}
                </button>
              </form>
            </div>

            {error && <div className="error-message" style={{ marginTop: '24px' }}>{error}</div>}
            {message && <div className="success-message" style={{ marginTop: '24px' }}>{message}</div>}
          </div>

          {/* Viewfinder Preview */}
          <div className="photographer-viewfinder-panel">
            <div className="viewfinder-frame">
              <div className="viewfinder-lens">
                <div className="lens-overlay-brackets"></div>
                <div className="lens-grid-lines"></div>
                
                {order ? (
                  <div className="viewfinder-student-info animate-fade">
                    <span className="live-view-pill">Matched View</span>
                    <div className="viewfinder-details-box">
                      <div className="student-profile-lg">
                        <div className="avatar-lg">👤</div>
                        <h2>{order.student?.name}</h2>
                        <p>{order.student?.school?.name || "School Partner"}</p>
                      </div>
                      <div className="viewfinder-sub-meta">
                        <div className="sub-meta-item">
                          <span>Class</span>
                          <strong>{order.student?.className}</strong>
                        </div>
                        <div className="sub-meta-item">
                          <span>Package Type</span>
                          <strong className="hl-pkg">{order.package?.name || order.student?.packageName}</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="viewfinder-inactive">
                    <svg viewBox="0 0 24 24" width="60" height="60" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 2v20M2 12h20" />
                    </svg>
                    <h4>Viewfinder Inactive</h4>
                    <p>Load a student registration code using the left control panel to activate pairing viewfinder.</p>
                  </div>
                )}
              </div>
              <div className="viewfinder-status-bar">
                <span>AF-S Auto</span>
                <span>ISO 400</span>
                <span>f/2.8</span>
                <span>1/250s</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Photographer;