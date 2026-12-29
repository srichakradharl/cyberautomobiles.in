import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Truck,
  Users,
} from 'lucide-react';
import { assetUrl } from '../lib/assetUrl';
import { HOME_PILLARS, HOME_STATS } from '../data/company';
import { BRAND_PARTNERS } from '../data/brands';
import { useEnquiry } from '../context/EnquiryContext';
import { FadeInView, StaggerCard, StaggerGrid } from '../components/MotionPrimitives';

const STAT_ICONS = [TrendingUp, Users, MapPin, Award];
const PILLAR_ICONS = [ShieldCheck, Award, MapPin];
const FEATURED_BRANDS = BRAND_PARTNERS.filter((b) => b.featured);

export const HomePage: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-dark text-white">
        <img
          src={assetUrl('/images/editorial/hero-automotive-parts.jpg')}
          alt="Precision automotive spare parts including machined gears, bearings, coil spring, and brake disc"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Clean directional gradient overlay for crisp AA+ text legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-deep/85 to-navy-dark/30"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-dark/70 to-transparent"
          aria-hidden="true"
        />

        <div className="container-corporate relative py-20 sm:py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-racing/45 bg-racing/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-orange-200 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-racing" aria-hidden="true" />
              Serving South India Since 1989
            </span>

            <h1 className="mt-5 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Three Decades. One Mission &mdash;{' '}
              <span className="text-orange-400">Trusted Spare Parts</span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              From O-Rings to engine parts, Cyber Automobiles is the heartbeat of South
              India&apos;s automotive network, connecting 6,000+ dealers with trusted,
              high-quality spare parts.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/about" className="btn-primary-orange">
                Our Story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn-outline-light">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overlapping KPI Stats Strip */}
      <section className="relative z-10 -mt-10 pb-8 sm:-mt-12">
        <div className="container-corporate">
          <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_STATS.map((stat, idx) => {
              const Icon = STAT_ICONS[idx];
              return (
                <StaggerCard key={stat.label}>
                  <div className="card-corporate group relative h-full overflow-hidden p-6">
                    <div className="absolute inset-x-0 top-0 h-1 bg-navy transition-colors duration-300 group-hover:bg-racing" />
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-heading text-3xl font-extrabold tracking-tight text-navy-deep sm:text-4xl">
                          {stat.value}
                        </p>
                        <p className="mt-1 font-heading text-sm font-bold text-ink-dark">
                          {stat.label}
                        </p>
                        <p className="mt-1 text-xs text-ink-muted">{stat.detail}</p>
                      </div>
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy transition-colors duration-300 group-hover:bg-racing/10 group-hover:text-racing">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Overview Pillars */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <FadeInView className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-racing">
              Corporate Overview
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy-deep sm:text-4xl">
              Excellence That Grows with You
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-body sm:text-lg">
              From a modest 200 sq.ft office to South India&apos;s leading spare parts
              distributor, our journey is powered by quality, service, and the trust of
              thousands of dealers.
            </p>
          </FadeInView>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOME_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx];
              return (
                <StaggerCard key={pillar.title}>
                  <Link
                    to={pillar.to}
                    className="card-corporate-interactive group flex h-full flex-col p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white transition-colors duration-300 group-hover:bg-racing">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-racing">
                      {pillar.eyebrow}
                    </p>
                    <h3 className="mt-1.5 font-heading text-xl font-bold text-navy-deep">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-body">
                      {pillar.description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors group-hover:text-racing">
                      Explore {pillar.title}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Infrastructure & Service Split */}
      <section className="bg-surface-grey py-16 lg:py-24">
        <div className="container-corporate">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <FadeInView className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl shadow-corporate-hover">
                <img
                  src={assetUrl('/images/editorial/about-heritage-warehouse.jpg')}
                  alt="Modern high-bay automotive spare parts distribution warehouse"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-navy-deep/92 px-3.5 py-2 text-xs font-semibold text-white shadow-md backdrop-blur-sm">
                    <Truck className="h-4 w-4 text-racing" aria-hidden="true" />
                    24-Hour Order Dispatch
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-lg bg-white/95 px-3.5 py-2 text-xs font-semibold text-navy-deep shadow-md backdrop-blur-sm">
                    3+ Lakh Sq.Ft Warehousing
                  </span>
                </div>
              </div>
            </FadeInView>

            <FadeInView delay={0.08} className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-racing">
                Built for Reliability
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy-deep sm:text-4xl">
                Operational Scale Across South India
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-body">
                Backed by modern inventory management, an in-house fleet, and over 400
                dedicated professionals, every facility ensures dealers receive genuine
                parts on time.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  'Every dealer order processed and delivered within 24 hours',
                  'In-house fleet of 20 vehicles across key South Indian corridors',
                  '60-member experienced marketing team serving remote and urban markets',
                  '400+ skilled professionals across management, sales, and operations',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-ink-dark">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-racing"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/strengths" className="btn-primary-navy">
                  View Our Strengths
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/presence" className="btn-outline-navy">
                  10 Distribution Hubs
                </Link>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Authorized Brand Partners Preview */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <FadeInView className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-racing">
                Authorized Distributor
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy-deep sm:text-4xl">
                Trusted Automotive Brand Partners
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">
                Partnering with 31 leading two-wheeler, four-wheeler, and OEM component
                manufacturers to deliver 100% genuine spare parts.
              </p>
            </div>
            <Link to="/products" className="btn-outline-navy shrink-0">
              Explore All 31 Brands
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeInView>

          <StaggerGrid className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {FEATURED_BRANDS.slice(0, 10).map((brand) => (
              <StaggerCard key={brand.name}>
                <Link
                  to="/products"
                  className="card-corporate-interactive flex h-28 flex-col items-center justify-center p-4"
                  title={`${brand.displayName} — ${brand.categoryLabel}`}
                >
                  <img
                    src={brand.logo}
                    alt={`${brand.displayName} logo`}
                    loading="lazy"
                    className="max-h-14 w-auto max-w-[130px] object-contain"
                  />
                </Link>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Authentic Facility & Team Spotlight */}
      <section className="bg-surface-grey py-16 lg:py-20">
        <div className="container-corporate">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <FadeInView className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-racing">
                Five States &middot; Ten Locations
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy-deep">
                Real Infrastructure. Real People.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-body sm:text-base">
                From our headquarters in Hyderabad to regional hubs in Vijayawada, Tirupati,
                Nellore, Visakhapatnam, Kurnool, Bengaluru, Mangaluru, Chennai, and Kerala,
                our local teams keep South India moving.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Telangana', 'Andhra Pradesh', 'Karnataka', 'Tamil Nadu', 'Kerala'].map(
                  (state) => (
                    <span
                      key={state}
                      className="rounded-full border border-navy/15 bg-white px-3 py-1 text-xs font-semibold text-navy"
                    >
                      {state}
                    </span>
                  )
                )}
              </div>
              <Link to="/presence" className="btn-primary-navy mt-7">
                Explore Our Presence
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </FadeInView>

            <FadeInView delay={0.1} className="lg:col-span-7">
              <figure className="overflow-hidden rounded-2xl bg-white p-2 shadow-corporate-hover">
                <img
                  src={assetUrl('/images/branches/hyderabad-1.jpg')}
                  alt="Cyber Automobiles Hyderabad headquarters and operations team"
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <figcaption className="flex items-center justify-between px-3 py-2.5 text-xs text-ink-body">
                  <span className="font-semibold text-navy-deep">
                    Cyber Automobiles &mdash; Hyderabad Distribution Headquarters
                  </span>
                  <span className="text-ink-muted">Telangana</span>
                </figcaption>
              </figure>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative overflow-hidden bg-navy py-16 text-white lg:py-20">
        <div
          className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-racing/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-corporate relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Partner with the Best?
            </h2>
            <p className="mt-3 text-base text-white/80">
              Join our network of 6,000+ satisfied dealers across South India. Experience
              quality products, 24-hour dispatch, and reliable partnership.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openEnquiry({ category: 'Dealer Partnership' })}
              className="btn-primary-orange"
            >
              Enquire Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link to="/contact" className="btn-outline-light">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
