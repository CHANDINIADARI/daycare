import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddPatient() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("");
  const [disease, setDisease] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [doc, setDoc] = useState("");
  const [specialization, setSpecialization] = useState("");

  const navigate = useNavigate();

  function handleEvent(e) {
    e.preventDefault();

    const newPatient = {
      name,
      age,
      weight,
      gender,
      email,
      password: pass,
      disease,
      doctors: {
        name: doc,
        specialization: specialization,
      },
    };

    axios
      .post("https://doc-back.onrender.com/patients", newPatient)
      .then((res) => {
        if (res.status === 201) {
          alert("Patient added successfully");
          navigate("/patient");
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
              <h4>Add Patient</h4>
            </div>

            <div className="card-body">
              <form onSubmit={handleEvent}>
                <div className="mb-3">
                  <label className="form-label">Patient Name</label>
                  <input className="form-control" onChange={(e) => setName(e.target.value)} required />
                </div>

                <div className="mb-3">
                  <label className="form-label">Age</label>
                  <input type="number" className="form-control" onChange={(e) => setAge(e.target.value)} required />
                </div>

                <div className="mb-3">
                  <label className="form-label">Weight</label>
                  <input type="number" className="form-control" onChange={(e) => setWeight(e.target.value)} required />
                </div>

                <div className="mb-3">
                  <label className="form-label">Gender</label>
                  <select className="form-select" onChange={(e) => setGender(e.target.value)} required>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" onChange={(e) => setEmail(e.target.value)} required />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" onChange={(e) => setPass(e.target.value)} required />
                </div>

                <div className="mb-3">
                  <label className="form-label">Disease</label>
                  <input className="form-control" onChange={(e) => setDisease(e.target.value)} required />
                </div>

                <div className="mb-3">
                  <label className="form-label">Doctor Name</label>
                  <input className="form-control" onChange={(e) => setDoc(e.target.value)} required />
                </div>

                <div className="mb-3">
                  <label className="form-label">Doctor Specialization</label>
                  <input className="form-control" onChange={(e) => setSpecialization(e.target.value)} required />
                </div>

                <div className="d-grid">
                  <button className="btn btn-dark">Add Patient</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
