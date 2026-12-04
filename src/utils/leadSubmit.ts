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
  deliveredToBackend: boolean;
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

export async function submitPartnerLead(payload: PartnerLeadPayload): Promise<SubmitResult> {
  // Always persist a local backup so UI state is recoverable
  try {
    const existing = JSON.parse(localStorage.getItem('delishio_partner_leads') || '[]');
    existing.push({ ...payload, submittedAt: new Date().toISOString() });
    localStorage.setItem('delishio_partner_leads', JSON.stringify(existing));
  } catch {
    // Ignore storage quota / private mode issues
  }

  const web3Key = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim();
  const formspreeUrl = (import.meta.env.VITE_FORMSPREE_PARTNER_URL as string | undefined)?.trim();

  if (web3Key) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `[Delishio Founding Partner] ${payload.businessName} (${payload.region})`,
          from_name: 'Delishio Partner Pre-Registration',
          ...payload,
          goals: payload.goals.join(', '),
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      return { ok: true, deliveredToBackend: true };
    } catch {
      return {
        ok: false,
        deliveredToBackend: false,
        error: 'Network issue sending form. Please retry or email partnerships@delishio.com.',
      };
    }
  }

  if (formspreeUrl) {
    try {
      const res = await fetch(formspreeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...payload,
          goals: payload.goals.join(', '),
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      return { ok: true, deliveredToBackend: true };
    } catch {
      return {
        ok: false,
        deliveredToBackend: false,
        error: 'Network issue sending form. Please retry or email partnerships@delishio.com.',
      };
    }
  }

  // No remote endpoint configured yet — succeeds locally with email fallback option
  return { ok: true, deliveredToBackend: false };
}

export async function submitWaitlistLead(payload: WaitlistLeadPayload): Promise<SubmitResult> {
  try {
    const existing = JSON.parse(localStorage.getItem('delishio_waitlist_leads') || '[]');
    existing.push({ ...payload, submittedAt: new Date().toISOString() });
    localStorage.setItem('delishio_waitlist_leads', JSON.stringify(existing));
  } catch {
    // Ignore private mode errors
  }

  const web3Key = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim();
  const formspreeUrl = (import.meta.env.VITE_FORMSPREE_WAITLIST_URL as string | undefined)?.trim();

  if (web3Key) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `[Delishio Diner Waitlist] ${payload.area}`,
          from_name: 'Delishio Diner Waitlist',
          ...payload,
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      return { ok: true, deliveredToBackend: true };
    } catch {
      return {
        ok: false,
        deliveredToBackend: false,
        error: 'Network issue joining waitlist. Please try again.',
      };
    }
  }

  if (formspreeUrl) {
    try {
      const res = await fetch(formspreeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Submission failed');
      return { ok: true, deliveredToBackend: true };
    } catch {
      return {
        ok: false,
        deliveredToBackend: false,
        error: 'Network issue joining waitlist. Please try again.',
      };
    }
  }

  return { ok: true, deliveredToBackend: false };
}
