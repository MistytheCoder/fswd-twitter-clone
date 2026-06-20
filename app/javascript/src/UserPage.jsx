import React from "react";
import "./home.scss";

class UserPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tweets: [],
      loading: true,
    };
  }

  componentDidMount() {
    fetch(`/api/users/${this.props.username}/tweets`)
      .then((res) => res.json())
      .then((data) => {
        this.setState({ tweets: data.tweets, loading: false });
      })
      .catch(() => {
        this.setState({ loading: false });
      });
  }

  render() {
    const { tweets, loading } = this.state;

    return (
      <div className="home-container">
        <a href="/">← Back to feed</a>
        <h1 className="home-title">@{this.props.username}</h1>

        {loading && <p>Loading tweets…</p>}
        {!loading && tweets.length === 0 && <p>No tweets yet.</p>}

        {tweets.map((tweet) => (
          <div className="tweet-card" key={tweet.id}>
            {tweet.message}
          </div>
        ))}
      </div>
    );
  }
}

export default UserPage;