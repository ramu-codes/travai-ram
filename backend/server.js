/**
 * File: server.js
 * Purpose: Configures Express, mounts API routes and starts TravAI after MongoDB connects.
 * Dependencies: config/database.js, route modules and global error middleware.
 * Workflow: HTTP request -> security middleware -> route -> controller -> model/service.
 * Security: Uses an allowlisted CORS origin, bounded bodies, headers and rate limits.
 */
const path = require('path');
require('dotenv').config({ path: [path.join(__dirname, '.env.local'), path.join(__dirname, '.env')] });
const express = require('express');
const cors = require('cors');
const { connectDatabase, disconnectDatabase } = require('./config/database');
const { apiLimiter } = require('./middleware/rateLimiters');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
const port = Number(process.env.PORT) || 3001;
const clientOrigins = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map((value) => value.trim());

app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  });
  next();
});
app.use(cors({ origin(origin, callback) { callback(null, !origin || clientOrigins.includes(origin)); }, credentials: false }));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), { fallthrough: false, maxAge: '1d' }));
app.use('/api', apiLimiter);

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'travai-api', version: '2.0.0' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/places', require('./routes/placeRoutes'));
app.use('/api/states', require('./routes/stateRoutes'));
app.use('/api/blogs', require('./routes/blogRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/trips', require('./routes/tripRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/upload', require('./routes/uploadRoutes'));

app.use(notFound);
app.use(errorHandler);

let server;
async function startServer() {
  await connectDatabase();
  server = app.listen(port, () => console.log(`TravAI API listening on port ${port}`));
}

async function shutdown(signal) {
  console.log(`${signal} received; closing TravAI API.`);
  if (server) await new Promise((resolve) => server.close(resolve));
  await disconnectDatabase();
  process.exit(0);
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('TravAI API failed to start:', error.message);
    process.exit(1);
  });
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

module.exports = { app, startServer };
