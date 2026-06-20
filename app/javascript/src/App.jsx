import React from "react";
import Login from "./Login";
import Signup from "./Signup";
import Feed from "./Feed";
import UserPage from "./UserPage";
import { safeCredentials } from "./fetchHelper";
import "./home.scss";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoggedIn: false,
      currentUsername: null,
    };
    this.checkAuthenticated = this.checkAuthenticated.bind(this);
    this.handleLogout = this.handleLogout.bind(this);
  }

  componentDidMount() {
    this.checkAuthenticated();
  }

  checkAuthenticated() {
    fetch("/api/authenticated", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        this.setState({
          isLoggedIn: data.authenticated || false,
          currentUsername: data.username || null,
        });
      })
      .catch(() => this.setState({ isLoggedIn: false, currentUsername: null }));
  }

  handleLogout() {
    fetch("/api/sessions", safeCredentials({ method: "DELETE" }))
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          this.setState({ isLoggedIn: false, currentUsername: null });
        }
      });
  }

  render() {
    const { isLoggedIn, currentUsername } = this.state;

    const username = window.location.pathname.slice(1);
    if (username) return <UserPage username={username} />;

    return (
      <div className="home-container">
        <h1 className="home-title">Twitter Clone</h1>
        {isLoggedIn ? (
          <div>
            <button
              className="btn btn-outline-secondary btn-sm mb-3"
              onClick={this.handleLogout}
            >
              Log out
            </button>
            <Feed currentUsername={currentUsername} />
          </div>
        ) : (
          <div>
            <Login onLoginSuccess={this.checkAuthenticated} />
            <hr />
            <Signup />
          </div>
        )}
      </div>
    );
  }
}

export default App;
