const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
require('dotenv').config(); // Fallback if .env is placed in project root

const {
  securityHeadersMiddleware,
  createCorsOptions,
  createRateLimiter
} = require('./middleware/security');

const contactRouter = require('./routes/contact');
const chatRouter = require('./routes/chat');

const app = express();
const PORT = process.env.PORT || 5000;

// Disable Express server fingerprint & trust first proxy (Vercel/Render/Nginx) for accurate rate-limit IPs
app.disable('x-powered-by');
app.set('trust proxy', 1);

// Defensive Security Headers
app.use(securityHeadersMiddleware);

// Strict CORS Policy
app.use(cors(createCorsOptions()));

// Strict Body Parsing Limits (Protects against oversized JSON payload DoS)
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: false, limit: '16kb' }));

// Endpoint-Specific & Global Rate Limiters
const globalApiLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 100,
  message: 'Too many API requests. Please wait a minute before trying again.'
});

const chatLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 20,
  message: 'Chat rate limit reached. Please wait a minute before sending more messages.'
});

const contactLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 5,
  message: 'Too many contact submissions. Please wait a few minutes or email hemshukla46@gmail.com directly.'
});

app.use('/api', globalApiLimiter);

// API Routes
app.use('/api/contact', contactLimiter, contactRouter);
app.use('/api/chat', chatLimiter, chatRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    app: 'Hem Shukla Portfolio Backend API',
    uptime: `${Math.floor(process.uptime())}s`,
    timestamp: new Date().toISOString()
  });
});

// Unknown API routes return clean JSON 404 (never fall through to index.html)
app.use('/api/*', (req, res) => {
  return res.status(404).json({
    success: false,
    error: 'API endpoint not found.'
  });
});

// Optional backend-only mode on Render (set BACKEND_ONLY=true when frontend is hosted on Vercel)
const isBackendOnly = String(process.env.BACKEND_ONLY || '').toLowerCase() === 'true';

if (isBackendOnly) {
  app.get('/', (req, res) => {
    return res.status(200).json({
      service: 'Hem Shukla Portfolio Backend API',
      status: 'ok',
      endpoints: ['/api/health', '/api/chat', '/api/contact']
    });
  });
} else {
  // Serve frontend static files (ignore dotfiles, prevent stale caching of HTML/JS/CSS)
  const frontendDir = path.join(__dirname, '..', 'frontend');
  app.use(
    express.static(frontendDir, {
      dotfiles: 'ignore',
      etag: true,
      setHeaders(res, filePath) {
        if (/\.(html|js|css)$/i.test(filePath)) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        } else {
          res.setHeader('Cache-Control', 'public, max-age=86400');
        }
      }
    })
  );

  // Fallback to index.html for client-side routing
  app.get('*', (req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.sendFile(path.join(frontendDir, 'index.html'));
  });
}

// Hardened Error Handler (Never leak stack traces or internal errors to clients)
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, error: 'Invalid JSON payload.' });
  }
  if (err && err.type === 'entity.too.large') {
    return res.status(413).json({ success: false, error: 'Payload too large.' });
  }
  if (err && err.statusCode === 403) {
    return res.status(403).json({ success: false, error: 'Forbidden.' });
  }

  console.error('[Server Error]', err ? err.message : 'Unknown error');
  return res.status(500).json({ success: false, error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`🚀 Hem Shukla Portfolio Server is running!`);
  console.log(`📍 Local URL: http://localhost:${PORT}`);
  console.log(`📍 Contact API: http://localhost:${PORT}/api/contact`);
  console.log(`📍 AI Chat API: http://localhost:${PORT}/api/chat`);
  console.log(`📍 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🛡️ Security: Strict CSP, Headers, CORS & Rate Limiting active`);
  console.log(`===============================================`);
});

module.exports = app;
