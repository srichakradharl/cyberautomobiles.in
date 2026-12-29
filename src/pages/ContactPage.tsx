import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { COMPANY } from '../data/company';
import { WHY_CHOOSE_CYBER } from '../data/team';
import { validateEnquiryForm } from '../components/EnquiryModal';
import { FadeInView } from '../components/MotionPrimitives';

interface ContactValues {
  name: string;
  email: string;
  phone: string;
  category: string;
  subject: string;
  message: string;
}

const INITIAL_VALUES: ContactValues = {
  name: '',
  email: '',
  phone: '',
  category: 'Dealer Partnership',
  subject: '',
  message: '',
};

export const ContactPage: React.FC = () => {
  const [values, setValues] = useState<ContactValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateEnquiryForm(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setValues(INITIAL_VALUES);
  };

  return (
    <div>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle="Get in touch with us. We're here to help!"
      />

      {/* 3 Contact Info Cards */}
      <section className="relative z-10 -mt-8 pb-8">
        <div className="container-corporate">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="card-corporate flex flex-col items-center p-7 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-50 text-navy">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-lg font-bold text-navy-deep">Email Us</h2>
              <a
                href={`mailto:${COMPANY.email}`}
                className="mt-1 text-sm font-medium text-ink-body transition-colors hover:text-racing"
              >
                {COMPANY.email}
              </a>
            </div>

            <div className="card-corporate flex flex-col items-center p-7 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-racing-light text-racing">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-lg font-bold text-navy-deep">Call Us</h2>
              <p className="mt-1 text-sm text-ink-body">{COMPANY.phoneDisplay}</p>
            </div>

            <div className="card-corporate flex flex-col items-center p-7 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-50 text-navy">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-lg font-bold text-navy-deep">Visit Us</h2>
              <Link
                to="/presence"
                className="mt-1 text-sm font-medium text-ink-body transition-colors hover:text-racing"
              >
                {COMPANY.locationSummary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Highlights */}
      <section className="bg-surface-grey py-14 lg:py-20">
        <div className="container-corporate">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Form Column */}
            <FadeInView className="lg:col-span-7">
              <div className="card-corporate p-7 sm:p-9">
                <h2 className="font-heading text-2xl font-extrabold text-navy-deep">
                  Send us a Message
                </h2>
                <p className="mt-1.5 text-sm text-ink-body">
                  Fill out the form below for dealer partnerships, brand availability, or
                  general corporate enquiries.
                </p>

                {submitted && (
                  <div
                    role="status"
                    className="mt-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                    <div>
                      <p className="font-semibold">
                        Thank you for your message! We&apos;ll get back to you soon.
                      </p>
                      <p className="mt-0.5 text-xs text-green-700">
                        Note: Form validation and confirmation run client-side until connected
                        to a live email or CRM backend.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-dark"
                      >
                        Name <span className="text-racing">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={values.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className={`w-full rounded-lg border px-4 py-2.5 text-sm text-ink-dark outline-none transition-colors placeholder:text-ink-muted focus:ring-2 ${
                          errors.name
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-surface-border focus:border-navy focus:ring-navy/15'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="name-error"
                          className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-dark"
                      >
                        Email <span className="text-racing">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`w-full rounded-lg border px-4 py-2.5 text-sm text-ink-dark outline-none transition-colors placeholder:text-ink-muted focus:ring-2 ${
                          errors.email
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-surface-border focus:border-navy focus:ring-navy/15'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-dark"
                      >
                        Phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={values.phone}
                        onChange={handleChange}
                        placeholder="Your phone number"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={`w-full rounded-lg border px-4 py-2.5 text-sm text-ink-dark outline-none transition-colors placeholder:text-ink-muted focus:ring-2 ${
                          errors.phone
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-surface-border focus:border-navy focus:ring-navy/15'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="phone-error"
                          className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="category"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-dark"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={values.category}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-surface-border bg-white px-4 py-2.5 text-sm text-ink-dark outline-none transition-colors focus:border-navy focus:ring-2 focus:ring-navy/15"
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
                      htmlFor="subject"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-dark"
                    >
                      Subject <span className="text-racing">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'subject-error' : undefined}
                      className={`w-full rounded-lg border px-4 py-2.5 text-sm text-ink-dark outline-none transition-colors placeholder:text-ink-muted focus:ring-2 ${
                        errors.subject
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-surface-border focus:border-navy focus:ring-navy/15'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="subject-error"
                        className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-dark"
                    >
                      Message <span className="text-racing">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={`w-full resize-none rounded-lg border px-4 py-2.5 text-sm text-ink-dark outline-none transition-colors placeholder:text-ink-muted focus:ring-2 ${
                        errors.message
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-surface-border focus:border-navy focus:ring-navy/15'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button type="submit" className="btn-primary-orange w-full sm:w-auto">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </button>
                </form>
              </div>
            </FadeInView>

            {/* Right Sidebar */}
            <FadeInView delay={0.08} className="space-y-6 lg:col-span-5">
              <div className="card-corporate p-7 sm:p-8">
                <h2 className="font-heading text-xl font-bold text-navy-deep">
                  Why Choose Cyber?
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {WHY_CHOOSE_CYBER.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-medium text-ink-dark"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-racing"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-navy-deep to-navy p-7 text-white shadow-corporate-hover sm:p-8">
                <span className="inline-flex rounded-full bg-racing/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-200">
                  Dealer Network
                </span>
                <h3 className="mt-4 font-heading text-2xl font-extrabold">
                  Become a Dealer
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Join our network of 6,000+ successful dealers across South India. Experience
                  quality products, instant service, and reliable partnership.
                </p>
                <p className="mt-3 text-sm font-semibold text-orange-300">
                  Contact us today to discuss partnership opportunities!
                </p>
                <Link to="/presence" className="btn-outline-light mt-6 w-full sm:w-auto">
                  View Branch Addresses
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>
    </div>
  );
};
