import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Photo } from '../components/Photo';
import { PageMeta } from '../components/PageMeta';
import { SERVICES } from '../data/services';
import { COMPANY } from '../data/siteData';
import { type Enquiry, EnquiryError, enquiryMailto, sendEnquiry } from '../utils/sendEnquiry';

const NEXT_STEPS = [
  'We read your message and check which of our services it concerns.',
  'We reply with questions or suggest a first conversation, online or by phone.',
  'If we are a good match, you receive a proposal for a first step with scope and estimate.',
];
const GENERAL_TOPICS = ['General enquiry'];
const KNOWN_TOPICS = SERVICES.map((item) => item.name).concat(GENERAL_TOPICS);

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
const PHONE_RE = /^\+?[\d\s\-()./]+$/;

/** 7 to 15 digits, the longest international number, with the usual separators. */
const isPhone = (value: string) => {
  const digits = value.replace(/\D/g, '').length;
  return PHONE_RE.test(value) && digits >= 7 && digits <= 15;
};

function validateForm(values: FormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!values.email.trim() || !EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address, for example name@company.com.';
  }
  if (!isPhone(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please choose what your enquiry is about.';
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
  /** Address typed in the form on the homepage. */
  const typedEmail = (useLocation().state as { email?: string } | null)?.email;
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string>('');
  /** The enquiry that could not be sent, offered as a prepared email. */
  const [unsent, setUnsent] = useState<Enquiry | null>(null);
  /** Blocks a second submission before the button is disabled. */
  const sending = useRef(false);
  const notice = useRef<HTMLDivElement>(null);

  // The result appears above the button that was pressed: bring it into view and announce it.
  useEffect(() => {
    if (status !== 'success' && !serverError) return;
    notice.current?.focus({ preventScroll: true });
    notice.current?.scrollIntoView({ block: 'center' });
  }, [status, serverError]);

  useEffect(() => {
    const presetSubject = searchParams.get('subject');
    const presetEmail = typedEmail ?? searchParams.get('email');
    setForm((prev) => ({
      ...prev,
      ...(presetSubject ? { subject: presetSubject.slice(0, 160) } : {}),
      ...(presetEmail ? { email: presetEmail.slice(0, 160) } : {}),
    }));
  }, [searchParams, typedEmail]);

  // A link may carry a subject that is not in the list; keep it selectable.
  const extraTopic = form.subject && !KNOWN_TOPICS.includes(form.subject) ? form.subject : '';

  const { email, phone, hours } = COMPANY.contact as Record<'email' | 'phone' | 'hours', string>;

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
      document.getElementById(`contact-${Object.keys(validationErrors)[0]}`)?.focus();
      return;
    }

    if (sending.current) return;
    const enquiry: Enquiry = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      company: form.company.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    // Only programs fill in the hidden field. Nothing is sent, and nothing is claimed to be sent.
    if (form.website) {
      setUnsent(enquiry);
      setServerError('Your message was not sent, because it was recognised as automated.');
      setStatus('error');
      return;
    }

    sending.current = true;
    setStatus('submitting');
    try {
      await sendEnquiry(enquiry);
      setForm(INITIAL_FORM);
      setErrors({});
      setStatus('success');
    } catch (error) {
      setUnsent(enquiry);
      setServerError(error instanceof EnquiryError ? error.message : 'Your message was not sent. Please try again in a few minutes.');
      setStatus('error');
    } finally {
      sending.current = false;
    }
  };

  const mapsQueryUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    COMPANY.registeredAddress.full
  )}`;

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Contact AZIWA INFOSYSTEMS about AI, cloud, cybersecurity, software development, enterprise software, automation or IT consulting."
        path="/contact"
      />

      <section className="bg-surface">
        {/* On phones the form follows the opening text; the steps and the address come after it. */}
        <div className="wrap grid items-start gap-x-12 gap-y-10 py-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:py-20">
          <div className="lg:col-span-5">
            <h1 className="type-hero !text-[clamp(2.4rem,4.4vw,4.1rem)]">Let’s talk about your project</h1>
            <p className="type-lead mt-6 max-w-[42ch] text-ink-muted">
              Tell us about the system, service or process you have in mind. The more detail you
              share, the more useful our first reply will be.
            </p>

            <Photo name="contactMeeting" className="mt-8 hidden !aspect-[16/9] lg:block" />

          </div>

          <div className="order-3 lg:col-span-5 lg:col-start-1 lg:row-start-2">
            <h2 className="text-lg font-semibold">What happens next</h2>
            <ol className="mt-3 space-y-3 text-ink-muted">
              {NEXT_STEPS.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="font-semibold tabular-nums text-primary">{i + 1}</span>
                  <span className="max-w-[48ch]">{step}</span>
                </li>
              ))}
            </ol>

            <h2 className="mt-10 text-lg font-semibold">Registered office</h2>
            <address className="mt-2 max-w-[36ch] not-italic text-ink-muted">
              {COMPANY.registeredAddress.full}
            </address>
            <a href={mapsQueryUrl} target="_blank" rel="noopener noreferrer" className="text-link mt-2">
              Open in Google Maps
            </a>
            {(email || phone || hours) && (
              <div className="mt-6 flex flex-col items-start">
                {email && <a href={`mailto:${email}`} className="text-link">{email}</a>}
                {phone && <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="text-link">{phone}</a>}
                {hours && <p className="mt-1 text-ink-muted">{hours}</p>}
              </div>
            )}
          </div>

          <div className="order-2 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
              <div className="rounded-xl bg-white p-6 sm:p-10">
                {status === 'success' ? (
                  <div ref={notice} tabIndex={-1} role="status" className="space-y-5 py-6 !outline-none">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 aria-hidden="true" className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                      <h2 className="type-heading">Enquiry submitted</h2>
                    </div>
                    <p className="text-[15px] leading-relaxed text-ink-muted">
                      Thank you for contacting Aziwa Infosystems. Your enquiry has been submitted successfully. Our team
                      will get back to you soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="btn btn-outline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <h2 className="type-heading mb-6">
                      Send us a message
                    </h2>

                    {serverError && (
                      <div
                        ref={notice}
                        tabIndex={-1}
                        role="alert"
                        className="!outline-none flex items-start gap-2.5 rounded-[4px] border border-primary/40 bg-primary-soft p-3.5 text-primary-deep"
                      >
                        <AlertCircle aria-hidden="true" className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                        <span>
                          {serverError}
                          {unsent && (
                            <>
                              {' '}You can also{' '}
                              <a href={enquiryMailto(unsent)} className="font-semibold underline underline-offset-4">
                                send it from your email app
                              </a>
                              .
                            </>
                          )}
                        </span>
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

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="min-w-0">
                        <label
                          htmlFor="contact-name"
                          className="field-label"
                        >
                          Full name <span className="text-primary">*</span>
                        </label>
                        <input
                          id="contact-name"
                          maxLength={120}
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'error-name' : undefined}
                          placeholder="Your name…"
                          className="field"
                        />
                        {errors.name && (
                          <p id="error-name" className="field-error">{errors.name}</p>
                        )}
                      </div>

                      <div className="min-w-0">
                        <label
                          htmlFor="contact-email"
                          className="field-label"
                        >
                          Work email <span className="text-primary">*</span>
                        </label>
                        <input
                          id="contact-email"
                          maxLength={160}
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'error-email' : undefined}
                          placeholder="name@company.com…"
                          spellCheck={false}
                          className="field"
                        />
                        {errors.email && (
                          <p id="error-email" className="field-error">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="min-w-0">
                        <label
                          htmlFor="contact-phone"
                          className="field-label"
                        >
                          Phone number <span className="text-primary">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          maxLength={40}
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'error-phone' : undefined}
                          placeholder="Include your country code…"
                          className="field"
                        />
                        {errors.phone && (
                          <p id="error-phone" className="field-error">{errors.phone}</p>
                        )}
                      </div>

                      <div className="min-w-0">
                        <label
                          htmlFor="contact-company"
                          className="field-label"
                        >
                          Company name (optional)
                        </label>
                        <input
                          id="contact-company"
                          maxLength={140}
                          name="company"
                          type="text"
                          autoComplete="organization"
                          value={form.company}
                          onChange={(e) => handleChange('company', e.target.value)}
                          placeholder="Your organisation…"
                          className="field"
                        />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="contact-subject"
                        className="field-label"
                      >
                        What is it about? <span className="text-primary">*</span>
                      </label>
                      <select
                        id="contact-subject"
                        name="subject"
                        required
                        value={form.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'error-subject' : undefined}
                        className="field"
                      >
                        <option value="">Choose a topic</option>
                        {extraTopic && (
                          <option value={extraTopic}>{extraTopic}</option>
                        )}
                        <optgroup label="Services">
                          {SERVICES.map((service) => (
                            <option key={service.slug} value={service.name}>{service.name}</option>
                          ))}
                        </optgroup>
                        <optgroup label="Other">
                          {GENERAL_TOPICS.map((topic) => (
                            <option key={topic} value={topic}>{topic}</option>
                          ))}
                        </optgroup>
                      </select>
                      {errors.subject && (
                        <p id="error-subject" className="field-error">{errors.subject}</p>
                      )}
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="contact-message"
                        className="field-label"
                      >
                        Your message <span className="text-primary">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'error-message' : undefined}
                        placeholder="What are you trying to achieve, and what is in the way today?"
                        className="field resize-y leading-relaxed"
                      />
                      {errors.message && (
                        <p id="error-message" className="field-error">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      {status === 'submitting' ? 'Sending…' : 'Send message'}
                    </button>
                    <p className="text-[15px] text-ink-muted">
                      We use these details to handle your enquiry. See our{' '}
                      <Link to="/privacy-policy" className="text-primary underline underline-offset-4">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                )}
              </div>
          </div>
        </div>
      </section>
    </>
  );
}
