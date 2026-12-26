import {
  AMERICAS_DIAL_CODE_SET,
  CONTACT_METHODS,
  CONTACT_TOPIC_LABELS,
  CONTACT_TOPICS,
  EMAIL_RE,
  GUIDE_EDITION_LABELS,
  GUIDE_EDITIONS,
  GUIDE_REQUEST_VALUE_SET,
  MESSAGE_MIN_LENGTH,
  type ContactMethod,
  type ContactTopic,
  type GuideEdition,
} from '../shared/form-constants.ts';

type ContactPayload = {
  formType?: unknown;
  firstName?: unknown;
  lastName?: unknown;
  contactMethod?: unknown;
  email?: unknown;
  countryCode?: unknown;
  phone?: unknown;
  topic?: unknown;
  message?: unknown;
  guide?: unknown;
  edition?: unknown;
  company_website?: unknown;
  /** Legacy single-name field — ignored for new forms. */
  name?: unknown;
};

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

function isContactMethod(value: string): value is ContactMethod {
  return (CONTACT_METHODS as readonly string[]).includes(value);
}

function isContactTopic(value: string): value is ContactTopic {
  return (CONTACT_TOPICS as readonly string[]).includes(value);
}

function isGuideEdition(value: string): value is GuideEdition {
  return (GUIDE_EDITIONS as readonly string[]).includes(value);
}

async function sendEmail(opts: {
  subject: string;
  text: string;
  replyTo: string;
}): Promise<Response> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    return json(503, {
      ok: false,
      error: 'Contact form email delivery is not configured yet.',
    });
  }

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
        reply_to: opts.replyTo,
        subject: opts.subject,
        text: opts.text,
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

function validateContact(payload: ContactPayload): Response | {
  firstName: string;
  lastName: string;
  contactMethod: ContactMethod;
  email: string;
  countryCode: string;
  phone: string;
  topic: ContactTopic;
  message: string;
  replyTo: string;
} {
  const firstName = asTrimmedString(payload.firstName, 80);
  const lastName = asTrimmedString(payload.lastName, 80);
  const contactMethodRaw = asTrimmedString(payload.contactMethod, 20);
  const topicRaw = asTrimmedString(payload.topic, 40);
  const message = asTrimmedString(payload.message, 4000);

  if (!firstName) return json(400, { ok: false, error: 'First name is required.' });
  if (!lastName) return json(400, { ok: false, error: 'Last name is required.' });
  if (!contactMethodRaw || !isContactMethod(contactMethodRaw)) {
    return json(400, { ok: false, error: 'Please choose a valid contact method.' });
  }
  if (!topicRaw || !isContactTopic(topicRaw)) {
    return json(400, { ok: false, error: 'Please choose a valid topic.' });
  }
  if (!message || message.length < MESSAGE_MIN_LENGTH) {
    return json(400, {
      ok: false,
      error: `Message must be at least ${MESSAGE_MIN_LENGTH} characters.`,
    });
  }

  let email = '';
  let countryCode = '';
  let phone = '';
  let replyTo = '';

  if (contactMethodRaw === 'email') {
    const emailValue = asTrimmedString(payload.email, 200);
    if (!emailValue || !EMAIL_RE.test(emailValue)) {
      return json(400, { ok: false, error: 'A valid email address is required.' });
    }
    email = emailValue;
    replyTo = emailValue;
  } else {
    const code = asTrimmedString(payload.countryCode, 20);
    const phoneValue = asTrimmedString(payload.phone, 40);
    if (!code || !AMERICAS_DIAL_CODE_SET.has(code)) {
      return json(400, {
        ok: false,
        error: 'Please choose a valid Americas country code.',
      });
    }
    if (!phoneValue) {
      return json(400, { ok: false, error: 'Phone number is required.' });
    }
    countryCode = code;
    phone = phoneValue;
    replyTo = `${code} ${phoneValue}`;
  }

  return {
    firstName,
    lastName,
    contactMethod: contactMethodRaw,
    email,
    countryCode,
    phone,
    topic: topicRaw,
    message,
    replyTo,
  };
}

function validateGuide(payload: ContactPayload): Response | {
  email: string;
  guide: string;
  edition: GuideEdition;
} {
  const email = asTrimmedString(payload.email, 200);
  const guide = asTrimmedString(payload.guide, 120);
  const editionRaw = asTrimmedString(payload.edition, 20);

  if (!email || !EMAIL_RE.test(email)) {
    return json(400, { ok: false, error: 'A valid email address is required.' });
  }
  if (!guide || !GUIDE_REQUEST_VALUE_SET.has(guide)) {
    return json(400, { ok: false, error: 'Please choose a valid guide.' });
  }
  if (!editionRaw || !isGuideEdition(editionRaw)) {
    return json(400, { ok: false, error: 'Please choose a valid edition.' });
  }

  return { email, guide, edition: editionRaw };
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

  const formTypeRaw = asTrimmedString(payload.formType, 20) ?? 'contact';
  if (formTypeRaw !== 'contact' && formTypeRaw !== 'guide') {
    return json(400, { ok: false, error: 'Invalid form type.' });
  }

  if (formTypeRaw === 'guide') {
    const result = validateGuide(payload);
    if (result instanceof Response) return result;

    const editionLabel = GUIDE_EDITION_LABELS[result.edition];
    const subject = `[gaboozc.com] Guide request: ${result.guide}`;
    const text = [
      'Form: Guide request',
      `Email: ${result.email}`,
      `Guide: ${result.guide}`,
      `Edition: ${editionLabel}`,
    ].join('\n');

    return sendEmail({ subject, text, replyTo: result.email });
  }

  const result = validateContact(payload);
  if (result instanceof Response) return result;

  const topicLabel = CONTACT_TOPIC_LABELS[result.topic];
  const methodLabel =
    result.contactMethod === 'email'
      ? 'Email'
      : result.contactMethod === 'phone'
        ? 'Phone'
        : 'WhatsApp';

  const subject = `[gaboozc.com] ${topicLabel} from ${result.firstName} ${result.lastName}`;
  const lines = [
    'Form: Contact',
    `First name: ${result.firstName}`,
    `Last name: ${result.lastName}`,
    `Contact method: ${methodLabel}`,
  ];
  if (result.contactMethod === 'email') {
    lines.push(`Email: ${result.email}`);
  } else {
    lines.push(`Country code: ${result.countryCode}`);
    lines.push(`Phone: ${result.phone}`);
  }
  lines.push(`Topic: ${topicLabel}`, '', 'Message:', result.message);

  return sendEmail({ subject, text: lines.join('\n'), replyTo: result.replyTo });
}
