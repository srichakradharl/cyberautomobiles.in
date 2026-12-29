import React from 'react';
import { motion } from 'framer-motion';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  children,
}) => {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      {/* Subtle geometric engineering grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />
      {/* Directional navy & warm orange radial accent */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-racing/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-navy-light/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-corporate relative py-14 sm:py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-racing/40 bg-racing/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-orange-200">
            <span className="h-1.5 w-1.5 rounded-full bg-racing" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            {subtitle}
          </p>
          {children && <div className="mt-7">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
};
