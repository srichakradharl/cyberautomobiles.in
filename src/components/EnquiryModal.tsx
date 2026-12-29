import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Send, X } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { COMPANY } from '../data/company';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  category: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[0-9\s\-()]{7,18}$/;

export function validateEnquiryForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.phone.trim() && !PHONE_REGEX.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number (digits only, 7–18 chars).';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please include a brief message (at least 10 characters).';
  }
  return errors;
}

export const EnquiryModal: React.FC = () => {
  const { isOpen, defaultSubject, defaultCategory, closeEnquiry } = useEnquiry();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    category: 'Dealer Partnership',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setValues({
        name: '',
        email: '',
        phone: '',
        category: defaultCategory || 'Dealer Partnership',
        subject: defaultSubject || '',
        message: '',
      });
      setErrors({});
      setSubmitted(false);
      document.body.style.overflow = 'hidden';
      setTimeout(() => nameInputRef.current?.focus(), 60);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, defaultSubject, defaultCategory]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeEnquiry();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeEnquiry]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateEnquiryForm(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeEnquiry}
            className="absolute inset-0 bg-navy-dark/65 backdrop-blur-sm"
          />

          {/* Dialog Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-surface-border bg-navy-deep px-6 py-5 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-300">
                  Quick Corporate Enquiry
                </p>
                <h2
                  id="enquiry-modal-title"
                  className="mt-1 font-heading text-xl font-bold text-white"
                >
                  Connect with {COMPANY.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeEnquiry}
                aria-label="Close enquiry dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-navy-deep">
                    Enquiry Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-body">
                    Thank you, <span className="font-semibold text-ink-dark">{values.name}</span>.
                    Thank you for your message! We&apos;ll get back to you soon.
                  </p>
                  <p className="mt-3 text-xs text-ink-muted">
                    Direct email:{' '}
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="font-medium text-navy underline hover:text-racing"
                    >
                      {COMPANY.email}
                    </a>
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <button type="button" onClick={closeEnquiry} className="btn-primary-navy">
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="modal-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-dark"
                      >
                        Name <span className="text-racing">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="modal-name"
                        name="name"
                        type="text"
                        value={values.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'modal-name-error' : undefined}
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink-dark outline-none transition-colors placeholder:text-ink-muted focus:ring-2 ${
                          errors.name
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-surface-border focus:border-navy focus:ring-navy/15'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="modal-name-error"
                          className="mt-1 flex items-center gap-1 text-xs text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="modal-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-dark"
                      >
                        Email <span className="text-racing">*</span>
                      </label>
                      <input
                        id="modal-email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'modal-email-error' : undefined}
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink-dark outline-none transition-colors placeholder:text-ink-muted focus:ring-2 ${
                          errors.email
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-surface-border focus:border-navy focus:ring-navy/15'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="modal-email-error"
                          className="mt-1 flex items-center gap-1 text-xs text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="modal-phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-dark"
                      >
                        Phone
                      </label>
                      <input
                        id="modal-phone"
                        name="phone"
                        type="tel"
                        value={values.phone}
                        onChange={handleChange}
                        placeholder="Your phone number"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'modal-phone-error' : undefined}
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink-dark outline-none transition-colors placeholder:text-ink-muted focus:ring-2 ${
                          errors.phone
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-surface-border focus:border-navy focus:ring-navy/15'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="modal-phone-error"
                          className="mt-1 flex items-center gap-1 text-xs text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="modal-category"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-dark"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="modal-category"
                        name="category"
                        value={values.category}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink-dark outline-none transition-colors focus:border-navy focus:ring-2 focus:ring-navy/15"
                      >
                        <option value="Dealer Partnership">Dealer Partnership</option>
                        <option value="Product / Brand Availability">
                          Product / Brand Availability
                        </option>
                        <option value="Branch / Distribution Hub">
                          Branch / Distribution Hub
                        </option>
                        <option value="Careers">Careers</option>
                        <option value="General Enquiry">General Enquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-subject"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-dark"
                    >
                      Subject <span className="text-racing">*</span>
                    </label>
                    <input
                      id="modal-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'modal-subject-error' : undefined}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink-dark outline-none transition-colors placeholder:text-ink-muted focus:ring-2 ${
                        errors.subject
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-surface-border focus:border-navy focus:ring-navy/15'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="modal-subject-error"
                        className="mt-1 flex items-center gap-1 text-xs text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="modal-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-dark"
                    >
                      Message <span className="text-racing">*</span>
                    </label>
                    <textarea
                      id="modal-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'modal-message-error' : undefined}
                      className={`w-full resize-none rounded-lg border px-3.5 py-2.5 text-sm text-ink-dark outline-none transition-colors placeholder:text-ink-muted focus:ring-2 ${
                        errors.message
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-surface-border focus:border-navy focus:ring-navy/15'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="modal-message-error"
                        className="mt-1 flex items-center gap-1 text-xs text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col-reverse items-stretch justify-between gap-3 pt-2 sm:flex-row sm:items-center">
                    <p className="text-xs text-ink-muted">
                      Demo submission &mdash; connect to backend mail API for live dispatch.
                    </p>
                    <button type="submit" className="btn-primary-orange shrink-0">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Submit Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
