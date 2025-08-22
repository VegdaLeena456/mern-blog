import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import postRoutes from './routes/post.routes.js';
import { errorHandler } from './middlewares/error.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/posts', postRoutes);

app.use(errorHandler);

export default app;
