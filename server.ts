import express from 'express';
import type { Request, Response } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(express.json({ limit: '64kb' }));

// Safe baseline security headers without breaking iframe previews
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d\s\-()]{7,20}$/;

// Lightweight in-memory rate limit: max 8 enquiry attempts per IP per 15 minutes
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 8;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= RATE_MAX) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

app.post('/api/enquiries', (req: Request, res: Response) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(clientIp)) {
    res.status(429).json({
      error: 'Too many enquiries submitted from this address. Please wait a few minutes and try again.',
    });
    return;
  }

  // Honeypot spam guard
  const honeypot = sanitizeText(req.body?.website, 200);
  if (honeypot) {
    res.status(200).json({
      referenceId: `AZ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      submittedAt: new Date().toISOString(),
      deliveryMode: 'smtp-pending',
      note: 'Thank you. Your submission has been received.',
    });
    return;
  }

  const name = sanitizeText(req.body?.name, 120);
  const email = sanitizeText(req.body?.email, 160);
  const phone = sanitizeText(req.body?.phone, 40);
  const company = sanitizeText(req.body?.company, 140);
  const subject = sanitizeText(req.body?.subject, 160);
  const message = sanitizeText(req.body?.message, 3000);

  const fieldErrors: Record<string, string> = {};

  if (!name || name.length < 2) {
    fieldErrors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!email || !EMAIL_RE.test(email)) {
    fieldErrors.email = 'Please enter a valid business email address.';
  }
  if (phone && !PHONE_RE.test(phone)) {
    fieldErrors.phone = 'Please enter a valid phone number or leave this field blank.';
  }
  if (!subject || subject.length < 3) {
    fieldErrors.subject = 'Please specify a subject for your enquiry.';
  }
  if (!message || message.length < 15) {
    fieldErrors.message = 'Please provide a brief message (at least 15 characters).';
  }

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      error: 'Please review the highlighted fields and try again.',
      fieldErrors,
    });
    return;
  }

  const referenceId = `AZ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  // Persist locally only when writable; never fail the request on read-only containers
  try {
    const dataDir = path.resolve(__dirname, '.data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const logLine = JSON.stringify({
      referenceId,
      submittedAt,
      name,
      email,
      phone,
      company,
      subject,
      message,
    });
    fs.appendFileSync(path.join(dataDir, 'enquiries.ndjson'), `${logLine}\n`, 'utf8');
  } catch {
    // Container filesystem may be ephemeral or read-only
  }

  res.status(201).json({
    referenceId,
    submittedAt,
    deliveryMode: 'smtp-pending',
    note:
      'Your enquiry passed server validation and was recorded with the reference ID above. Live email forwarding is not yet connected in this preview environment—configure SMTP credentials during production deployment to aziwainfosys.com.',
  });
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found' });
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AZIWA INFOSYSTEMS server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
