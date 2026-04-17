import React, { useState } from "react";

function Login({ setLoggedIn }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = () => {
    if (user && pass) {
      localStorage.setItem("user", user);
      setLoggedIn(true);
    } else {
      alert("Enter username & password");
    }
  };

  return (
    <div className="container mt-5 text-center">
      <h1>😂 MemeHub</h1>

      <input
        className="form-control mb-2"
        placeholder="Username"
        onChange={(e) => setUser(e.target.value)}
      />

      <input
        type="password"
        className="form-control mb-2"
        placeholder="Password"
        onChange={(e) => setPass(e.target.value)}
      />

      <button className="btn btn-primary" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;