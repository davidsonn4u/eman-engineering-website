import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ContactSubmission {
  id: string;
  firstName: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

interface QuoteSubmission {
  id: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  details: string;
  createdAt: string;
}

const DATA_DIR = path.resolve(__dirname, '.data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

function saveSubmissionRecord(type: 'contact' | 'quote' | 'subscriber', record: unknown) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    let store: { contacts: ContactSubmission[]; quotes: QuoteSubmission[]; subscribers: string[] } = {
      contacts: [],
      quotes: [],
      subscribers: [],
    };
    if (fs.existsSync(SUBMISSIONS_FILE)) {
      store = JSON.parse(fs.readFileSync(SUBMISSIONS_FILE, 'utf8'));
    }
    if (type === 'contact') store.contacts.push(record as ContactSubmission);
    if (type === 'quote') store.quotes.push(record as QuoteSubmission);
    if (type === 'subscriber' && typeof record === 'string' && !store.subscribers.includes(record)) {
      store.subscribers.push(record);
    }
    fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(store, null, 2));
  } catch (err) {
    console.error('Failed to persist submission:', err);
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '100kb' }));

  app.post('/api/contact', (req, res) => {
    const firstName = String(req.body?.firstName ?? '').trim();
    const email = String(req.body?.email ?? '').trim();
    const phone = String(req.body?.phone ?? '').trim();
    const message = String(req.body?.message ?? '').trim();

    if (!firstName || firstName.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your first name.' });
      return;
    }
    if (!EMAIL_RE.test(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (message.length > 500) {
      res.status(400).json({ ok: false, error: 'Message exceeds the allowed length.' });
      return;
    }

    const record: ContactSubmission = {
      id: `EMAN-MSG-${Date.now().toString(36).toUpperCase()}`,
      firstName,
      email,
      phone,
      message,
      createdAt: new Date().toISOString(),
    };
    saveSubmissionRecord('contact', record);

    res.status(201).json({
      ok: true,
      id: record.id,
      receivedAt: record.createdAt,
      message: 'Your inquiry has been received by EMAN Engineering & Construction Company Ltd.',
    });
  });

  app.post('/api/quote', (req, res) => {
    const fullName = String(req.body?.fullName ?? '').trim();
    const company = String(req.body?.company ?? '').trim();
    const email = String(req.body?.email ?? '').trim();
    const phone = String(req.body?.phone ?? '').trim();
    const service = String(req.body?.service ?? '').trim();
    const location = String(req.body?.location ?? '').trim();
    const details = String(req.body?.details ?? '').trim();

    if (!fullName || fullName.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your full name.' });
      return;
    }
    if (!EMAIL_RE.test(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid business email address.' });
      return;
    }
    if (!phone || phone.length < 7) {
      res.status(400).json({ ok: false, error: 'Please enter a valid contact phone number.' });
      return;
    }
    if (!service) {
      res.status(400).json({ ok: false, error: 'Please select a service discipline.' });
      return;
    }

    const record: QuoteSubmission = {
      id: `EMAN-RFQ-${Date.now().toString(36).toUpperCase()}`,
      fullName,
      company,
      email,
      phone,
      service,
      location,
      details,
      createdAt: new Date().toISOString(),
    };
    saveSubmissionRecord('quote', record);

    res.status(201).json({
      ok: true,
      referenceCode: record.id,
      receivedAt: record.createdAt,
    });
  });

  app.post('/api/subscribe', (req, res) => {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    if (!EMAIL_RE.test(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    saveSubmissionRecord('subscriber', email);
    res.status(201).json({ ok: true, email });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`EMAN Engineering server running on http://0.0.0.0:${port}`);
  });
}

startServer();
