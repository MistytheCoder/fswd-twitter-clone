import React, { useState } from "react";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        user: {
          username,
          email,
          password,
        },
      }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          const errors = Array.isArray(data.errors) ? data.errors.join(", ") : "Signup failed";
          throw new Error(errors);
        }
        return data;
      })
      .then(() => {
        setMessage("Signup successful. You can now log in.");
        setUsername("");
        setEmail("");
        setPassword("");
      })
      .catch((err) => {
        setMessage(err.message);
      });
  };

  return (
    <form className="card mb-3" onSubmit={handleSubmit}>
      <h2 className="card-title">Signup</h2>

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
        <label className="form-label">Email</label>
        <input
          className="form-control"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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

      <button className="btn btn-outline-primary" type="submit">Create Account</button>
      {message && <p className="alert alert-info mt-2">{message}</p>}
    </form>
  );
};

export default Signup;
