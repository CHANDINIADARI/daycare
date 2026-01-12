import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Doctor() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      const res = await axios.get("https://doc-back.onrender.com/doctors");
      setDoctors(res.data);
    } catch (err) {
      setError("Unable to load doctors. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const deleteDoctor = async (id) => {
    if (!window.confirm("Delete this doctor permanently?")) return;

    try {
      await axios.delete(`https://doc-back.onrender.com/doctors/${id}`);
      setDoctors(doctors.filter((doc) => doc._id !== id));
    } catch {
      alert("Delete failed");
    }
  };

  /* ---------- STATES ---------- */

  if (loading)
    return (
      <div className="ux-center">
        <div className="spinner-border text-secondary" />
        <p className="mt-3 text-muted">Loading doctors...</p>
      </div>
    );

  if (error)
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center">{error}</div>
      </div>
    );

  return (
    <div className="container mt-4">
      {/* HEADER */}
      <div className="mb-4">
        <h2 className="fw-bold text-dark">Doctors Directory</h2>
        <p className="text-muted">
          View, manage, and maintain doctor information.
        </p>
      </div>

      {/* CARD CONTAINER */}
      <div className="card shadow-sm border-0">
        <div className="card-body">

          <div className="d-flex justify-content-between mb-3">
            <span className="badge bg-dark-subtle text-dark px-3 py-2">
              Total Doctors: {doctors.length}
            </span>
          </div>

          {doctors.length === 0 ? (
            <p className="text-center text-muted mt-4">
              No doctors available.
            </p>
          ) : (
            <div className="table-responsive doctor-table-wrapper">
              <table className="table align-middle doctor-table">
                <thead>
                  <tr>
                    <th>Specialization</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Gender</th>
                    <th>Salary</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {doctors.map((doc) => (
                    <tr key={doc._id}>
                      <td>
                        <span className="pill">
                          {doc.specialization}
                        </span>
                      </td>
                      <td className="fw-semibold">{doc.name}</td>
                      <td>{doc.age}</td>
                      <td>{doc.gender}</td>
                      <td>₹ {doc.salary}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => deleteDoctor(doc._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
