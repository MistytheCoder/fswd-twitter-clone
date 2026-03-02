import React, { useState } from "react";

const Login = (props) => { 
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    
    fetch('/api/sessions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({
        user: {
          username: username,
          password: password
        }
      })
    })
    .then(async (res) => {
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      return data;
    })
    .then(data => {
      if (data.success) {   
        props.onLoginSuccess();  
      }
    })
    .catch((err) => {
      setError(err.message);
    });
  };

  return (
    <form className="card mb-3" onSubmit={handleSubmit}>
      <h2 className="card-title">Log in</h2>

      <div className="mb-3">
        <label className="form-label">Username</label>
        <input
          className="form-control"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Password</label>
        <input
          className="form-control"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button className="btn btn-primary" type="submit">Log In</button>
      {error && <p className="alert alert-danger mt-2">{error}</p>}
    </form>
  );
};

export default Login;