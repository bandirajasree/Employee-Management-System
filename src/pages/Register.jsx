import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../store/slices/usersSlice";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector(s => s.users);

  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    email: "",
    phone: ""
  });
  const [error, setError] = useState("");
  const [hover, setHover] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username || !form.password) return setError("Username and password required");
    if (form.password.length < 6) return setError("Password must be at least 6 characters");
    if (form.password !== form.confirmPassword) return setError("Passwords do not match");
    if (users.find(u => u.username === form.username)) return setError("Username already taken");

    const newUser = {
      id: Date.now(),
      username: form.username,
      password: form.password,
      email: form.email,
      phone: form.phone
    };
    dispatch(registerUser(newUser));
    navigate("/login");
  };

  
  const styling = () => ({
    display: "block",
    width: "90%",
    height: "30px",
    marginBottom: "10px",
    padding: "5px"
  });

 
  const btnStyle = {
    backgroundColor: hover ? "darkblue" : "blue",
    color: "white",
    border: "none",
    borderRadius: "5px",
    padding: "10px 20px",
    cursor: "pointer",
    transition: "background-color 0.3s ease"
  };

  return (
    <div style={{
      border: "2px solid black",
      borderRadius: '30px',
      maxWidth: 500,
      margin: "100px auto",
      textAlign: 'center',
      backgroundColor: 'lightblue',
      padding: '20px'
    }}>
      <h2>Employee Registration</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} style={styling()} />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} style={styling()} />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} style={styling()} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} style={styling()} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} style={styling()} />

        
        <button
          type="submit"
          style={btnStyle}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Register
        </button>
      </form>
      <p style={{ marginTop: "1rem" }}>
        Already registered? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
}
