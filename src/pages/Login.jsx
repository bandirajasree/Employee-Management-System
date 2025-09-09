import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginSuccess } from "../store/slices/authSlice";


export default function Login() {
  const users = useSelector(s => s.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [hover, setHover] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = users.find(
      u => u.username === username && u.password === password
    );
    if (user) {
      dispatch(loginSuccess({ userId: user.id }));
      navigate("/");
    } else {
      setError("Invalid credentials or not registered");
    }
  }; const btnStyle = {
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
      maxWidth: 400,
      margin: "100px auto",
      textAlign: 'center',
      backgroundColor: 'lightblue',
      padding: '20px'}}>
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ display: "block", width: "90%",height:'30px',alignItems:"center", marginBottom: "10px",margin:'10px' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ display: "block", width: "90%",height:"30px", margin: "10px" }}
        />
        <button type="submit"  style={btnStyle}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Login
        </button>
      </form>
      <p style={{ marginTop: "1rem" }}>
        Not registered yet? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}
