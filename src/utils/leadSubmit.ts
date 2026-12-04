// Validation & submission helper for Partner Pre-Registration & Diner Waitlist

export interface PartnerLeadPayload {
  businessName: string;
  ownerName: string;
  outletType: string;
  region: string;
  phone: string;
  email: string;
  goals: string[];
  passCode: string;
}

export interface WaitlistLeadPayload {
  area: string;
  phoneOrEmail: string;
  passCode: string;
}

export interface SubmitResult {
  ok: boolean;
  error?: string;
}

const INDIAN_PHONE_REGEX = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateIndianPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s()-]/g, '');
  return INDIAN_PHONE_REGEX.test(cleaned);
}

export function validateEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validatePhoneOrEmail(value: string): boolean {
  const v = value.trim();
  return validateEmail(v) || validateIndianPhone(v);
}

const DEFAULT_PARTNER_WEB3_KEY = '3114acaf-9986-46d0-b8e5-510927e30e43';
const DEFAULT_WAITLIST_WEB3_KEY = '2d5444e9-cb78-411b-9fcd-4b8dd49fc6b7';

async function deliverSubmission(
  web3Key: string | undefined,
  formspreeUrl: string | undefined,
  web3Payload: Record<string, string>,
  formspreePayload: Record<string, string>,
  fallbackError: string
): Promise<SubmitResult> {
  if (web3Key) {
    try {
      // Use native FormData so mobile/in-app browsers bypass CORS preflight issues cleanly
      const body = new FormData();
      body.append('access_key', web3Key);
      Object.entries(web3Payload).forEach(([key, value]) => {
        if (value) body.append(key, value);
      });

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || data?.success === false) {
        return {
          ok: false,
          error: data?.message || fallbackError,
        };
      }
      return { ok: true };
    } catch {
      return { ok: false, error: fallbackError };
    }
  }

  if (formspreeUrl) {
    try {
      const res = await fetch(formspreeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formspreePayload),
      });
      if (!res.ok) throw new Error('Submission failed');
      return { ok: true };
    } catch {
      return { ok: false, error: fallbackError };
    }
  }

  return { ok: false, error: fallbackError };
}

export async function submitPartnerLead(payload: PartnerLeadPayload): Promise<SubmitResult> {
  try {
    const existing = JSON.parse(localStorage.getItem('delishio_partner_leads') || '[]');
    existing.push({ ...payload, submittedAt: new Date().toISOString() });
    localStorage.setItem('delishio_partner_leads', JSON.stringify(existing));
  } catch {
    // Ignore storage quota / private mode issues
  }

  const web3Key = (
    (import.meta.env.VITE_WEB3FORMS_PARTNER_KEY as string | undefined) ||
    (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) ||
    DEFAULT_PARTNER_WEB3_KEY
  ).trim();
  const formspreeUrl = (import.meta.env.VITE_FORMSPREE_PARTNER_URL as string | undefined)?.trim();

  return deliverSubmission(
    web3Key,
    formspreeUrl,
    {
      subject: `[Delishio Partner] ${payload.businessName} (${payload.region}) — ${payload.passCode}`,
      from_name: 'Delishio Partner Pre-Registration',
      name: payload.ownerName,
      email: payload.email,
      replyto: payload.email,
      phone: payload.phone,
      restaurant_name: payload.businessName,
      outlet_type: payload.outletType,
      zone: payload.region,
      goals: payload.goals.join(', '),
      pass_code: payload.passCode,
    },
    {
      businessName: payload.businessName,
      ownerName: payload.ownerName,
      outletType: payload.outletType,
      region: payload.region,
      phone: payload.phone,
      email: payload.email,
      goals: payload.goals.join(', '),
      passCode: payload.passCode,
    },
    'Could not send right now. Please check your connection and try again.'
  );
}

export async function submitWaitlistLead(payload: WaitlistLeadPayload): Promise<SubmitResult> {
  try {
    const existing = JSON.parse(localStorage.getItem('delishio_waitlist_leads') || '[]');
    existing.push({ ...payload, submittedAt: new Date().toISOString() });
    localStorage.setItem('delishio_waitlist_leads', JSON.stringify(existing));
  } catch {
    // Ignore private mode errors
  }

  const web3Key = (
    (import.meta.env.VITE_WEB3FORMS_WAITLIST_KEY as string | undefined) ||
    (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) ||
    DEFAULT_WAITLIST_WEB3_KEY
  ).trim();
  const formspreeUrl = (import.meta.env.VITE_FORMSPREE_WAITLIST_URL as string | undefined)?.trim();
  const contact = payload.phoneOrEmail.trim();
  const isEmail = validateEmail(contact);

  return deliverSubmission(
    web3Key,
    formspreeUrl,
    {
      subject: `[Delishio Diner Waitlist] ${payload.area} — ${payload.passCode}`,
      from_name: 'Delishio Diner Waitlist',
      area: payload.area,
      contact,
      ...(isEmail ? { email: contact, replyto: contact } : { phone: contact }),
      pass_code: payload.passCode,
    },
    {
      area: payload.area,
      phoneOrEmail: contact,
      passCode: payload.passCode,
    },
    'Could not join waitlist right now. Please check your connection and try again.'
  );
}
