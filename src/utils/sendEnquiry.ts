import { COMPANY, WEB3FORMS_ACCESS_KEY } from '../data/siteData';

export interface Enquiry {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}

const ENDPOINT = 'https://api.web3forms.com/submit';
const TIMEOUT_MS = 20_000;

/** The visitor's text for a failed submission. */
export class EnquiryError extends Error {}

/**
 * Sends an enquiry through Web3Forms, which emails it to the address the access key was created for
 * (support@aziwainfosys.com). Resolves only when the service confirms the submission.
 */
export async function sendEnquiry(enquiry: Enquiry): Promise<void> {
  if (!WEB3FORMS_ACCESS_KEY) {
    console.error('Contact form: WEB3FORMS_ACCESS_KEY in src/data/siteData.ts is empty.');
    throw new EnquiryError('Your message was not sent, because the form is not available at the moment.');
  }

  // The fields after `replyto` are listed in the email in this order.
  const fields = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: 'New Website Enquiry – Aziwa Infosystems',
    from_name: 'Aziwa Infosystems Website',
    replyto: enquiry.email,
    name: enquiry.name,
    email: enquiry.email,
    'Phone Number': enquiry.phone,
    'Company Name': enquiry.company || 'Not provided',
    'Enquiry About': enquiry.subject,
    message: enquiry.message,
  };
  // Form data instead of JSON: the browser then sends one request, without a preflight check that could be blocked.
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.append(key, value);

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
      body,
    });
    const result = await response.json().catch(() => null);
    if (response.ok && result?.success === true) return;

    console.error('Contact form: submission refused', response.status, result?.message ?? result?.body?.message);
    throw new EnquiryError(
      response.status === 429
        ? 'Your message was not sent, because there were too many attempts. Please wait a while and try again.'
        : 'Your message was not sent. Please try again in a few minutes.'
    );
  } catch (error) {
    if (error instanceof EnquiryError) throw error;
    throw new EnquiryError(
      controller.signal.aborted
        ? 'We could not confirm that your message was sent, because the connection took too long. Please try again.'
        : 'Your message was not sent, because the connection failed. Check your internet connection and try again.'
    );
  } finally {
    window.clearTimeout(timer);
  }
}

/** The same enquiry as a prepared email, offered when the form fails. */
export const enquiryMailto = (enquiry: Enquiry) => {
  const body = [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    ...(enquiry.company ? [`Company: ${enquiry.company}`] : []),
    '',
    enquiry.message,
  ].join('\r\n');
  return `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(enquiry.subject)}&body=${encodeURIComponent(body)}`;
};
