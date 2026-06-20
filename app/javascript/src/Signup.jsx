import React from "react";
import { safeCredentials } from "./fetchHelper";

class Signup extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      username: "",
      email: "",
      password: "",
      message: "",
    };
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(e) {
    e.preventDefault();
    this.setState({ message: "" });
    const { username, email, password } = this.state;

    fetch("/api/users", safeCredentials({
      method: "POST",
      body: JSON.stringify({ user: { username, email, password } }),
    }))
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          const errors = Array.isArray(data.errors) ? data.errors.join(", ") : "Signup failed";
          throw new Error(errors);
        }
        return data;
      })
      .then(() => {
        this.setState({
          message: "Signup successful. You can now log in.",
          username: "",
          email: "",
          password: "",
        });
      })
      .catch((err) => this.setState({ message: err.message }));
  }

  render() {
    const { username, email, password, message } = this.state;

    return (
      <form onSubmit={this.handleSubmit}>
        <h2>Signup</h2>
        <div className="mb-2">
          <label className="form-label">Username:</label>
          <input
            type="text"
            className="form-control"
            value={username}
            onChange={(e) => this.setState({ username: e.target.value })}
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Email:</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => this.setState({ email: e.target.value })}
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Password:</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => this.setState({ password: e.target.value })}
          />
        </div>
        <button type="submit" className="btn btn-success">Create Account</button>
        {message && <p className="mt-2">{message}</p>}
      </form>
    );
  }
}

export default Signup;
