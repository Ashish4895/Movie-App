import express from 'express';
import { connectDB } from './db/db.js';
import movieRoutes from './Routes/movie.routes.js';
import authRoutes from './Routes/auth.routes.js';
import errorHandler from './middleware/errorHandler.js';
import authMiddleware from './middleware/auth.js';

const app = express();
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/movies', authMiddleware, movieRoutes); // Protect movie routes

// Error handler
app.use(errorHandler);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});