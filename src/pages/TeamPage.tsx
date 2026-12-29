import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, MapPin, TrendingUp, Users } from 'lucide-react';
import { assetUrl } from '../lib/assetUrl';
import { PageHero } from '../components/PageHero';
import { CULTURE_POINTS, TEAM_HIGHLIGHTS, TEAM_PILLARS } from '../data/team';
import { useEnquiry } from '../context/EnquiryContext';
import { FadeInView, StaggerCard, StaggerGrid } from '../components/MotionPrimitives';

const PILLAR_ICONS = {
  Briefcase,
  TrendingUp,
  Users,
  MapPin,
};

export const TeamPage: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <div>
      <PageHero
        eyebrow="Our People"
        title="Our Team"
        subtitle="The Backbone of Cyber Automobiles' Success"
      />

      {/* 3 Highlight Stat Boxes */}
      <section className="relative z-10 -mt-8 pb-8">
        <div className="container-corporate">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {TEAM_HIGHLIGHTS.map((stat) => (
              <div
                key={stat.label}
                className={`rounded-2xl p-7 text-center text-white shadow-corporate-hover ${
                  stat.variant === 'orange' ? 'bg-racing' : 'bg-navy'
                }`}
              >
                <p className="font-heading text-4xl font-extrabold tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white/90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Culture Editorial Split */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-corporate">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <FadeInView className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl shadow-corporate-hover">
                <img
                  src={assetUrl('/images/editorial/team-corporate-operations.jpg')}
                  alt="Cyber Automobiles operations and management professionals collaborating"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </FadeInView>

            <FadeInView delay={0.08} className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-racing">
                Work Environment
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy-deep sm:text-4xl">
                Our Culture
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-body sm:text-base">
                {CULTURE_POINTS.map((point, idx) => (
                  <p key={idx}>{point}</p>
                ))}
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* 4 Department Pillars */}
      <section className="bg-surface-grey py-16 lg:py-20">
        <div className="container-corporate">
          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TEAM_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <StaggerCard key={pillar.title}>
                  <div className="card-corporate h-full p-8 transition-shadow hover:shadow-corporate-hover">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-bold text-navy-deep">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-body sm:text-base">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Real Hyderabad Team Group Photo */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-corporate">
          <FadeInView>
            <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-surface-border bg-white p-2 shadow-corporate-hover">
              <img
                src={assetUrl('/images/branches/hyderabad-1.jpg')}
                alt="Cyber Automobiles workforce assembled outside the Hyderabad headquarters"
                loading="lazy"
                className="aspect-[16/9] w-full rounded-xl object-cover"
              />
              <div className="px-4 py-3 text-center">
                <p className="font-heading text-sm font-bold text-navy-deep">
                  Team Cyber Automobiles &mdash; Hyderabad Headquarters
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Over 400 dedicated professionals driving service excellence across South India
                </p>
              </div>
            </div>
          </FadeInView>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-surface-grey py-16">
        <div className="container-corporate">
          <div className="rounded-2xl bg-gradient-to-r from-navy-deep via-navy to-navy-light px-6 py-12 text-center text-white shadow-corporate-hover sm:px-12">
            <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
              Join Our Growing Team
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-white/85">
              Be part of South India&apos;s leading automotive spare parts distributor
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    category: 'Careers',
                    subject: 'Career Enquiry — Cyber Automobiles',
                  })
                }
                className="btn-primary-orange"
              >
                Enquire About Careers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link to="/contact" className="btn-outline-light">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
