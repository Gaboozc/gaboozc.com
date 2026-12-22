type ContactPayload = {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  guide?: unknown;
  edition?: unknown;
  message?: unknown;
  company_website?: unknown;
};

const TOPIC_LABELS: Record<string, string> = {
  guide: 'Request a full guide',
  consulting: 'Consulting / Project',
  role: 'Engineering role',
  general: 'General inquiry',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function asTrimmedString(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) return null;
  return trimmed;
}

export async function POST(request: Request): Promise<Response> {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return json(400, { ok: false, error: 'Invalid JSON body.' });
  }

  // Honeypot: pretend success for bots.
  if (typeof payload.company_website === 'string' && payload.company_website.trim() !== '') {
    return json(200, { ok: true });
  }

  const name = asTrimmedString(payload.name, 120);
  const email = asTrimmedString(payload.email, 200);
  const topic = asTrimmedString(payload.topic, 40);
  const message = asTrimmedString(payload.message, 4000);
  const guide = typeof payload.guide === 'string' ? payload.guide.trim().slice(0, 120) : '';
  const edition = typeof payload.edition === 'string' ? payload.edition.trim().slice(0, 40) : '';

  if (!name) return json(400, { ok: false, error: 'Name is required.' });
  if (!email || !EMAIL_RE.test(email)) {
    return json(400, { ok: false, error: 'A valid email address is required.' });
  }
  if (!topic || !TOPIC_LABELS[topic]) {
    return json(400, { ok: false, error: 'Please choose a valid topic.' });
  }
  if (!message || message.length < 10) {
    return json(400, { ok: false, error: 'Message must be at least 10 characters.' });
  }
  if (topic === 'guide' && !guide) {
    return json(400, { ok: false, error: 'Please choose which guide you are requesting.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'gaboozc.com <onboarding@resend.dev>';

  if (!apiKey || !toEmail) {
    return json(503, {
      ok: false,
      error: 'Contact form email delivery is not configured yet.',
    });
  }

  const topicLabel = TOPIC_LABELS[topic];
  const subject =
    topic === 'guide'
      ? `[gaboozc.com] Guide request: ${guide}`
      : `[gaboozc.com] ${topicLabel} from ${name}`;

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Topic: ${topicLabel}`,
  ];
  if (topic === 'guide') {
    lines.push(`Guide: ${guide || '(not specified)'}`);
    lines.push(`Edition: ${edition || '(not specified)'}`);
  }
  lines.push('', 'Message:', message);

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: lines.join('\n'),
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      console.error('Resend error', res.status, detail.slice(0, 500));
      return json(502, {
        ok: false,
        error: 'Could not deliver your message. Please try again later.',
      });
    }

    return json(200, { ok: true });
  } catch (err) {
    console.error('Contact delivery failed', err);
    return json(502, {
      ok: false,
      error: 'Could not deliver your message. Please try again later.',
    });
  }
}
