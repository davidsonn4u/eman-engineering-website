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

  const fullName = String(req.body?.fullName ?? '').trim();
  const company = String(req.body?.company ?? '').trim();
  const email = String(req.body?.email ?? '').trim();
  const phone = String(req.body?.phone ?? '').trim();
  const service = String(req.body?.service ?? '').trim();
  const location = String(req.body?.location ?? '').trim();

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

  const referenceCode = `EMAN-RFQ-${Date.now().toString(36).toUpperCase()}`;
  const receivedAt = new Date().toISOString();
  console.log('Quote request received:', {
    referenceCode,
    fullName,
    company,
    email,
    phone,
    service,
    location,
    receivedAt,
  });

  res.status(201).json({
    ok: true,
    referenceCode,
    receivedAt,
  });
}
