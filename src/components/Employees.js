import React, { useEffect, useState } from "react";
import api from "../api";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dateOfJoining, setDateOfJoining] = useState("");
  const [deptId, setDeptId] = useState("");

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchAllEmployees();
    api.get("/departments").then((res) => setDepartments(res.data));
  }, []);

  const fetchAllEmployees = () => {
    api.get("/employees")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error(err));
  };

  const addEmployee = () => {
    if (!email) {
      alert("Email is required!");
      return;
    }

    if (!name.trim()) {
      alert("Name is required!");
      return;
    }

    if (!deptId) {
      alert("Please select a department!");
      return;
    }

    api.post("/employees", {
      name,
      email,
      dateOfJoining,
      department: { id: deptId },
    })
      .then((res) => {
        setEmployees([...employees, res.data]);
        setName("");
        setEmail("");
        setDateOfJoining("");
        setDeptId("");
      })
      .catch((err) => {
        const message = err.response?.data?.message || "Error adding employee";
        alert(message);
      });
  };

  const handleSearch = (e) => {
    if (e.key !== "Enter") return;

    const value = search.trim();
    if (!value) {
      fetchAllEmployees();
      return;
    }

    if (/^\d+$/.test(value)) {
      const idOrMonth = parseInt(value, 10);
      const isDeptId = departments.some((d) => d.id === idOrMonth);

      if (isDeptId) {
        api.get(`/employees/department/${idOrMonth}`)
          .then((res) => setEmployees(res.data))
          .catch((err) => alert(err.response?.data?.message || "Error fetching employees"));
      } else if (idOrMonth >= 1 && idOrMonth <= 12) {
        api.get(`/employees/joined-in/${idOrMonth}`)
          .then((res) => setEmployees(res.data))
          .catch((err) => alert(err.response?.data?.message || "Error fetching employees"));
      } else {
        alert("Enter a valid department ID or month (1-12)");
      }
    } else {
      alert("Enter a valid numeric department ID or month (1-12)");
    }
  };

  return (
    <div>
      <div className="add-form">
        <h3>Add New Employee</h3>
        <div className="form-group">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Employee name"
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Employee email"
          />
        </div>
        <div className="form-group">
          <input
            type="date"
            value={dateOfJoining}
            onChange={(e) => setDateOfJoining(e.target.value)}
          />
        </div>
        <div className="form-group">
          <select value={deptId} onChange={(e) => setDeptId(e.target.value)}>
            <option value="">Select Department</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>
        <button onClick={addEmployee}>Add Employee</button>
      </div>

      <div className="search-section">
        <h3>Search Employees</h3>
        <p style={{ marginBottom: '1rem', color: '#666' }}>
          Enter a Department ID or Joining Month (1-12) and press Enter
        </p>
        <input
          type="text"
          placeholder="Department ID or joining month (1-12)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
        />
      </div>

      <h2>All Employees</h2>
      <ul>
        {employees.map((e) => (
          <li key={e.id}>
            <strong>{e.name}</strong> - {e.email}
            <br />
            <span style={{ color: '#666', fontSize: '0.9rem' }}>
              Department: {e.department?.name || 'N/A'} | Joined: {e.dateOfJoining || 'N/A'}
            </span>
          </li>
        ))}
      </ul>
      {employees.length === 0 && (
        <p style={{ textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
          No employees found. Add your first employee above.
        </p>
      )}
    </div>
  );
};

export default Employees;
