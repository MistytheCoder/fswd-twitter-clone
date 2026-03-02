import React, { useEffect, useState } from "react";

const Feed = () => {
  const [tweets, setTweets] = useState([]);

  useEffect(() => {
    fetch("/tweets")
      .then(res => res.json())
      .then(data => {
        console.log("Fetched tweets:", data);
        setTweets(data);
      });
  }, []);

  return (
    <div>
      <h2 className="feed-title">Latest Tweets</h2>
      {tweets.map((tweet) => (
        <div className="tweet-card" key={tweet.id}>
          <strong>@{tweet.username}</strong>: {tweet.message}
        </div>
      ))}
    </div>
  );
};

export default Feed;
