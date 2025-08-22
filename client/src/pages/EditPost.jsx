import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PostForm from '../components/PostForm.jsx';
import { PostAPI } from '../services/api.js';

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    PostAPI.get(id).then(setInitial);
  }, [id]);

  if (!initial) return <p>Loading…</p>;

  async function update(data) {
    await PostAPI.update(id, data);
    navigate(`/posts/${id}`);
  }

  return <div><h2>Edit Post</h2><PostForm initial={initial} onSubmit={update} /></div>;
}
