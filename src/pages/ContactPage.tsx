import { FormEvent, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { COMPANY } from '../data/siteData';

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

interface SubmissionReceipt {
  referenceId: string;
  submittedAt: string;
  deliveryMode: 'smtp-pending' | 'delivered';
  note: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d\s\-()]{7,20}$/;

function validateForm(values: FormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!values.email.trim() || !EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid business email address.';
  }
  if (values.phone.trim() && !PHONE_RE.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number or leave this field blank.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please specify a subject for your enquiry.';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please provide a brief message (at least 15 characters).';
  }
  if (values.message.length > 3000) {
    errors.message = 'Message must be 3,000 characters or fewer.';
  }

  return errors;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string>('');
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    const presetSubject = searchParams.get('subject');
    const presetEmail = searchParams.get('email');
    setForm((prev) => ({
      ...prev,
      ...(presetSubject ? { subject: presetSubject.slice(0, 160) } : {}),
      ...(presetEmail ? { email: presetEmail.slice(0, 160) } : {}),
    }));
  }, [searchParams]);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError('');

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const contentType = response.headers.get('content-type') || '';
      const payload = contentType.includes('application/json')
        ? await response.json()
        : null;

      if (!response.ok) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setServerError(
          payload?.error ||
            'Unable to submit your enquiry right now. Please try again later.'
        );
        setStatus('error');
        return;
      }

      setReceipt({
        referenceId: payload?.referenceId || `AZ-${Date.now().toString(36).toUpperCase()}`,
        submittedAt: payload?.submittedAt || new Date().toISOString(),
        deliveryMode: payload?.deliveryMode || 'smtp-pending',
        note:
          payload?.note ||
          'Your enquiry was validated and recorded. Connect the company mail relay (SMTP) before live production launch on aziwainfosys.com to forward messages automatically to your inbox.',
      });
      setStatus('success');
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setServerError(
        'The enquiry server could not be reached. Please confirm the backend service is running or contact AZIWA INFOSYSTEMS via verified direct channels once configured.'
      );
      setStatus('error');
    }
  };

  const mapsQueryUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    COMPANY.registeredAddress.full
  )}`;

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Contact AZIWA INFOSYSTEMS for business enquiries, product discussions, enterprise application development, and IT consulting."
        path="/contact"
      />

      {/* Warm Stone Editorial Split Hero + Floating Pure White Enquiry Card matching reference */}
      <section className="relative bg-[#F3F1EA] border-b border-line/70">
        <div className="mx-auto max-w-[1280px] px-6 pt-16 pb-20 lg:px-10 lg:pt-24 lg:pb-24">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy & Direct Contact */}
            <div className="lg:col-span-6 space-y-6 lg:pt-6">
              <p className="text-[13px] font-medium text-burgundy">Contact us</p>
              <h1 className="font-display text-[clamp(2.5rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-charcoal">
                Let’s talk business
              </h1>
              <p className="text-[16px] leading-[1.7] text-charcoal-muted max-w-[48ch]">
                Share your software product, integration, or business process requirements
                with {COMPANY.brandName}. Our team responds to structured enquiries with a
                practical discovery path.
              </p>

              <div className="pt-4 space-y-4 text-[14px]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4.5 w-4.5 text-burgundy shrink-0 mt-1" strokeWidth={1.8} />
                  <div className="space-y-1">
                    <p className="font-medium text-charcoal">Registered Office</p>
                    <p className="text-charcoal-muted leading-relaxed">
                      {COMPANY.registeredAddress.full}
                    </p>
                    <a
                      href={mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-burgundy hover:text-burgundy-deep"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-8 gap-y-3 pt-2 border-t border-charcoal/10">
                  <div className="flex items-center gap-2 text-charcoal-muted">
                    <Mail className="h-4 w-4 text-burgundy shrink-0" />
                    <span>{COMPANY.contact.emailPlaceholder}</span>
                  </div>
                  <div className="flex items-center gap-2 text-charcoal-muted">
                    <Phone className="h-4 w-4 text-burgundy shrink-0" />
                    <span>{COMPANY.contact.phonePlaceholder}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Floating Pure-White Enquiry Card */}
            <div className="lg:col-span-6 lg:-mb-32 relative z-10">
              <div className="rounded-xl border border-line bg-white p-7 sm:p-9 shadow-[0_18px_50px_-24px_rgba(23,23,26,0.18)]">
                {status === 'success' && receipt ? (
                  <div role="status" className="space-y-5 py-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-burgundy shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h2 className="font-display text-[22px] font-semibold text-charcoal">
                          Enquiry recorded
                        </h2>
                        <p className="text-[13px] text-ink-subtle font-mono tabular-nums">
                          Reference ID: {receipt.referenceId}
                        </p>
                      </div>
                    </div>
                    <p className="text-[15px] leading-relaxed text-charcoal-muted">
                      {receipt.note}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setReceipt(null);
                      }}
                      className="inline-flex items-center justify-center rounded-[4px] border border-charcoal/25 bg-white px-5 py-2.5 text-[14px] font-medium text-charcoal hover:border-charcoal transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <h2 className="font-display text-[22px] font-semibold text-charcoal mb-2">
                      Send us a message
                    </h2>

                    {serverError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-[4px] border border-burgundy/40 bg-burgundy-soft p-3.5 text-[13px] text-burgundy-deep"
                      >
                        <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    {/* Honeypot */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(e) => handleChange('website', e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-[13px] font-medium text-charcoal"
                        >
                          Full name <span className="text-burgundy">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          placeholder="Your name"
                          className="w-full rounded-[4px] border border-line bg-white px-3.5 py-2.5 text-[14px] text-charcoal placeholder:text-ink-subtle/60 focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                        />
                        {errors.name && (
                          <p className="text-[12px] text-burgundy">{errors.name}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-medium text-charcoal"
                        >
                          Work email <span className="text-burgundy">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          placeholder="name@company.com"
                          className="w-full rounded-[4px] border border-line bg-white px-3.5 py-2.5 text-[14px] text-charcoal placeholder:text-ink-subtle/60 focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                        />
                        {errors.email && (
                          <p className="text-[12px] text-burgundy">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="block text-[13px] font-medium text-charcoal"
                        >
                          Phone number
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          placeholder="+91 ..."
                          className="w-full rounded-[4px] border border-line bg-white px-3.5 py-2.5 text-[14px] text-charcoal placeholder:text-ink-subtle/60 focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                        />
                        {errors.phone && (
                          <p className="text-[12px] text-burgundy">{errors.phone}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-company"
                          className="block text-[13px] font-medium text-charcoal"
                        >
                          Company name
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          value={form.company}
                          onChange={(e) => handleChange('company', e.target.value)}
                          placeholder="Organization"
                          className="w-full rounded-[4px] border border-line bg-white px-3.5 py-2.5 text-[14px] text-charcoal placeholder:text-ink-subtle/60 focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-subject"
                        className="block text-[13px] font-medium text-charcoal"
                      >
                        Subject <span className="text-burgundy">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        aria-invalid={Boolean(errors.subject)}
                        placeholder="Product enquiry, application build, integration..."
                        className="w-full rounded-[4px] border border-line bg-white px-3.5 py-2.5 text-[14px] text-charcoal placeholder:text-ink-subtle/60 focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                      />
                      {errors.subject && (
                        <p className="text-[12px] text-burgundy">{errors.subject}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-[13px] font-medium text-charcoal"
                      >
                        Your message <span className="text-burgundy">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        placeholder="Briefly describe your goals, scope, or questions."
                        className="w-full rounded-[4px] border border-line bg-white px-3.5 py-2.5 text-[14px] leading-relaxed text-charcoal placeholder:text-ink-subtle/60 focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy resize-y"
                      />
                      {errors.message && (
                        <p className="text-[12px] text-burgundy">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full rounded-[4px] bg-charcoal px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-burgundy disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'submitting' ? 'Sending...' : 'Send a message'}
                    </button>

                    <p className="text-[12px] leading-relaxed text-ink-subtle pt-1">
                      Validated server-side via <span className="font-mono">/api/enquiries</span>.
                      Live inbox forwarding requires connecting SMTP credentials on{' '}
                      <span className="font-medium text-charcoal">{COMPANY.domainLabel}</span>.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crisp White Statement Band */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:pt-28 lg:pb-24">
          <div className="max-w-lg space-y-3">
            <p className="text-[13px] font-medium text-burgundy">
              Verified Corporate Foundation
            </p>
            <p className="font-display text-[22px] sm:text-[26px] font-semibold leading-[1.3] tracking-[-0.015em] text-charcoal">
              Incorporated {COMPANY.incorporationDate} in Chennai — built for dependable,
              long-term software partnerships.
            </p>
            <p className="text-[13px] text-ink-subtle">
              {COMPANY.registeredAddress.verificationNote}
            </p>
          </div>
        </div>
      </section>

      {/* High-Contrast Dark Obsidian Closing Statement matching reference */}
      <section className="bg-[#0B0B0E] text-white border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[13px] font-medium text-white/65">
                {COMPANY.brandName}
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
                We turn operational data into clarity.
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[15px] leading-[1.7] text-white/75 max-w-[54ch]">
                Whether you are evaluating modular products, modernizing an existing
                enterprise workflow, or integrating business reporting, explore our
                capabilities before our discovery session.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-burgundy px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-burgundy-deep"
                >
                  Explore Solutions
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center rounded-[4px] border border-white/25 px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-white/10"
                >
                  View Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
