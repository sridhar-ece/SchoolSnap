import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getSchools } from "../services/schoolService";
import { getStudents } from "../services/studentService";
import "./LandingPage.css";

function LandingPage() {
  const [inquiry, setInquiry] = useState({ schoolName: "", contactName: "", email: "", date: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  
  const [schoolsCount, setSchoolsCount] = useState(0);
  const [studentsCount, setStudentsCount] = useState(0);

  useEffect(() => {
    const fetchLandingStats = async () => {
      try {
        const [schoolsData, studentsData] = await Promise.all([
          getSchools(),
          getStudents("")
        ]);
        setSchoolsCount(schoolsData.length);
        setStudentsCount(studentsData.length);
      } catch (err) {
        console.error("Failed to load landing page stats:", err);
      }
    };
    fetchLandingStats();
  }, []);

  const handleInquiryChange = (e) => {
    setInquiry({ ...inquiry, [e.target.name]: e.target.value });
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setInquiry({ schoolName: "", contactName: "", email: "", date: "", message: "" });
    }, 4000);
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const packages = [
    {
      name: "Basic Package",
      price: "₹499",
      popular: false,
      details: ["1 Individual Portrait Print (6x8)", "2 Wallet Size Prints (2x3)", "Watermarked digital download", "Online secure gallery access"]
    },
    {
      name: "Premium Package",
      price: "₹999",
      popular: true,
      details: ["2 Portrait Prints (8x10 & 6x8)", "4 Wallet Size Prints (2x3)", "High-res Digital Download (No watermarks)", "Class Group Photo Print (8x10)", "Secure online backup"]
    },
    {
      name: "Deluxe Package",
      price: "₹1,499",
      popular: false,
      details: ["All Premium Package items", "1 Canvas Textured Desk Print", "Custom photo calendar sheet", "Digital raw file download", "Premium matte finish printing"]
    }
  ];

  const faqs = [
    {
      question: "How do parents order and view the photos?",
      answer: "Parents register their student online, choose a pricing package, and pay securely. A unique student QR code is generated. After photo day, parents can log in or search by their QR code/name to view and download their high-resolution photos."
    },
    {
      question: "What is the purpose of the Student QR Code?",
      answer: "Our QR matching system automatically maps photographed student portraits to the correct student record. The photographer simply scans the student's QR code on-site before taking the picture, eliminating manual file matching errors completely."
    },
    {
      question: "How long does it take for photos to be uploaded?",
      answer: "Once the on-site photo day is completed, files are edited and uploaded within 5 to 7 business days. Parents will receive an automated email notification to view their portal."
    },
    {
      question: "Can institutions book custom photography dates?",
      answer: "Absolutely! Schools and colleges can use our Inquiry Form below or contact support directly to schedule customized portrait, team sports, or graduation photography sessions."
    }
  ];

  const galleryItems = [
    { title: "Individual Portraits", category: "Classic Studio", desc: "Studio portraiture with professional lighting setups." },
    { title: "Graduation Memory", category: "Milestone", desc: "Celebrating students' achievements with elegant gown framing." },
    { title: "Sports Teams", category: "Activity", desc: "High-action and coordinated team sports group photos." },
    { title: "Class Group Photos", category: "Tradition", desc: "Traditional group photography with precise spacing and names." }
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">School & College Photography Redefined</span>
          <h1>Capturing Educational Memories, Beautifully Managed.</h1>
          <p>
            An all-in-one smart photography system for modern educational schools, colleges, and academies. Automated QR code mapping, instant proof delivery, and secure online ordering.
          </p>
          <div className="hero-ctas">
            <Link to="/register" className="btn btn-primary-gradient">
              Register Student
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
            <Link to="/orders" className="btn btn-secondary-blur">
              Find My Photos
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-card main-card">
            <div className="badge-row">
              <span className="badge success">Live Session</span>
              <span className="date">Today</span>
            </div>
            <div className="camera-viewfinder">
              <svg viewBox="0 0 24 24" width="60" height="60" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2v20M2 12h20" />
              </svg>
              <div className="focus-brackets"></div>
            </div>
            <div className="card-footer">
              <div className="student-profile">
                <div className="avatar">📸</div>
                <div>
                  <div className="name">Simulated Capture</div>
                  <div className="school">Standard Academy</div>
                </div>
              </div>
              <div className="qr-sim">QR Code Linked</div>
            </div>
          </div>
          {/* Floating Accents */}
          <div className="floating-accent accent-1">
            <span>✨</span>
            <p>100% Secure Galleries</p>
          </div>
          <div className="floating-accent accent-2">
            <span>⚡</span>
            <p>Instant Digital Delivery</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid-container">
          <div className="stat-item">
            <h3>{schoolsCount}</h3>
            <p>Partner Institutions</p>
          </div>
          <div className="stat-item">
            <h3>{studentsCount}</h3>
            <p>Students Photographed</p>
          </div>
          <div className="stat-item">
            <h3>99%</h3>
            <p>Delivery Rate</p>
          </div>
          <div className="stat-item">
            <h3>4.9/5</h3>
            <p>Parent Rating</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="section-header">
          <h2>Why Schools, Colleges & Parents Trust SchoolSnap</h2>
          <p>We combine premium quality photography with state-of-the-art workflow technology.</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon bg-indigo">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><rect x="7" y="7" width="3" height="3"/><rect x="14" y="7" width="3" height="3"/><rect x="7" y="14" width="3" height="3"/><rect x="14" y="14" width="3" height="3"/></svg>
            </div>
            <h3>QR Smart Mapping</h3>
            <p>Unique student QR codes generated instantly at registration. The photographer scans the code, automatically matching the photos taken with the student's account.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon bg-violet">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            </div>
            <h3>Instant Digital Downloads</h3>
            <p>No more waiting weeks for printed packages. Access high-resolution, professionally-edited digital files directly in your private student dashboard.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon bg-pink">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
            </div>
            <h3>Secure Online Payments</h3>
            <p>Parents can order and pay for packages online using Razorpay credit/debit cards, UPI, or net banking. Smooth, secure, and hassle-free transaction flows.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon bg-blue">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
            </div>
            <h3>Professional Retouching</h3>
            <p>Our expert digital artists enhance color balance, remove minor background blemishes, and deliver studio-quality portrait prints standard with every package.</p>
          </div>
        </div>
      </section>

      {/* Gallery Showcase Section */}
      <section className="gallery-section">
        <div className="section-header">
          <h2>High-Definition Memories</h2>
          <p>Browse through some of the styles and photography options we provide on-site for campuses.</p>
        </div>
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <div key={index} className="gallery-card">
              <div className="gallery-card-visual">
                <div className="simulated-image">
                  <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                    <circle cx="12" cy="13" r="4"/>
                  </svg>
                </div>
                <div className="image-overlay">
                  <span className="category-label">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section" id="packages">
        <div className="section-header">
          <h2>Flexible Pricing Packages</h2>
          <p>Choose the memory package that fits your family's needs. Add physical prints or stick with high-res digital downloads.</p>
        </div>
        <div className="pricing-grid">
          {packages.map((pkg, idx) => (
            <div key={idx} className={`pricing-card ${pkg.popular ? "popular" : ""}`}>
              {pkg.popular && <span className="popular-badge">Most Popular</span>}
              <h3>{pkg.name}</h3>
              <div className="price-tag">
                <span className="amount">{pkg.price}</span>
                <span className="per">/ student</span>
              </div>
              <ul className="pkg-features">
                {pkg.details.map((detail, dIdx) => (
                  <li key={dIdx}>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="check-icon"><polyline points="20 6 9 17 4 12"/></svg>
                    {detail}
                  </li>
                ))}
              </ul>
              <Link to="/register" className={`btn ${pkg.popular ? "btn-primary-gradient" : "btn-outline"}`}>
                Order This Package
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" id="faq">
        <div className="section-header">
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions about photo days, delivery times, and prints.</p>
        </div>
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${activeFaq === index ? "active" : ""}`}>
              <button className="faq-question" onClick={() => toggleFaq(index)}>
                <span>{faq.question}</span>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" className="faq-arrow"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Inquiry Section */}
      <section className="contact-section" id="contact">
        <div className="contact-container">
          <div className="contact-info-panel">
            <h2>Partner With Us</h2>
            <p>Are you a School Principal, Dean, Dean of Students, or administrator? Contact us to schedule a professional, seamless session at your campus.</p>
            <div className="perks-list">
              <div className="perk">
                <strong>✓ zero cost to institutions</strong>
                <p>We handle all processing, photography equipment, and customer portal support for free.</p>
              </div>
              <div className="perk">
                <strong>✓ Commission Back to Campus</strong>
                <p>A percentage of overall package sales goes back directly to fund campus projects and student programs.</p>
              </div>
            </div>
          </div>
          <div className="contact-form-panel">
            {submitted ? (
              <div className="success-message-panel">
                <div className="success-icon">🎉</div>
                <h3>Thank you for reaching out!</h3>
                <p>Our scheduling manager will contact you within 24 hours to plan your photo day.</p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit}>
                <h3>Book Photography Day</h3>
                <div className="form-group">
                  <input type="text" name="schoolName" placeholder="School / College Name" value={inquiry.schoolName} onChange={handleInquiryChange} required />
                </div>
                <div className="form-group">
                  <input type="text" name="contactName" placeholder="Contact Person Name" value={inquiry.contactName} onChange={handleInquiryChange} required />
                </div>
                <div className="form-group">
                  <input type="email" name="email" placeholder="Email Address" value={inquiry.email} onChange={handleInquiryChange} required />
                </div>
                <div className="form-group">
                  <input type="text" name="date" placeholder="Preferred Date (e.g. Autumn 2026)" value={inquiry.date} onChange={handleInquiryChange} required />
                </div>
                <div className="form-group">
                  <textarea name="message" placeholder="Message / Special Requirements" rows="3" value={inquiry.message} onChange={handleInquiryChange}></textarea>
                </div>
                <button type="submit" className="btn btn-primary-gradient w-full">Send Inquiry</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
