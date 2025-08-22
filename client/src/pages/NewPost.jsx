import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm.jsx";
import { PostAPI } from "../services/api.js";

export default function NewPost() {
  const navigate = useNavigate();

async function create(data) {
  const post = await PostAPI.create(data);
  console.log("Created:", post); // debug
  navigate("/"); // go back to Home, which fetches posts again
}


  return (
    <div className="container">
      <h2>New Post</h2>
      <PostForm onSubmit={create} />
    </div>
  );
}
