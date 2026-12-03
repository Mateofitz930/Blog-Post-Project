import { useState } from "react";

export default function CommentForm({ postId, username, onCommentPosted }) {
  const [comment, setComment] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const cleanComment = comment.trim();

    if (!cleanComment) {
      setFormError("Please write a comment before submitting.");
      return;
    }

    setFormError("");
    setSubmitting(true);

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify({
        postId: Number(postId),
        name: username,
        body: cleanComment
      })
    })
      .then((response) => {
        if (!response.ok) throw new Error("Could not post comment");
        return response.json();
      })
      .then((data) => {
        onCommentPosted({ ...data, id: `new-${Date.now()}` });
        setComment("");
        setSubmitting(false);
      })
      .catch((err) => {
        console.error("Error posting comment:", err);
        setFormError("Something went wrong and your comment was not posted. Please try again.");
        setSubmitting(false);
      });
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit} noValidate>
      <p className="commenting-as">Commenting as <strong>{username}</strong></p>
      <div className="field">
        <label htmlFor="comment-text">Comment</label>
        <textarea
          id="comment-text"
          name="comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="Write your comment..."
          rows="4"
          maxLength={1000}
        />
      </div>
      {formError && <p className="form-error" role="alert">{formError}</p>}
      <button className="button button-primary" type="submit" disabled={submitting}>
        {submitting ? "Posting..." : "Submit Comment"}
      </button>
    </form>
  );
}
