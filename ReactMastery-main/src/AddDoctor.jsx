import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddDoctor() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [salary, setSalary] = useState("");
  const [gender, setGender] = useState("");
  const [specialization, setSpecialization] = useState("");

  const navigate = useNavigate();

  function handleEvent(e) {
    e.preventDefault();

    const newDoc = {
      name,
      age,
      salary,
      gender,
      specialization,
    };

    axios
      .post("https://doc-back.onrender.com/doctors", newDoc)
      .then((res) => {
        if (res.status === 201) {
          alert("Doctor added successfully");
          navigate("/doctor");
        }
      })
      .catch((err) => console.log(err));
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8 col-sm-12">
          <div className="card shadow">
            <div className="card-header text-center">
              <h4>Add Doctor</h4>
            </div>

            <div className="card-body">
              <form onSubmit={handleEvent}>
                <div className="mb-3">
                  <label className="form-label">Doctor Name</label>
                  <input
                    type="text"
                    className="form-control"
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Age</label>
                  <input
                    type="number"
                    className="form-control"
                    onChange={(e) => setAge(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Salary</label>
                  <input
                    type="number"
                    className="form-control"
                    onChange={(e) => setSalary(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Gender</label>
                  <select
                    className="form-select"
                    onChange={(e) => setGender(e.target.value)}
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Specialization</label>
                  <input
                    type="text"
                    className="form-control"
                    onChange={(e) => setSpecialization(e.target.value)}
                    required
                  />
                </div>

                <div className="d-grid">
                  <button className="btn btn-dark">Add Doctor</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
