import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import announcementRoutes from './routes/announcementsRoutes.js';
import galleryRoutes from './routes/galleryRoutes.js';

const app = express();

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://kwarachurch.vercel.app',
  ],
}));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/gallery', galleryRoutes);

const port = process.env.PORT || 5000;

connectDB()
  .then(() => {
    console.log('MongoDB connected');
    app.listen(port, () => console.log(`API running on port ${port}`));
  })
  .catch((err) => {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  });