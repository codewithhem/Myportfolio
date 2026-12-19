/**
 * Security Middleware Suite
 * Provides strict HTTP security headers (CSP, clickjacking, MIME-sniffing, HSTS),
 * CORS origin validation, sliding-window rate limiting, and timing-safe comparisons.
 */

const crypto = require('crypto');

const CSP_DIRECTIVES = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'"
].join('; ');

/**
 * Sets defensive HTTP response headers on every response.
 */
function securityHeadersMiddleware(req, res, next) {
  res.setHeader('Content-Security-Policy', CSP_DIRECTIVES);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '0');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  // Allow Vercel-hosted frontend origins to read CORS-approved API responses from Render
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');

  if (req.secure || req.headers['x-forwarded-proto'] === 'https') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }

  next();
}

/**
 * Builds strict CORS options allowing same-origin, localhost dev, and configured production domains.
 */
function createCorsOptions() {
  const configured = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  configured.push('https://hemshukla.in', 'https://www.hemshukla.in');

  if (process.env.VERCEL_URL) {
    configured.push(`https://${process.env.VERCEL_URL.trim()}`);
  }
  if (process.env.RENDER_EXTERNAL_URL) {
    configured.push(process.env.RENDER_EXTERNAL_URL.trim().replace(/\/+$/, ''));
  }

  return {
    origin(origin, callback) {
      // Allow same-origin browser requests or non-browser tools (no Origin header)
      if (!origin) return callback(null, true);

      const cleanOrigin = origin.replace(/\/+$/, '');
      const isLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(cleanOrigin);

      if (isLocalhost || configured.includes(cleanOrigin)) {
        return callback(null, true);
      }

      const corsErr = new Error('CORS origin not allowed');
      corsErr.statusCode = 403;
      return callback(corsErr);
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'x-admin-key'],
    maxAge: 600
  };
}

/**
 * Sliding-window in-memory rate limiter with memory-bound eviction.
 */
function createRateLimiter({ windowMs, maxRequests, message }) {
  const store = new Map();
  const MAX_TRACKED_IPS = 10000;

  // Periodic background cleanup (unref so it never blocks process shutdown)
  const cleanupTimer = setInterval(() => {
    const cutoff = Date.now() - windowMs;
    for (const [key, timestamps] of store.entries()) {
      const fresh = timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) {
        store.delete(key);
      } else {
        store.set(key, fresh);
      }
    }
  }, Math.max(30000, Math.min(windowMs, 300000)));
  if (typeof cleanupTimer.unref === 'function') cleanupTimer.unref();

  return function rateLimitMiddleware(req, res, next) {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    const now = Date.now();
    const cutoff = now - windowMs;

    if (!store.has(ip) && store.size >= MAX_TRACKED_IPS) {
      // Evict oldest tracked entry to avoid memory exhaustion under IP spoofing
      const oldestKey = store.keys().next().value;
      if (oldestKey !== undefined) store.delete(oldestKey);
    }

    const recent = (store.get(ip) || []).filter((t) => t > cutoff);

    if (recent.length >= maxRequests) {
      const oldest = recent[0] || now;
      const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.setHeader('X-RateLimit-Limit', String(maxRequests));
      res.setHeader('X-RateLimit-Remaining', '0');
      return res.status(429).json({
        success: false,
        error: message || 'Too many requests. Please slow down and try again shortly.',
        retryAfterSeconds: retryAfterSec
      });
    }

    recent.push(now);
    store.set(ip, recent);

    res.setHeader('X-RateLimit-Limit', String(maxRequests));
    res.setHeader('X-RateLimit-Remaining', String(Math.max(0, maxRequests - recent.length)));
    return next();
  };
}

/**
 * Timing-safe string equality check via SHA-256 digests.
 */
function timingSafeEqualString(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !a || !b) return false;
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Escapes HTML special characters to neutralize XSS / HTML injection.
 */
function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Strips ASCII control characters & CRLF sequences to prevent header injection.
 */
function stripControlChars(str, allowNewlines = false) {
  if (typeof str !== 'string') return '';
  if (allowNewlines) {
    return str.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  }
  return str.replace(/[\r\n\x00-\x1F\x7F]/g, ' ').replace(/\s+/g, ' ');
}

module.exports = {
  securityHeadersMiddleware,
  createCorsOptions,
  createRateLimiter,
  timingSafeEqualString,
  escapeHtml,
  stripControlChars
};
