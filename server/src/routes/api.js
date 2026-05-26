import { Router } from 'express';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'cookconnorcom-api', time: new Date().toISOString() });
});

router.get('/profile', (_req, res) => {
  res.json({
    name: 'Connor Cook',
    role: 'Software Developer',
    location: 'Cincinnati, OH',
  });
});

router.post('/contact', (req, res) => {
  const { name, email, message } = req.body ?? {};

  if (!isNonEmptyString(name) || !isNonEmptyString(email) || !isNonEmptyString(message)) {
    return res
      .status(400)
      .json({ ok: false, error: 'name, email, and message are all required.' });
  }
  if (!isEmail(email)) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
  }
  if (message.length > 5000) {
    return res.status(400).json({ ok: false, error: 'Message is too long.' });
  }

  console.log('[contact]', { name, email, length: message.length });

  // Hook in an email provider (Resend, SendGrid, Postmark, SMTP, etc.) here.
  // Returning ok keeps the frontend happy in the meantime.
  return res.json({ ok: true });
});

function isNonEmptyString(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export default router;
