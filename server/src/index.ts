import express from 'express';
import cors from 'cors';
import config from './config/config';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});
