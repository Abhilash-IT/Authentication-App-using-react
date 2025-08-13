import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "User";

  const handleLogout = () => {
    localStorage.setItem("isLoggedIn", "false");
    navigate("/");
  };

  return (
    <div>
      <h1>Hi, {username} 👋</h1>
      <h2>Welcome!</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}






