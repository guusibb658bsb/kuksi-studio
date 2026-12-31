import { CONTACT_ENDPOINT, WEB3FORMS_KEY } from '../config/site';

export interface ContactPayload {
  name: string;
  company: string;
  contact: string;
  projectType: string;
  budget: string;
  message: string;
  /** Honeypot field. Real users never fill it. */
  website?: string;
}

export type SubmitChannel = 'worker' | 'custom' | 'web3forms';

export type SubmitResult =
  | { status: 'success'; channel: SubmitChannel }
  | { status: 'unavailable' }
  | { status: 'error' };

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Web3FormsResponse {
  success?: boolean;
  message?: string;
}

interface WorkerLeadResponse {
  ok?: boolean;
  stored?: boolean;
  skipped?: boolean;
  error?: string;
}

function buildWeb3FormsBody(payload: ContactPayload) {
  const contact = payload.contact.trim();
  const isEmail = EMAIL_PATTERN.test(contact);

  return {
    access_key: WEB3FORMS_KEY,
    subject: `Новая заявка с сайта KUKSI STUDIO — ${payload.name}`,
    from_name: 'KUKSI STUDIO — сайт',
    // Web3Forms uses "email" as the reply-to address. Only send it when the
    // visitor gave an email; Telegram / phone numbers go into "contact".
    ...(isEmail ? { email: contact, replyto: contact } : {}),
    name: payload.name,
    company: payload.company || '—',
    contact,
    project_type: payload.projectType,
    budget: payload.budget,
    message: payload.message,
    // Web3Forms honeypot: a filled value marks the request as spam.
    botcheck: Boolean(payload.website && payload.website.trim()),
  };
}

/**
 * Primary channel: the site Worker (POST /api/lead). It saves the lead in D1
 * and sends a Telegram message to the owner. It needs no third-party service
 * and no key in the browser.
 *
 * Returns null when the Worker is not there or not configured, so the caller
 * can try the optional channels. Returns { status: 'error' } when the Worker
 * is reachable but could not save or send the lead.
 */
async function submitToWorker(payload: ContactPayload): Promise<SubmitResult | null> {
  try {
    const response = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });

    if (response.status === 404 || response.status === 405 || response.status === 503) {
      return null;
    }

    const data = (await response.json().catch(() => null)) as WorkerLeadResponse | null;
    if (response.ok && data?.ok === true) {
      return { status: 'success', channel: 'worker' };
    }
    return { status: 'error' };
  } catch {
    return null;
  }
}

async function submitToCustomEndpoint(payload: ContactPayload): Promise<SubmitResult> {
  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    return response.ok ? { status: 'success', channel: 'custom' } : { status: 'error' };
  } catch {
    return { status: 'error' };
  }
}

async function submitToWeb3Forms(payload: ContactPayload): Promise<SubmitResult> {
  try {
    const response = await fetch(WEB3FORMS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(buildWeb3FormsBody(payload)),
      signal: AbortSignal.timeout(15000),
    });

    const data = (await response.json().catch(() => null)) as Web3FormsResponse | null;
    if (!response.ok || data?.success !== true) {
      return { status: 'error' };
    }
    return { status: 'success', channel: 'web3forms' };
  } catch {
    return { status: 'error' };
  }
}

/**
 * Extra alert for the owner about a request that went through a fallback
 * channel: a Telegram message through the site Worker (/api/lead).
 * A failed alert is not shown to the visitor.
 */
export async function notifyTelegram(payload: ContactPayload): Promise<void> {
  if (payload.website && payload.website.trim()) return;
  // A custom endpoint already delivers the lead (for example the Worker from
  // the GitHub Pages build), so no extra alert is needed.
  if (CONTACT_ENDPOINT) return;
  try {
    await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
      keepalive: true,
    });
  } catch {
    // The main channel already delivered the request.
  }
}

/**
 * Sends a request through a real delivery channel.
 * Without a working channel the function never pretends that the request was sent.
 */
export async function submitContactRequest(payload: ContactPayload): Promise<SubmitResult> {
  // Honeypot: real visitors never fill the hidden field. Report success and send nothing.
  if (payload.website && payload.website.trim()) {
    return { status: 'success', channel: 'worker' };
  }

  const worker = await submitToWorker(payload);
  if (worker) return worker;

  // The Worker is not available on this host: use the optional channels.
  if (CONTACT_ENDPOINT) {
    return submitToCustomEndpoint(payload);
  }
  if (WEB3FORMS_KEY) {
    const result = await submitToWeb3Forms(payload);
    if (result.status === 'success') return result;
  }

  return { status: 'unavailable' };
}
