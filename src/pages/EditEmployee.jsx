import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateEmployee } from "../store/slices/employeesSlice";
import { useNavigate, useParams } from "react-router-dom";

export default function EditEmployee() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const employeesList = useSelector(state => state.employees.list || []);
  const employee = employeesList.find(emp => emp.id === Number(id)) || {};

  const [name, setName] = useState(employee.name || "");
  const [email, setEmail] = useState(employee.email || "");
  const [designation, setDesignation] = useState(employee.designation || "");
  const [department, setDepartment] = useState(employee.department || "");

  useEffect(() => {
    setName(employee.name || "");
    setEmail(employee.email || "");
    setDesignation(employee.designation || "");
    setDepartment(employee.department || "");
  }, [employee]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateEmployee({ id: employee.id, name, email, designation, department }));
    navigate("/");
  };
  const Styling={
    alignItems:"center",
     margin:"30px",
   padding:"auto",
    display: "block",
     width: "60%",
     
  }

  return (
    <form onSubmit={handleSubmit} style={{border:"2px solid black",backgroundColor:"lightblue", maxWidth: 400, margin: "2rem auto",textAlign:"center" }}>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required style={Styling} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={Styling} />
      <input placeholder="Designation" value={designation} onChange={e => setDesignation(e.target.value)} required style={Styling} />
      <input placeholder="Department" value={department} onChange={e => setDepartment(e.target.value)} required style={Styling} />
      <button type="submit" style={{ width: "50%",backgroundColor:"green",color:"white", padding: "8px",margin:"20px"}}>Update Employee</button>
    </form>
  );
}
