import { useEffect, useState } from "react";
import BlogPostCard from "../components/BlogPostCard.jsx";

export default function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        if (!response.ok) throw new Error("Bad response from server");
        return response.json();
      })
      .then((data) => {
        setPosts(data.slice(0, 3));
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching posts:", err);
        setError("Sorry, the blog posts could not be loaded. Please try again later.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="page-container">
      <section className="page-intro">
        <span className="eyebrow">NOTES, IDEAS & LEARNING</span>
        <h1>Latest Blog Posts</h1>
        <p>Thoughts on programming, web development, and learning by building.</p>
      </section>

      {loading && (
        <div className="loading" role="status">
          <span className="spinner" aria-hidden="true"></span>
          Loading posts...
        </div>
      )}

      {error && <div className="error-message" role="alert">{error}</div>}

      {!loading && !error && (
        <section className="post-list" aria-label="All blog posts">
          {posts.map((post) => <BlogPostCard key={post.id} post={post} />)}
        </section>
      )}
    </div>
  );
}
