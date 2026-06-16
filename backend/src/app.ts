import cors from 'cors';
import express from 'express';
import reportRoutes from './routes/report.routes';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173'
  })
);
app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ success: true, message: 'API is running' });
});

app.use('/reports', reportRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
