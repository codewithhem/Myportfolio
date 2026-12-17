const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const {
  escapeHtml,
  stripControlChars,
  timingSafeEqualString
} = require('../middleware/security');

// Bounded in-memory inquiry store (prevents unbounded memory growth)
const MAX_STORED_INQUIRIES = 100;
const inquiries = [];

router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  // Strict type checks
  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string' ||
    (subject !== undefined && typeof subject !== 'string')
  ) {
    return res.status(400).json({
      success: false,
      error: 'Invalid input types.'
    });
  }

  const cleanName = stripControlChars(name, false).trim();
  const cleanEmail = stripControlChars(email, false).trim().toLowerCase();
  const cleanSubject = stripControlChars(subject || 'Portfolio Inquiry', false).trim();
  const cleanMessage = stripControlChars(message, true).trim();

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return res.status(400).json({
      success: false,
      error: 'Please provide name, email, and message.'
    });
  }

  // Length limits
  if (cleanName.length > 100 || cleanEmail.length > 160 || cleanSubject.length > 150 || cleanMessage.length > 2000) {
    return res.status(400).json({
      success: false,
      error: 'One or more fields exceed the allowed character limit.'
    });
  }

  // Strict email pattern validation (rejects header injection chars)
  const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
  if (!emailRegex.test(cleanEmail) || /[\r\n]/.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address.'
    });
  }

  const record = {
    id: Date.now(),
    name: cleanName,
    email: cleanEmail,
    subject: cleanSubject || 'Portfolio Inquiry',
    message: cleanMessage,
    receivedAt: new Date().toISOString()
  };

  inquiries.push(record);
  if (inquiries.length > MAX_STORED_INQUIRIES) {
    inquiries.shift();
  }

  console.log(`[Contact Inquiry Received] Subject: ${record.subject} | At: ${record.receivedAt}`);

  // Optional: Send email via SMTP if credentials are configured in .env
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const safeNameHtml = escapeHtml(record.name);
      const safeEmailHtml = escapeHtml(record.email);
      const safeSubjectHtml = escapeHtml(record.subject);
      const safeMessageHtml = escapeHtml(record.message);

      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        replyTo: record.email,
        to: process.env.RECEIVER_EMAIL || 'hemshukla46@gmail.com',
        subject: `[Portfolio Inquiry] ${record.subject}`,
        text: `Name: ${record.name}\nEmail: ${record.email}\nDate: ${record.receivedAt}\n\nMessage:\n${record.message}`,
        html: `
          <div style="font-family: sans-serif; line-height: 1.6; color: #111;">
            <h2>New Portfolio Contact Form Inquiry</h2>
            <p><strong>Name:</strong> ${safeNameHtml}</p>
            <p><strong>Email:</strong> <a href="mailto:${safeEmailHtml}">${safeEmailHtml}</a></p>
            <p><strong>Subject:</strong> ${safeSubjectHtml}</p>
            <p><strong>Date:</strong> ${escapeHtml(record.receivedAt)}</p>
            <hr style="border: 0; border-top: 1px solid #eee;" />
            <h3>Message:</h3>
            <p style="white-space: pre-wrap; background: #f9f9f9; padding: 12px; border-radius: 6px;">${safeMessageHtml}</p>
          </div>
        `
      });
      console.log(`[Email Dispatch] Email successfully forwarded.`);
    } catch (err) {
      console.error('[Email Dispatch Error]', err.message);
    }
  }

  return res.status(200).json({
    success: true,
    message: 'Thank you for reaching out! Hem has received your message.'
  });
});

// Protected admin endpoint — requires matching x-admin-key header when ADMIN_API_KEY is set
router.get('/', (req, res) => {
  const configuredAdminKey = process.env.ADMIN_API_KEY;
  if (!configuredAdminKey) {
    return res.status(403).json({
      success: false,
      error: 'Admin access is disabled.'
    });
  }

  const providedKey = req.get('x-admin-key') || '';
  if (!timingSafeEqualString(providedKey, configuredAdminKey)) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized.'
    });
  }

  return res.json({
    total: inquiries.length,
    inquiries: inquiries.slice(-20)
  });
});

module.exports = router;
