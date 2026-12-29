import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin } from 'lucide-react';
import {
  COMPANY,
  FOOTER_COMPANY_LINKS,
  FOOTER_QUICK_LINKS,
} from '../data/company';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-navy-deep text-white">
      <div className="h-1 w-full bg-gradient-to-r from-navy via-racing to-navy" />

      <div className="container-corporate py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Logo & Overview */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 rounded-xl bg-white px-3.5 py-2 shadow-sm transition-transform hover:scale-[1.01]"
            >
              <img
                src={COMPANY.logo}
                alt="Cyber Automobiles Logo"
                className="h-10 w-auto object-contain"
              />
              <span className="font-heading text-base font-extrabold tracking-tight text-navy-deep">
                Cyber <span className="text-racing">Automobiles</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/75">
              {COMPANY.tagline}
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-wider text-white/50">
              {COMPANY.legalName}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center text-sm text-white/75 transition-colors hover:text-racing"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center text-sm text-white/75 transition-colors hover:text-racing"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-racing" aria-hidden="true" />
                <a
                  href={COMPANY.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {COMPANY.website}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-racing" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-racing" aria-hidden="true" />
                <span>{COMPANY.locationSummary} (Telangana, AP, Karnataka, TN &amp; Kerala)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-7 text-xs text-white/60 sm:flex-row">
          <p>{COMPANY.copyright}</p>
          <p>Trusted Automotive Spare Parts Distribution &middot; Est. 1989</p>
        </div>
      </div>
    </footer>
  );
};
