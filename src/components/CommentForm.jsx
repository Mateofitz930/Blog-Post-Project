import { useState } from "react";

export default function CommentForm({ postId, onCommentPosted }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const cleanName = name.trim();
    const cleanComment = comment.trim();

    // make sure neither field is empty (or just spaces)
    if (!cleanName || !cleanComment) {
      setFormError("Please fill out both your name and your comment.");
      return;
    }

    setFormError("");
    setSubmitting(true);

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify({
        postId: Number(postId),
        name: cleanName,
        body: cleanComment
      })
    })
      .then((response) => {
        if (!response.ok) throw new Error("Could not post comment");
        return response.json();
      })
      .then((data) => {
        // jsonplaceholder doesn't really save anything and always sends back
        // the same id, so I make my own id to use as the react key
        onCommentPosted({ ...data, id: `new-${Date.now()}` });
        setName("");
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
      <div className="field">
        <label htmlFor="comment-name">Name</label>
        <input
          id="comment-name"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
          maxLength={60}
        />
      </div>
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
