import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createStudent } from "../services/studentService";
import { getSchools, getPackages } from "../services/schoolService";
import "./Register.css";

function Register() {
  const [student, setStudent] = useState({
    name: "",
    school: "",
    className: "",
    parentName: "",
    email: "",
    phone: "",
    packageId: "",
    photoDay: "",
  });
  const [schools, setSchools] = useState([]);
  const [packages, setPackages] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [existingOrder, setExistingOrder] = useState(null);
  const [step, setStep] = useState(1); // Step 1: Info, Step 2: Choose Package
  const [customSchoolName, setCustomSchoolName] = useState("");
  
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [schoolsData, packagesData] = await Promise.all([getSchools(), getPackages()]);
        setSchools(schoolsData);
        setPackages(packagesData);
      } catch (err) {
        setError('Unable to load school or package details. Make sure backend is running.');
      }
    };
    loadData();
  }, []);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = () => {
    const isCustomSchool = student.school === "other" || schools.length === 0;
    const schoolVal = isCustomSchool ? customSchoolName : student.school;

    if (!student.name || !schoolVal || !student.className || !student.parentName || !student.email || !student.phone) {
      setError("Please fill out all student and parent details.");
      return;
    }
    setError("");
    setStep(2);
  };

  const prevStep = () => {
    setStep(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const isCustomSchool = student.school === "other" || schools.length === 0;
    const schoolValue = isCustomSchool ? customSchoolName : student.school;

    try {
      const response = await createStudent({
        ...student,
        school: schoolValue
      });
      if (response.existing) {
        setExistingOrder(response.order);
        setMessage('Existing registration found! Here are the details:');
      } else {
        setMessage('Registration completed. Your order has been placed.');
        setExistingOrder(response.order);
      }
    } catch (err) {
      setError(err.message || "Failed to submit student registration.");
    } finally {
      setLoading(false);
    }
  };

  const selectedPkg = packages.find(pkg => pkg._id === student.packageId);

  if (existingOrder) {
    return (
      <div className="checkout-page-wrapper">
        <div className="receipt-container">
          <div className="receipt-header">
            <div className="check-success-badge">✓</div>
            <h2>Order & Registration Placed</h2>
            <p className="success-msg-desc">{message}</p>
          </div>

          <div className="receipt-split-grid">
            <div className="receipt-details">
              <h3>Student Info</h3>
              <div className="receipt-row">
                <span>Student Name</span>
                <strong>{existingOrder.student?.name}</strong>
              </div>
              <div className="receipt-row">
                <span>School</span>
                <strong>{existingOrder.student?.school?.name || "School Partner"}</strong>
              </div>
              <div className="receipt-row">
                <span>Class / Division</span>
                <strong>{existingOrder.student?.className}</strong>
              </div>
              <div className="receipt-row">
                <span>Photo Session Day</span>
                <strong>{existingOrder.photoDay || existingOrder.student?.photoDay}</strong>
              </div>

              <h3 style={{ marginTop: '24px' }}>Payment Info</h3>
              <div className="receipt-row">
                <span>Selected Package</span>
                <strong>{existingOrder.package?.name || existingOrder.student?.packageName}</strong>
              </div>
              <div className="receipt-row">
                <span>Price</span>
                <strong className="receipt-price">₹{existingOrder.student?.packagePrice}</strong>
              </div>
              <div className="receipt-row">
                <span>Payment Status</span>
                <strong className={`status-pill ${existingOrder.paymentStatus?.toLowerCase()}`}>
                  {existingOrder.paymentStatus}
                </strong>
              </div>
            </div>

            <div className="receipt-qr-panel">
              <h4>Student QR Code ID</h4>
              <p>Show this code to the photographer on photo day.</p>
              <div className="qr-image-placeholder">
                <div className="qr-sim-box">
                  <svg viewBox="0 0 100 100" width="160" height="160">
                    <rect x="0" y="0" width="25" height="25" fill="#1e293b" />
                    <rect x="5" y="5" width="15" height="15" fill="white" />
                    <rect x="9" y="9" width="7" height="7" fill="#1e293b" />
                    
                    <rect x="75" y="0" width="25" height="25" fill="#1e293b" />
                    <rect x="80" y="5" width="15" height="15" fill="white" />
                    <rect x="84" y="9" width="7" height="7" fill="#1e293b" />

                    <rect x="0" y="75" width="25" height="25" fill="#1e293b" />
                    <rect x="5" y="80" width="15" height="15" fill="white" />
                    <rect x="89" y="84" width="7" height="7" fill="#1e293b" />

                    <rect x="35" y="10" width="10" height="10" fill="#1e293b" />
                    <rect x="55" y="15" width="10" height="15" fill="#1e293b" />
                    <rect x="30" y="45" width="15" height="20" fill="#1e293b" />
                    <rect x="50" y="40" width="20" height="10" fill="#1e293b" />
                    <rect x="30" y="75" width="20" height="10" fill="#1e293b" />
                    <rect x="65" y="70" width="15" height="15" fill="#1e293b" />
                  </svg>
                </div>
                <div className="qr-code-text">{existingOrder.student?.qrCode || 'SNAPSHOT-ST-99'}</div>
              </div>
              <button className="btn btn-outline w-full" onClick={() => window.print()}>
                Print QR Slip
              </button>
            </div>
          </div>

          <div className="receipt-actions">
            <button className="btn btn-primary-gradient" onClick={() => navigate('/orders')}>
              View All Orders
            </button>
            <button className="btn btn-secondary-blur" onClick={() => {
              setExistingOrder(null);
              setStep(1);
              setStudent({ name: '', school: '', className: '', parentName: '', email: '', phone: '', packageId: '', photoDay: '' });
              setCustomSchoolName("");
            }}>
              Register Another Student
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page-wrapper">
      <div className="register-wizard-card">
        <div className="wizard-sidebar">
          <h3>Student Checklist</h3>
          <ul className="wizard-steps-list">
            <li className={step === 1 ? "active" : "completed"}>
              <span className="step-num">1</span>
              <div>
                <strong>Student Details</strong>
                <p>Personal & school info</p>
              </div>
            </li>
            <li className={step === 2 ? "active" : ""}>
              <span className="step-num">2</span>
              <div>
                <strong>Choose Package</strong>
                <p>Select photo options</p>
              </div>
            </li>
          </ul>
          <div className="wizard-badge-info">
            <p><strong>🔒 Secure SSL</strong> Your payments and registration are encrypted.</p>
          </div>
        </div>

        <div className="wizard-content">
          <div className="wizard-header">
            <h2>School & College Photo Registration</h2>
            <p>Register your student and select packages for upcoming campus photo days.</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          {step === 1 ? (
            <div className="wizard-step-form">
              <h3>Step 1: Student & Parent Details</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Student Full Name</label>
                  <input type="text" name="name" placeholder="Enter student name" value={student.name} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Select School / College</label>
                  {schools.length === 0 || student.school === "other" ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {schools.length > 0 && (
                        <button type="button" className="text-btn" style={{ alignSelf: 'flex-start', padding: 0, border: 'none', background: 'none' }} onClick={() => setStudent({ ...student, school: "" })}>
                          ← Choose from list
                        </button>
                      )}
                      <input
                        type="text"
                        name="customSchool"
                        placeholder="Type School or College Name..."
                        value={customSchoolName}
                        onChange={(e) => setCustomSchoolName(e.target.value)}
                        required
                      />
                    </div>
                  ) : (
                    <select name="school" value={student.school} onChange={handleChange} required>
                      <option value="">Choose partner school or college...</option>
                      {schools.map((school) => (
                        <option key={school._id} value={school._id}>{school.name}</option>
                      ))}
                      <option value="other">Other / Type Custom School/College Name...</option>
                    </select>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Class / Section</label>
                  <input type="text" name="className" placeholder="e.g. 5th Grade, Sec B" value={student.className} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Photo Day Date/Name</label>
                  <input type="text" name="photoDay" placeholder="e.g. Spring Portrait 2026" value={student.photoDay} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Parent / Guardian Name</label>
                  <input type="text" name="parentName" placeholder="Enter parent name" value={student.parentName} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Parent Email Address</label>
                  <input type="email" name="email" placeholder="email@example.com" value={student.email} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Parent Phone Number</label>
                  <input type="tel" name="phone" placeholder="Enter 10 digit number" value={student.phone} onChange={handleChange} required />
                </div>
              </div>

              <div className="wizard-actions">
                <button type="button" className="btn btn-primary-gradient" onClick={nextStep}>
                  Choose Package
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="wizard-step-form">
              <h3>Step 2: Choose Memory Package</h3>
              
              <div className="packages-select-grid">
                {packages.map((pkg) => (
                  <label key={pkg._id} className={`package-select-card ${student.packageId === pkg._id ? "selected" : ""}`}>
                    <input
                      type="radio"
                      name="packageId"
                      value={pkg._id}
                      checked={student.packageId === pkg._id}
                      onChange={handleChange}
                      required
                    />
                    <div className="card-radio-custom"></div>
                    <div className="package-card-desc">
                      <h4>{pkg.name}</h4>
                      <p className="pkg-price">₹{pkg.price}</p>
                      <p className="pkg-brief">{pkg.description || "Includes high resolution prints and digital download proofs."}</p>
                    </div>
                  </label>
                ))}
              </div>

              {selectedPkg && (
                <div className="package-summary-callout">
                  <h4>Selected Package Details: {selectedPkg.name}</h4>
                  <p>Price: <strong>₹{selectedPkg.price}</strong></p>
                  <p>Includes high quality matte prints, group class photo, and secure online downloads.</p>
                </div>
              )}

              <div className="wizard-actions">
                <button type="button" className="btn btn-secondary-blur" onClick={prevStep}>
                  Back
                </button>
                <button type="submit" className="btn btn-primary-gradient" disabled={loading}>
                  {loading ? "Processing..." : "Submit & Continue to Payment"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Register;