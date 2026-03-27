import React, { useState, useEffect } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [userId, setUserId] = useState("all");

  const fetchPosts = () => {
    axios.get("https://dummyjson.com/posts")
      .then(res => {
        setPosts(res.data.posts);
        setFiltered(res.data.posts);
      })
      .catch(() => {
        alert("Error fetching posts");
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleFilter = (e) => {
    const value = e.target.value;
    setUserId(value);

    if (value === "all") {
      setFiltered(posts);
    } else {
      setFiltered(posts.filter(post => post.userId == value));
    }
  };

  return (
    <div>
      <h2>Fake API Posts</h2>

      <select onChange={handleFilter} value={userId}>
        <option value="all">All Users</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>

      <button onClick={fetchPosts}>Refresh</button>

      {filtered.map(post => (
        <div key={post.id} className="card">
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <p>User: {post.userId}</p>
        </div>
      ))}
    </div>
  );
}

export default FakePostList;