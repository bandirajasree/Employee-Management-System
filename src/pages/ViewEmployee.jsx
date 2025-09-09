import React from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";

export default function ViewEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const employee = useSelector(s => s.employees.list.find(emp => emp.id === Number(id)));

  if (!employee) {
    return (
      <div style={{ maxWidth: 400, margin: "2rem auto" }}>
        <h2>Employee not found</h2>
        <button onClick={() => navigate("/")}>Back to Dashboard</button>
      </div>
    );
  }

  return (
    <div style={{brder:"2px solid black",backgroundColor:"lightblue",borderRadius:"30px",
      margin:"100px",
      padding:"50px auto", textAlign:"center",
       maxWidth: 400, margin: "2rem auto" }}>
      <h2>Employee Details</h2>
      <p><strong>Name:</strong> {employee.name}</p>
      <p><strong>Email:</strong> {employee.email}</p>
      <p><strong>Designation:</strong> {employee.designation}</p>
      <p><strong>Department:</strong> {employee.department}</p>
      <button style={{ marginTop: "10px",backgroundColor:"darkblue",color:"white" }} onClick={() => navigate("/")}>Back to Dashboard</button>
    </div>
  );
}
