import React, { useState, useRef } from "react";
import "./UploadPhotos.css";

function UploadPhotos() {
  const [files, setFiles] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files) {
      setFiles(Array.from(e.dataTransfer.files));
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current.click();
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!studentId.trim()) {
      setError('Please enter the Student ID or QR Code.');
      return;
    }
    if (!files.length) {
      setError('Please select or drag at least one edited photo file to upload.');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('student', studentId);
    files.forEach((file) => {
      formData.append('photos', file);
    });

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/photos', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Photo upload failed.');
      }
      
      setMessage('Photos successfully uploaded and linked to the student profile.');
      setFiles([]);
      setStudentId("");
    } catch (err) {
      setError(err.message || 'Upload failed. Ensure the server backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-page-container">
      <div className="upload-content-wrapper">
        <div className="upload-header-row">
          <div>
            <h1>Upload Edited Student Portraits</h1>
            <p>Upload fully retouched school portraits to the cloud database to instantly notify parents and unlock gallery downloads.</p>
          </div>
          <div className="upload-status-tag">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            <span>Cloud Upload Active</span>
          </div>
        </div>

        <div className="upload-form-card">
          <form onSubmit={handleUpload}>
            <div className="form-group" style={{ marginBottom: '30px' }}>
              <label className="form-label" htmlFor="studentId">Student ID or QR Code ID</label>
              <div className="input-icon-group">
                <span className="input-left-icon">👤</span>
                <input
                  type="text"
                  id="studentId"
                  placeholder="e.g. ST-29384"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Drag & Drop zone */}
            <div 
              className={`dropzone-container ${isDragOver ? "dragover" : ""} ${files.length ? "has-files" : ""}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={triggerFileSelect}
            >
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                style={{ display: 'none' }}
                ref={fileInputRef}
                accept="image/*"
              />
              
              <div className="dropzone-inner">
                <div className="upload-cloud-icon">
                  <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </div>
                
                {files.length ? (
                  <div className="dropzone-files-state">
                    <h4>{files.length} Photo file(s) selected</h4>
                    <p>Click here or drop files again to replace selection.</p>
                  </div>
                ) : (
                  <div className="dropzone-empty-state">
                    <h4>Drag and drop student portraits here</h4>
                    <p>or click to browse your local studio folders. Supports high-resolution JPEGs, PNGs.</p>
                  </div>
                )}
              </div>
            </div>

            {/* File List Preview */}
            {files.length > 0 && (
              <div className="file-list-preview-section">
                <h4>Selected Files for Pairing</h4>
                <ul className="file-preview-list">
                  {files.map((file, idx) => (
                    <li key={idx}>
                      <span className="file-item-icon">🖼️</span>
                      <span className="file-item-name">{file.name}</span>
                      <span className="file-item-size">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {error && <div className="error-message" style={{ marginTop: '24px' }}>{error}</div>}
            {message && <div className="success-message" style={{ marginTop: '24px' }}>{message}</div>}

            <div className="upload-actions">
              <button type="submit" className="btn btn-primary-gradient upload-submit-btn" disabled={loading || !files.length || !studentId}>
                {loading ? "Uploading to Cloud..." : "Upload Photos & Send Proofs"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UploadPhotos;