import { Link } from "react-router-dom";

export default function PostCard({ post, onDelete }) {
  return (
    <article className="card">
      <h3>{post.title}</h3>
      <p className="meta">
        by {post.author || "Anonymous"} ·{" "}
        {new Date(post.createdAt).toLocaleDateString()}
      </p>
      <p className="preview">
        {post.content.slice(0, 120)}
        {post.content.length > 120 ? "…" : ""}
      </p>
      <div className="actions">
        <Link to={`/posts/${post._id}`} className="btn small">View</Link>
        <Link to={`/posts/${post._id}/edit`} className="btn secondary small">Edit</Link>
        <button
          onClick={() => onDelete(post._id)}
          className="btn danger small"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
