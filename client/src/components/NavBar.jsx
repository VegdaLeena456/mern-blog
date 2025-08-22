import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-inner container">
        <Link to="/" className="brand">MyBlog</Link>
        <div>
          <Link to="/" className="btn secondary">Home</Link>
          <Link to="/posts/new" className="btn">New Post</Link>
        </div>
      </div>
    </nav>
  );
}
