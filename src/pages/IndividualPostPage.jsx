import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import CommentForm from "../components/CommentForm.jsx";

const API = "https://jsonplaceholder.typicode.com";

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default function IndividualPostPage() {
  const { postId } = useParams();
  const { user, isLoggedIn } = useAuth();
  const location = useLocation();

  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [comments, setComments] = useState([]);

  const [loadingPost, setLoadingPost] = useState(true);
  const [loadingComments, setLoadingComments] = useState(true);
  const [postError, setPostError] = useState("");
  const [commentsError, setCommentsError] = useState("");

  // get the post whenever the id in the url changes
  useEffect(() => {
    setLoadingPost(true);
    setPostError("");
    setPost(null);
    setAuthor(null);

    fetch(`${API}/posts/${postId}`)
      .then((response) => {
        if (response.status === 404) throw new Error("not-found");
        if (!response.ok) throw new Error("Bad response from server");
        return response.json();
      })
      .then((data) => {
        setPost(data);
        setLoadingPost(false);
      })
      .catch((err) => {
        if (err.message !== "not-found") console.error("Error fetching post:", err);
        setPostError(err.message === "not-found" ? "not-found" : "failed");
        setLoadingPost(false);
      });
  }, [postId]);

  // once we have the post we know the userId, so get the author
  useEffect(() => {
    if (!post) return;

    fetch(`${API}/users/${post.userId}`)
      .then((response) => {
        if (!response.ok) throw new Error("Bad response from server");
        return response.json();
      })
      .then((data) => setAuthor(data))
      .catch((err) => console.error("Error fetching user:", err));
  }, [post]);

  // comments for this post
  useEffect(() => {
    setLoadingComments(true);
    setCommentsError("");
    setComments([]);

    fetch(`${API}/posts/${postId}/comments`)
      .then((response) => {
        if (!response.ok) throw new Error("Bad response from server");
        return response.json();
      })
      .then((data) => {
        setComments(data);
        setLoadingComments(false);
      })
      .catch((err) => {
        console.error("Error fetching comments:", err);
        setCommentsError("Comments could not be loaded right now.");
        setLoadingComments(false);
      });
  }, [postId]);

  function handleCommentPosted(newComment) {
    setComments((current) => [...current, newComment]);
  }

  if (loadingPost) {
    return (
      <div className="page-container">
        <div className="loading" role="status">
          <span className="spinner" aria-hidden="true"></span>
          Loading post...
        </div>
      </div>
    );
  }

  if (postError) {
    return (
      <div className="page-container">
        <section className="empty-state">
          <h1>{postError === "not-found" ? "Post not found" : "Something went wrong"}</h1>
          <p>
            {postError === "not-found"
              ? "That blog post does not exist."
              : "The post could not be loaded. Please try again later."}
          </p>
          <Link className="button button-primary" to="/posts">Back to Blog Posts</Link>
        </section>
      </div>
    );
  }

  return (
    <div className="page-container article-page">
      <Link className="back-link" to="/posts">← All blog posts</Link>
      <article className="article-content">
        <div className="article-heading">
          <span className="eyebrow">BLOG POST</span>
          <h1>{capitalize(post.title)}</h1>
          {author ? (
            <div className="author-box">
              <div className="comment-avatar" aria-hidden="true">{author.name.charAt(0)}</div>
              <div>
                <p className="author-name">By {author.name}</p>
                <p className="author-details">
                  <a href={`mailto:${author.email}`}>{author.email}</a>
                </p>
              </div>
            </div>
          ) : (
            <p className="article-meta">Loading author...</p>
          )}
        </div>
        <div className="article-body">
          {post.body.split("\n").map((line, index) => <p key={index}>{capitalize(line)}</p>)}
        </div>
      </article>

      <section className="comments-section" aria-labelledby="comments-heading">
        <div className="section-heading">
          <span className="eyebrow">JOIN THE CONVERSATION</span>
          <h2 id="comments-heading">Comments ({comments.length})</h2>
        </div>

        {loadingComments && (
          <div className="loading" role="status">
            <span className="spinner" aria-hidden="true"></span>
            Loading comments...
          </div>
        )}

        {commentsError && <div className="error-message" role="alert">{commentsError}</div>}

        {!loadingComments && !commentsError && comments.length === 0 && (
          <p className="no-comments">No comments yet. Be the first to comment!</p>
        )}

        {comments.length > 0 && (
          <div className="comment-list">
            {comments.map((item) => (
              <article className="comment-item" key={item.id}>
                <div className="comment-avatar" aria-hidden="true">{item.name.charAt(0).toUpperCase()}</div>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="comment-form-wrap">
          <h3>Leave a comment</h3>
          {isLoggedIn ? (
            <CommentForm postId={postId} username={user.username} onCommentPosted={handleCommentPosted} />
          ) : (
            <div className="login-prompt">
              <p>You need to be logged in to leave a comment.</p>
              <Link className="button button-primary" to="/login" state={{ from: location.pathname }}>Log in to comment</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
