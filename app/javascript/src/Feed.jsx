import React from "react";
import { safeCredentials } from "./fetchHelper";

class Feed extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tweets: [],
      message: "",
    };
    this.fetchTweets = this.fetchTweets.bind(this);
    this.handlePost = this.handlePost.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
  }

  componentDidMount() {
    this.fetchTweets();
  }

  fetchTweets() {
    fetch("/api/tweets", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => this.setState({ tweets: data.tweets || [] }));
  }

  handlePost(e) {
    e.preventDefault();
    const { message } = this.state;
    if (!message.trim()) return;

    fetch("/api/tweets", safeCredentials({
      method: "POST",
      body: JSON.stringify({ tweet: { message } }),
    }))
      .then((res) => res.json())
      .then(() => {
        this.setState({ message: "" });
        this.fetchTweets();
      });
  }

  handleDelete(id) {
    fetch(`/api/tweets/${id}`, safeCredentials({ method: "DELETE" }))
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          this.setState((prev) => ({
            tweets: prev.tweets.filter((t) => t.id !== id),
          }));
        }
      });
  }

  render() {
    const { tweets, message } = this.state;
    const { currentUsername } = this.props;

    return (
      <div>
        <form onSubmit={this.handlePost} className="mb-4">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="What's happening?"
              value={message}
              onChange={(e) => this.setState({ message: e.target.value })}
            />
            <button type="submit" className="btn btn-primary">Post</button>
          </div>
        </form>

        <h2>Latest Tweets</h2>
        {tweets.map((tweet) => (
          <div className="tweet-card d-flex justify-content-between align-items-start" key={tweet.id}>
            <span>
              <a href={`/${tweet.username}`}>@{tweet.username}</a>: {tweet.message}
            </span>
            {tweet.username === currentUsername && (
              <button
                className="btn btn-danger btn-sm ms-2"
                onClick={() => this.handleDelete(tweet.id)}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    );
  }
}

export default Feed;
