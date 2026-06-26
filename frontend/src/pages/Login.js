import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { login as loginService, register as registerService } from "../services/authService";
import "./Login.css";

function Login() {
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "photographer" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (isLoginTab) {
        // Login flow
        const data = await loginService({ email: formData.email, password: formData.password });
        login(data.token);
        setSuccess("Success! Redirecting...");
        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      } else {
        // Register flow
        const data = await registerService(formData);
        login(data.token);
        setSuccess("Account created successfully! Redirecting...");
        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      }
    } catch (err) {
      setError(err.message || "An authentication error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-glass-card">
        <div className="login-card-header">
          <div className="login-logo">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" className="logo-icon">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            <span>SchoolSnap Portal</span>
          </div>
          <p>Manage photo sessions, upload files, and view admin analytics.</p>
        </div>

        {/* Tab Selector */}
        <div className="auth-tabs">
          <button 
            type="button" 
            className={`auth-tab ${isLoginTab ? "active" : ""}`}
            onClick={() => { setIsLoginTab(true); setError(""); setSuccess(""); }}
          >
            Sign In
          </button>
          <button 
            type="button" 
            className={`auth-tab ${!isLoginTab ? "active" : ""}`}
            onClick={() => { setIsLoginTab(false); setError(""); setSuccess(""); }}
          >
            Create Account
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form className="login-form-element" onSubmit={handleSubmit}>
          {!isLoginTab && (
            <div className="form-group">
              <label className="form-label" htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleInputChange}
                required={!isLoginTab}
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder={isLoginTab ? "name@example.com" : (formData.role === "admin" ? "name@school.edu" : "name@studio.com")}
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>

          {!isLoginTab && (
            <div className="form-group">
              <label className="form-label" htmlFor="role">Account Role</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                required
              >
                <option value="photographer">Photographer (Studio Partner)</option>
                <option value="admin">System Administrator (School Staff)</option>
              </select>
            </div>
          )}

          <button type="submit" className="btn btn-primary-gradient w-full login-btn" disabled={loading}>
            {loading ? (
              <span className="spinner">Processing...</span>
            ) : (
              isLoginTab ? "Sign In to Portal" : "Register and Enter"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;