import { useEffect, useState } from "react";
import { PostAPI } from "../services/api.js";
import PostCard from "../components/PostCard.jsx";
import { useLocation } from "react-router-dom";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    fetchPosts();
  }, [location.pathname]);

  async function fetchPosts() {
    setLoading(true);
    try {
      const data = await PostAPI.list();
      if (Array.isArray(data)) setPosts(data);
      else if (data.posts && Array.isArray(data.posts)) setPosts(data.posts);
      else setPosts([]);
    } catch (err) {
      console.error("Error fetching posts:", err);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this post?")) return;
    try {
      await PostAPI.remove(id);
      setPosts(posts.filter((p) => p._id !== id)); // update UI immediately
    } catch (err) {
      console.error("Error deleting:", err);
    }
  }

  if (loading) return <p>Loading…</p>;
  if (!posts.length) return <p>No posts yet. Click “New Post” to add one.</p>;

  return (
    <div className="container">
      {posts.map((p) => (
        <PostCard key={p._id} post={p} onDelete={handleDelete} />
      ))}
    </div>
  );
}
