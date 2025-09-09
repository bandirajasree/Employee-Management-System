import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addEmployee } from "../store/slices/employeesSlice";
import { useNavigate } from "react-router-dom";

export default function AddEmployee() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [designation, setDesignation] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addEmployee({
      id: Date.now(),
      name,
      email,
      designation,
      department
    }));
    navigate("/");
  };
  const styling={
    
    margin:"30px",
   padding:"auto",
    display: "block",
     width: "60%",
     
  
  }

  return (
    <form onSubmit={handleSubmit} style=
    {{border:"2px solid black", maxWidth: 400,textAlign:'center',height:300 ,margin: "100px auto",padding:"auto",borderRadius:"30px",backgroundColor:"lightblue" }}>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required style={styling} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={styling} />
      <input placeholder="Designation" value={designation} onChange={e => setDesignation(e.target.value)} required style={styling} />
      <input placeholder="Department" value={department} onChange={e => setDepartment(e.target.value)} required style={styling} />
      <button type="submit" style={{ width: "50%",backgroundColor:"green",color:"white", padding: "8px" }}>Add Employee</button>
    </form>
  );
}
