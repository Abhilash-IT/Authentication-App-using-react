import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginRegister.css";

export default function LoginRegister({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    if (!username || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    // Check if already registered
    if (localStorage.getItem("email") === email) {
      alert("User already exists. Please log in.");
      setIsLogin(true);
      return;
    }

    // Save new user data
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    localStorage.setItem("username", username);

    alert("Registration Successful! Please log in.");
    setIsLogin(true); // Switch to login form
    setUsername("");
    setEmail("");
    setPassword("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const storedEmail = localStorage.getItem("email");
    const storedPassword = localStorage.getItem("password");

    if (email === storedEmail && password === storedPassword) {
      localStorage.setItem("isLoggedIn", "true");
      if (typeof setIsLoggedIn === "function") setIsLoggedIn(true);
      navigate("/home");
    } else {
      alert("Invalid credentials");
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    const storedEmail = localStorage.getItem("email");
    if (!email) {
      alert("Please enter your registered email in the email field");
      return;
    }
    if (email === storedEmail) {
      const savedPass = localStorage.getItem("password");
      alert(`Your password is: ${savedPass}`);
    } else {
      alert("Email not found. Please register.");
      setIsLogin(false);
    }
  };

  return (
    <div className="login-box">
      <h2>{isLogin ? "Login" : "Register"}</h2>

      {!isLogin && (
        <input
          className="input-field"
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      )}

      <input
        className="input-field"
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="input-field"
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {isLogin ? (
        <>
          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>
          <p style={{ marginTop: 8 }}>
            <button
              type="button"
              className="toggle-text"
              onClick={handleForgotPassword}
              style={{ background: "none", border: "none", color: "#bbb", cursor: "pointer" }}
            >
              Forgot password?
            </button>
          </p>
          <p
            className="toggle-text"
            onClick={() => setIsLogin(false)}
          >
            Don't have an account? Register
          </p>
        </>
      ) : (
        <>
          <button className="login-btn" onClick={handleRegister}>
            Register
          </button>
          <p
            className="toggle-text"
            onClick={() => setIsLogin(true)}
          >
            Already have an account? Login
          </p>
        </>
      )}
    </div>
  );
}








