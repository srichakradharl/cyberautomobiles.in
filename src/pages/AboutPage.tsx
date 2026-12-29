import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, TrendingUp } from 'lucide-react';
import { assetUrl } from '../lib/assetUrl';
import { PageHero } from '../components/PageHero';
import {
  ABOUT_STORY_PARAGRAPHS,
  EXPANDING_HORIZONS,
  MILESTONES,
} from '../data/about';
import { FadeInView, StaggerCard, StaggerGrid } from '../components/MotionPrimitives';
import { useEnquiry } from '../context/EnquiryContext';

export const AboutPage: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <div>
      <PageHero
        eyebrow="Our Heritage"
        title="About Us"
        subtitle="The story of vision, perseverance, and excellence"
      />

      {/* Founder Story Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <FadeInView className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-racing">
                Founded in 1989
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-navy-deep sm:text-3xl lg:text-4xl">
                A Journey Fueled by Vision, Passion, and Persistence
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-body sm:text-base">
                {ABOUT_STORY_PARAGRAPHS.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </FadeInView>

            <FadeInView delay={0.1} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl shadow-corporate-hover">
                <img
                  src={assetUrl('/images/editorial/about-heritage-warehouse.jpg')}
                  alt="Cyber Automobiles modern warehouse scale built over three decades"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="grid grid-cols-3 divide-x divide-surface-border border-t border-surface-border bg-white">
                  <div className="p-4 text-center">
                    <p className="font-heading text-xl font-extrabold text-navy-deep sm:text-2xl">
                      1989
                    </p>
                    <p className="text-xs text-ink-muted">Year Founded</p>
                  </div>
                  <div className="p-4 text-center">
                    <p className="font-heading text-xl font-extrabold text-racing sm:text-2xl">
                      200 sq.ft
                    </p>
                    <p className="text-xs text-ink-muted">First Office</p>
                  </div>
                  <div className="p-4 text-center">
                    <p className="font-heading text-xl font-extrabold text-navy-deep sm:text-2xl">
                      3 Lakh+
                    </p>
                    <p className="text-xs text-ink-muted">Sq.ft Today</p>
                  </div>
                </div>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="bg-surface-grey py-16 lg:py-24">
        <div className="container-corporate">
          <FadeInView className="mx-auto max-w-3xl text-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
              <TrendingUp className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-navy-deep sm:text-4xl">
              Milestones of Growth
            </h2>
            <p className="mt-3 text-sm text-ink-body sm:text-base">
              Three and a half decades of expansion across South India&apos;s automotive
              aftermarket.
            </p>
          </FadeInView>

          <div className="relative mx-auto mt-14 max-w-5xl">
            {/* Vertical Spine */}
            <div
              className="absolute bottom-2 left-5 top-2 w-0.5 bg-gradient-to-b from-navy via-racing to-navy md:left-1/2 md:-translate-x-1/2"
              aria-hidden="true"
            />

            <StaggerGrid className="space-y-6 md:space-y-8">
              {MILESTONES.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <StaggerCard key={item.year} className="relative">
                    <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
                      {/* Left Side */}
                      <div
                        className={`pl-14 md:pl-0 ${
                          isEven ? 'md:text-right md:pr-8' : 'md:order-2 md:pl-8'
                        }`}
                      >
                        <div className="card-corporate inline-block w-full p-5 text-left transition-shadow hover:shadow-corporate-hover">
                          <span className="inline-flex items-center rounded-md bg-navy px-2.5 py-1 font-heading text-sm font-bold text-white">
                            {item.year}
                          </span>
                          <p className="mt-3 text-sm leading-relaxed text-ink-dark">
                            {item.event}
                          </p>
                        </div>
                      </div>

                      {/* Spacer for alternate column */}
                      <div
                        className={`hidden md:block ${isEven ? 'md:order-2' : 'md:order-1'}`}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Center Node Dot */}
                    <span
                      className="absolute left-5 top-6 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-racing shadow md:left-1/2"
                      aria-hidden="true"
                    />
                  </StaggerCard>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Expanding Horizons */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <FadeInView className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl shadow-corporate-hover">
                <img
                  src={assetUrl('/images/branches/hyderabad-1.jpg')}
                  alt="Cyber Automobiles headquarters in Hyderabad, Telangana"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </FadeInView>

            <FadeInView delay={0.1} className="lg:col-span-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-racing/10 text-racing">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-navy-deep sm:text-4xl">
                Expanding Horizons
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-body sm:text-base">
                {EXPANDING_HORIZONS.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/presence" className="btn-primary-navy">
                  View Our 10 Locations
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEnquiry({ category: 'Dealer Partnership' })}
                  className="btn-primary-orange"
                >
                  Partner With Us
                </button>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>
    </div>
  );
};
