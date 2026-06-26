import React, { useState } from "react";
import { getOrders } from "../services/orderService";
import "./StudentOrder.css";

function StudentOrder() {
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const searchStudent = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    
    setError("");
    setLoading(true);
    setSearched(true);
    
    try {
      const results = await getOrders(search);
      setOrders(results);
    } catch (err) {
      setError(err.message || "Failed to search student orders. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  // Helper to determine order status stage
  const getStageStatus = (order, stage) => {
    // Stage 1: Registered
    if (stage === 1) return "completed";
    
    // Stage 2: Photographed
    if (stage === 2) {
      if (order.photoNumber) return "completed";
      return "pending";
    }
    
    // Stage 3: Delivered / Done
    if (stage === 3) {
      if (order.status === "completed") return "completed";
      return "pending";
    }
    
    return "pending";
  };

  return (
    <div className="orders-page-container">
      <div className="orders-content-wrapper">
        <div className="orders-header-section">
          <h1>Track & Find Student Photos</h1>
          <p>Search by student full name, class, or unique QR code to check order status and access high-definition digital photo links.</p>
        </div>

        {/* Search Panel */}
        <div className="orders-search-card">
          <form onSubmit={searchStudent} className="orders-search-form">
            <div className="search-input-wrapper">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" className="search-icon-svg">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                type="text"
                placeholder="Search by student name, class name, or QR code ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary-gradient search-submit-btn" disabled={loading}>
              {loading ? "Searching..." : "Search Records"}
            </button>
          </form>
        </div>

        {error && <div className="error-message">{error}</div>}

        {/* Orders Results */}
        <div className="orders-results-container">
          {loading && (
            <div className="loading-spinner-wrapper">
              <div className="dashboard-time-badge spinner-badge">
                <span>Searching database...</span>
              </div>
            </div>
          )}

          {!loading && searched && orders.length === 0 && (
            <div className="no-results-card">
              <div className="no-results-icon">🔎</div>
              <h3>No Records Found</h3>
              <p>We couldn't find any student registrations or orders matching "<strong>{search}</strong>". Please check the spelling or search by the QR Code ID.</p>
            </div>
          )}

          {!loading && orders.map((order) => (
            <div key={order._id} className="order-tracking-card">
              {/* Card Top */}
              <div className="order-card-header">
                <div>
                  <span className="order-qr-tag">{order.student?.qrCode || "QR NOT FOUND"}</span>
                  <h2>{order.student?.name || 'Unknown Student'}</h2>
                  <p>{order.student?.school?.name || 'Partner School/College'}</p>
                </div>
                <div className="order-package-badge">
                  <span>Package Selected</span>
                  <strong>{order.package?.name || order.student?.packageName || "Basic Package"}</strong>
                </div>
              </div>

              {/* Progress Timeline */}
              <div className="order-timeline-wrapper">
                <div className="timeline-progress-bar">
                  <div className={`progress-line stage-${order.status === 'completed' ? '3' : order.photoNumber ? '2' : '1'}`}></div>
                  
                  <div className="timeline-node-item">
                    <div className={`node-circle ${getStageStatus(order, 1)}`}>1</div>
                    <span className="node-label">Registered</span>
                    <span className="node-date">Completed</span>
                  </div>

                  <div className="timeline-node-item">
                    <div className={`node-circle ${getStageStatus(order, 2)}`}>2</div>
                    <span className="node-label">Photographed</span>
                    <span className="node-date">
                      {order.photoNumber ? `File #${order.photoNumber}` : "Pending session"}
                    </span>
                  </div>

                  <div className="timeline-node-item">
                    <div className={`node-circle ${getStageStatus(order, 3)}`}>3</div>
                    <span className="node-label">Ready for Download</span>
                    <span className="node-date">
                      {order.status === 'completed' ? "Ready" : "In production"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Meta details */}
              <div className="order-meta-info-grid">
                <div className="meta-col">
                  <span>Classroom / Class</span>
                  <strong>{order.student?.className || 'N/A'}</strong>
                </div>
                <div className="meta-col">
                  <span>Session Day</span>
                  <strong>{order.photoDay || order.student?.photoDay || 'N/A'}</strong>
                </div>
                <div className="meta-col">
                  <span>Payment status</span>
                  <strong className={`status-pill ${order.paymentStatus?.toLowerCase()}`}>
                    {order.paymentStatus}
                  </strong>
                </div>
                <div className="meta-col">
                  <span>Deliverables</span>
                  <strong>Matte prints & digital links</strong>
                </div>
              </div>

              {/* Photo ready alert/download link */}
              {order.status === 'completed' ? (
                <div className="download-photos-callout">
                  <div className="photo-icon-visual">📸</div>
                  <div className="callout-content">
                    <h4>High-Resolution Photo Ready!</h4>
                    <p>The edited portrait files have been matched and are ready for download. Please click below to download your high-res digital proofs.</p>
                  </div>
                  <a href={`http://localhost:5000/api/photos?student=${order.student?._id}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary-gradient download-btn-card">
                    Download Digital Proofs
                  </a>
                </div>
              ) : (
                <div className="production-photos-callout">
                  <div className="photo-icon-visual">⏳</div>
                  <div className="callout-content">
                    <h4>Photo Under Production</h4>
                    <p>Your photos are being professionally processed and retouched. You will receive an automated email as soon as they are ready for download.</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StudentOrder;