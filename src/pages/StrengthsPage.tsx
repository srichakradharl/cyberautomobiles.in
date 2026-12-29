import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Headphones,
  Megaphone,
  Network,
  Truck,
  Users,
} from 'lucide-react';
import { assetUrl } from '../lib/assetUrl';
import { PageHero } from '../components/PageHero';
import { STRENGTHS, type StrengthIconName } from '../data/strengths';
import { FadeInView, StaggerCard, StaggerGrid } from '../components/MotionPrimitives';
import { useEnquiry } from '../context/EnquiryContext';

const ICON_MAP: Record<StrengthIconName, React.FC<{ className?: string }>> = {
  Briefcase,
  Headphones,
  Truck,
  Network,
  Megaphone,
  Users,
};

export const StrengthsPage: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <div>
      <PageHero
        eyebrow="Competitive Advantage"
        title="Our Strengths"
        subtitle="What Makes Cyber Automobiles the Driving Force Across South India"
      />

      {/* Strengths 3x2 Grid */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {STRENGTHS.map((item) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <StaggerCard key={item.title}>
                  <article className="card-corporate group relative flex h-full flex-col overflow-hidden p-8 transition-all duration-300 hover:-translate-y-1 hover:border-navy/20 hover:shadow-corporate-hover">
                    <div className="absolute inset-x-0 top-0 h-1 bg-navy transition-colors duration-300 group-hover:bg-racing" />
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="rounded-full bg-racing-light px-3 py-1 text-xs font-semibold text-racing">
                        {item.metric}
                      </span>
                    </div>
                    <h2 className="mt-6 font-heading text-xl font-bold text-navy-deep">
                      {item.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-body">
                      {item.description}
                    </p>
                  </article>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Real Distribution Infrastructure Visual Highlight */}
      <section className="bg-surface-grey py-16 lg:py-20">
        <div className="container-corporate">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <FadeInView className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={assetUrl('/images/branches/hyderabad-2.jpg')}
                  alt="Cyber Automobiles Hyderabad warehouse interior operations"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover shadow-corporate"
                />
                <img
                  src={assetUrl('/images/branches/vijayawada-1.jpeg')}
                  alt="Cyber Automobiles Vijayawada distribution center"
                  loading="lazy"
                  className="mt-6 aspect-[4/3] w-full rounded-xl object-cover shadow-corporate"
                />
              </div>
            </FadeInView>

            <FadeInView delay={0.1} className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-racing">
                Proven Execution
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy-deep">
                Engineered for 24-Hour Fulfillment
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-body sm:text-base">
                Every warehouse hub across Telangana, Andhra Pradesh, Karnataka, Tamil Nadu,
                and Kerala works in sync — combining technology-driven stock control with
                our dedicated 20-vehicle delivery fleet.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-surface-border pt-6">
                <div>
                  <p className="font-heading text-2xl font-extrabold text-navy-deep">24 hrs</p>
                  <p className="text-xs text-ink-muted">Order Dispatch</p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-racing">20</p>
                  <p className="text-xs text-ink-muted">In-House Vehicles</p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-navy-deep">400+</p>
                  <p className="text-xs text-ink-muted">Team Members</p>
                </div>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-white py-16">
        <div className="container-corporate">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy-deep via-navy to-navy-light px-6 py-12 text-center text-white shadow-corporate-hover sm:px-12 lg:py-16">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-racing/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to Partner with the Best?
              </h2>
              <p className="mt-3 text-base text-white/85">
                Join our network of 6,000+ satisfied dealers across South India
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link to="/contact" className="btn-primary-orange">
                  Get in Touch
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEnquiry({ category: 'Dealer Partnership' })}
                  className="btn-outline-light"
                >
                  Quick Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
