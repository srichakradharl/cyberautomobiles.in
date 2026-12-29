import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../data/company';
import { useEnquiry } from '../context/EnquiryContext';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b bg-white transition-all duration-300 ${
        scrolled
          ? 'border-surface-border shadow-nav'
          : 'border-surface-border/80'
      }`}
    >
      {/* Subtle corporate top bar accent */}
      <div className="h-[3px] w-full bg-gradient-to-r from-navy-deep via-navy to-racing" />

      <div className="container-corporate">
        <div className="flex h-[74px] items-center justify-between gap-3">
          {/* Left: Original Logo + Company Name */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 xl:gap-3"
            aria-label="Cyber Automobiles Home"
          >
            <img
              src={COMPANY.logo}
              alt="Cyber Automobiles Logo"
              className="h-10 w-auto shrink-0 object-contain sm:h-11 xl:h-12"
            />
            <div className="flex flex-col leading-none">
              <span className="font-heading text-base font-extrabold tracking-tight text-navy-deep sm:text-lg xl:text-xl">
                Cyber <span className="text-racing">Automobiles</span>
              </span>
              <span className="mt-0.5 hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted xl:block">
                Since 1989 &middot; South India
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy xl:px-3.5 xl:text-sm ${
                    isActive
                      ? 'text-navy-deep'
                      : 'text-ink-body hover:bg-navy-50/70 hover:text-navy'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        className="absolute bottom-0.5 left-2.5 right-2.5 h-[2.5px] rounded-full bg-racing xl:left-3.5 xl:right-3.5"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Enquire Now CTA + Mobile Menu Button */}
          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden sm:block">
              <button
                type="button"
                onClick={() => openEnquiry()}
                className="btn-primary-orange px-4 py-2 text-[13px] xl:px-5 xl:py-2.5 xl:text-sm"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-surface-border text-navy-deep transition-colors hover:bg-surface-grey focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-surface-border bg-white shadow-lg lg:hidden"
          >
            <nav
              className="container-corporate flex flex-col gap-1 py-4"
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-navy-50 font-semibold text-navy-deep'
                        : 'text-ink-dark hover:bg-surface-grey hover:text-navy'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-racing" aria-hidden="true" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
              <div className="mt-3 border-t border-surface-border pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openEnquiry();
                  }}
                  className="btn-primary-orange w-full"
                >
                  Enquire Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
