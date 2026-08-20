import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

// Import route files here
// import authRoutes from './routes/auth.route.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN,
    credentials: true,
  })
);

// Health check
app.get('/', (_req, res) => res.send('Server is Running...'));

// Mount routes here
// app.use('/api/auth', authRoutes);

export default app;
