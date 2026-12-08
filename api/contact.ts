interface VercelReq {
  method?: string;
  body?: Record<string, unknown>;
}

interface VercelRes {
  status: (code: number) => {
    json: (data: unknown) => void;
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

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

  const id = `EMAN-MSG-${Date.now().toString(36).toUpperCase()}`;
  const receivedAt = new Date().toISOString();
  console.log('Contact inquiry received:', { id, firstName, email, phone, receivedAt });

  res.status(201).json({
    ok: true,
    id,
    receivedAt,
    message: 'Your inquiry has been received by EMAN Engineering & Construction Company Ltd.',
  });
}
