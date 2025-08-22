import 'dotenv/config';
import { connectDB } from './db.js';
import app from './app.js';

const port = process.env.PORT || 5000;

connectDB(process.env.MONGODB_URI)
  .then(() => {
    app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));
  })
  .catch(err => {
    console.error('MongoDB connection failed', err);
    process.exit(1);
  });
