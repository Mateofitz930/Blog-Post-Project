import { useEffect, useState } from "react";
import { Link } from "react-router";

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default function BlogPostCard({ post }) {
  const [author, setAuthor] = useState("");
  const preview = post.body.replace(/\n/g, " ").slice(0, 100) + "...";

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`)
      .then((response) => response.json())
      .then((user) => setAuthor(user.name))
      .catch((error) => console.error("Error fetching author:", error));
  }, [post.userId]);

  return (
    <article className="post-card">
      <div className="post-card-top">
        <span className="eyebrow">BLOG POST</span>
        <span className="post-date">Post #{post.id}</span>
      </div>
      <h2><Link to={`/posts/${post.id}`}>{capitalize(post.title)}</Link></h2>
      <p className="post-excerpt">{capitalize(preview)}</p>
      <div className="post-card-bottom">
        <span className="author-line">By {author || "..."}</span>
        <Link className="text-link" to={`/posts/${post.id}`}>Read full post <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
