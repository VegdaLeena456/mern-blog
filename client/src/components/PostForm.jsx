import { useState } from "react";

export default function PostForm({
  initial = { title: "", author: "", content: "" },
  onSubmit,
}) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      setError("Title and Content are required");
      return;
    }
    setError("");
    await onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      {error && <div className="error">{error}</div>}

      <label>
        Title
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter blog title"
        />
      </label>

      <label>
        Author
        <input
          type="text"
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="Your name"
        />
      </label>

      <label>
        Content
        <textarea
          name="content"
          rows={10}
          value={form.content}
          onChange={handleChange}
          placeholder="Write your blog post here..."
        />
      </label>

      <button className="btn">Save</button>
    </form>
  );
}
