import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

const app = express();

import authRoutes from './routes/auth.routes';
import apiRoutes from './routes/api.routes';

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Basic health-check route
app.get('/health', (req, res) => {
  res.status(200).json({ message: 'VitalCore API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api', apiRoutes);

export default app;
