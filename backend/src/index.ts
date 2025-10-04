import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import projectsRouter from './routes/projects';
import blogsRouter from './routes/blogs';
import constantsRouter from './routes/constants';
import analyticsRouter from './routes/analytics';
import scoresRouter from './routes/scores';
import contactRouter from './routes/contact';

const app = new Hono();

// Middleware
app.use('*', logger());
app.use(
  '*',
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
  })
);

// Health check
app.get('/', (c) => {
  return c.json({ status: 'ok', message: 'Portfolio API is running' });
});

// Routes
app.route('/api/projects', projectsRouter);
app.route('/api/blogs', blogsRouter);
app.route('/api/constants', constantsRouter);
app.route('/api/analytics', analyticsRouter);
app.route('/api/scores', scoresRouter);
app.route('/api/contact', contactRouter);

// 404 handler
app.notFound((c) => {
  return c.json({ error: 'Not Found' }, 404);
});

// Error handler
app.onError((err, c) => {
  console.error('Error:', err);
  return c.json({ error: 'Internal Server Error' }, 500);
});

const port = parseInt(process.env.PORT || '3001');
console.log(`Server is running on port ${port}`);

export default {
  port,
  fetch: app.fetch,
};
