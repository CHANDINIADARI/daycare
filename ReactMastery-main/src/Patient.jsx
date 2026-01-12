import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Patient() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const res = await axios.get("https://doc-back.onrender.com/patients");
      setPatients(res.data);
      setLoading(false);
    } catch (err) {
      console.log("Server error");
    }
  };

  const deletePatient = async (id) => {
    try {
      const res = await axios.delete(
        `https://doc-back.onrender.com/patients/${id}`
      );
      if (res.status === 200) {
        loadPatients();
      }
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) return <p className="mt-5 text-center">Loading...</p>;

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Patients</h2>

      <div className="table-responsive">
        <table className="table table-bordered table-striped text-center">
          <thead className="table-success">
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Weight</th>
              <th>Gender</th>
              <th>Email</th>
              <th>Disease</th>
              <th>Doctor Name</th>
              <th>Specialization</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.weight}</td>
                <td>{p.gender}</td>
                <td>{p.email}</td>
                <td>{p.disease}</td>
                <td>{p.doctor?.name}</td>
                <td>{p.doctor?.specialization}</td>
                <td>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => deletePatient(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
