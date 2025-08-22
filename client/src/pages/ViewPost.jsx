import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { PostAPI } from "../services/api.js";

export default function ViewPost() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    PostAPI.get(id)
      .then(setPost)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading…</p>;
  if (!post) return <p>Post not found</p>;

  return (
    <article>
      <h2>{post.title}</h2>
      <p className="muted">by {post.author || "Anonymous"}</p>
      <p style={{ whiteSpace: "pre-wrap" }}>{post.content}</p>
      <div className="actions">
        <Link to="/" className="btn secondary">Back</Link>
      </div>
    </article>
  );
}
