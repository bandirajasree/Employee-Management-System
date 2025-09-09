import React from "react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/slices/authSlice";
import { deleteEmployee } from "../store/slices/employeesSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [hover, setHover] = useState(false);
  const employees = useSelector(s => s.employees.list || []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };
    const btnStyle = {
    backgroundColor: hover ? "darkred" : "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    padding: "10px 20px",
    cursor: "pointer",
    transition: "background-color 0.3s ease"
  };
const tablestyling={
border: "1px solid grey",
 padding: "8px"
}
  return (
    <div style={{ maxWidth: "90%", margin: "2rem auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
        <h2>Employee Management Dashboard</h2>
        <button  style={btnStyle}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)} onClick={handleLogout}>Logout</button>
      </div>

      <button
        style={{ marginBottom: "1rem", padding: "8px", background: "#4CAF50", color: "white" }}
        onClick={() => navigate("/add")}
      >
        + New Employee
      </button>

      <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #ccc" }}>
        <thead>
          <tr style={{ background: "#f2f2f2" }}>
            <th style={tablestyling  }>S.No</th>
            <th style={tablestyling}>Name</th>
            <th style={tablestyling}>Designation</th>
            <th style={tablestyling}>Department</th>
            <th style={tablestyling}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? employees.map((emp, i) => (
            <tr key={emp.id}>
              <td style={tablestyling}>{i+1}</td>
              <td style={tablestyling}>{emp.name}</td>
              <td style={tablestyling}>{emp.designation}</td>
              <td style={tablestyling}>{emp.department}</td>
              <td style={tablestyling}>
                <button onClick={() => navigate(`/view/${emp.id}`)} style={{color:'white', marginRight: "5px",backgroundColor:"blue" }}>View</button>
                <button onClick={() => navigate(`/edit/${emp.id}`)} style={{color:'white', marginRight: "5px",backgroundColor:'green' }}>Update</button>
                <button style={{backgroundColor:'red',color:'white'}} onClick={() => dispatch(deleteEmployee(emp.id))}>Delete</button>
              </td>
            </tr>
          )) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "1rem" }}>No employees yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
