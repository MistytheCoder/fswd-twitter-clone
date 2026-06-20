import React from "react";
import { safeCredentials } from "./fetchHelper";

class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      username: "",
      password: "",
      error: "",
    };
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(e) {
    e.preventDefault();
    this.setState({ error: "" });
    const { username, password } = this.state;

    fetch("/api/sessions", safeCredentials({
      method: "POST",
      body: JSON.stringify({ user: { username, password } }),
    }))
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Login failed");
        return data;
      })
      .then((data) => {
        if (data.success) this.props.onLoginSuccess();
      })
      .catch((err) => this.setState({ error: err.message }));
  }

  render() {
    const { username, password, error } = this.state;

    return (
      <form onSubmit={this.handleSubmit}>
        <h2>Login</h2>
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
          <label className="form-label">Password:</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => this.setState({ password: e.target.value })}
          />
        </div>
        <button type="submit" className="btn btn-primary">Log In</button>
        {error && <p className="text-danger mt-2">{error}</p>}
      </form>
    );
  }
}

export default Login;
