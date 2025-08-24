import React, { useEffect, useState } from "react";
import api from "../api";

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    api.get("/departments").then((res) => setDepartments(res.data));
  }, []);

  const addDepartment = () => {
    if (!name.trim()) {
      alert("Department name is required!");
      return;
    }
    
    api.post("/departments", { name }).then((res) => {
      setDepartments([...departments, res.data]);
      setName("");
    });
  };

  return (
    <div>
      <div className="add-form">
        <h3>Add New Department</h3>
        <div className="form-group">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter department name"
            onKeyPress={(e) => e.key === 'Enter' && addDepartment()}
          />
        </div>
        <button onClick={addDepartment}>Add Department</button>
      </div>

      <h2>All Departments</h2>
      <ul>
        {departments.map((d) => (
          <li key={d.id}>
            <strong>{d.name}</strong>
            <span style={{ color: '#666', fontSize: '0.9rem' }}> (ID: {d.id})</span>
          </li>
        ))}
      </ul>
      {departments.length === 0 && (
        <p style={{ textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
          No departments found. Add your first department above.
        </p>
      )}
    </div>
  );
};

export default Departments;
