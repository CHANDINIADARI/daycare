import React from "react";

export default function Home() {
  return (
    <div className="home-wrapper">
      <div className="container">
        <div className="home-card">
          <h1 className="home-title">Hospital Management System</h1>
          <p className="home-subtitle">
            A centralized dashboard to manage doctors and patients efficiently
            with accuracy and ease.
          </p>

          <div className="home-stats">
            <div className="stat-box">
              <h3>Doctors</h3>
              <p>Manage specialist doctors</p>
            </div>
            <div className="stat-box">
              <h3>Patients</h3>
              <p>Track patient information</p>
            </div>
            <div className="stat-box">
              <h3>Appointments</h3>
              <p>Organized medical workflow</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
