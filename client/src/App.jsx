import { Routes, Route } from 'react-router-dom';
import Navbar from './components/NavBar.jsx';
import Home from './pages/Home.jsx';
import NewPost from './pages/NewPost.jsx';
import EditPost from './pages/EditPost.jsx';
import ViewPost from './pages/ViewPost.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts/new" element={<NewPost />} />
          <Route path="/posts/:id/edit" element={<EditPost />} />
          <Route path="/posts/:id" element={<ViewPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}
