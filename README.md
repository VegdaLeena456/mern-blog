# 📝 MERN Blog

This is a simple **blog application** built with **MongoDB, Express, React, and Node.js (MERN stack)**.  
It allows users to **create, read, update, and delete (CRUD)** blog posts.

---

## 🚀 How to Run

1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/mern-blog.git
   cd mern-blog


2. Setup backend:

   ```bash
   cd server
   npm install
   ```

   Create `server/.env` with:

   ```
   MONGODB_URI=<your-mongodb-atlas-uri>
   PORT=5000
   ```

   Run server:

   ```bash
   npm run dev
   ```

3. Set up frontend:

   ```bash
   cd ../client
   npm install
   ```

   Create `client/.env` with:

   ```
   VITE_API_URL=http://localhost:5000/api
   ```

   Run frontend:

   ```bash
   npm run dev
   ```

* Frontend → [http://localhost:5173](http://localhost:5173)
* Backend → [http://localhost:5000/api](http://localhost:5000/api)

---

##  API Routes

* `GET /api/posts` → all posts
* `POST /api/posts` → create new post
* `PUT /api/posts/:id` → update post
* `DELETE /api/posts/:id` → delete post

---

## 🙌 Author

Project by [Leena Vegda](https://github.com/VegdaLeena456)

```

