import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Car,
  CheckCircle2,
  Package,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  BRAND_CATEGORIES,
  BRAND_PARTNERS,
  PRODUCT_SEGMENTS,
  type BrandCategory,
} from '../data/brands';
import { useEnquiry } from '../context/EnquiryContext';
import { FadeInView } from '../components/MotionPrimitives';

export const ProductsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<BrandCategory>('all');
  const { openEnquiry } = useEnquiry();

  const categoryCounts = useMemo(() => {
    return {
      all: BRAND_PARTNERS.length,
      'two-wheeler': BRAND_PARTNERS.filter((b) => b.category === 'two-wheeler').length,
      'four-wheeler': BRAND_PARTNERS.filter((b) => b.category === 'four-wheeler').length,
      'oem-components': BRAND_PARTNERS.filter((b) => b.category === 'oem-components').length,
    };
  }, []);

  const filteredBrands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BRAND_PARTNERS.filter((brand) => {
      const matchesCategory =
        activeCategory === 'all' || brand.category === activeCategory;
      const matchesQuery =
        !q ||
        brand.name.toLowerCase().includes(q) ||
        brand.displayName.toLowerCase().includes(q) ||
        brand.categoryLabel.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, activeCategory]);

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
  };

  return (
    <div>
      <PageHero
        eyebrow="Authorized Portfolio"
        title="Our Products"
        subtitle="Authorized Distributor for India's Leading Automotive Brands"
      />

      {/* Intro Card */}
      <section className="bg-white pt-14 lg:pt-16">
        <div className="container-corporate">
          <FadeInView>
            <div className="card-corporate flex flex-col items-start gap-5 border-l-4 border-l-racing bg-gradient-to-br from-navy-50/70 via-white to-white p-7 sm:flex-row sm:items-center sm:p-9">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                <Package className="h-7 w-7" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-navy-deep sm:text-2xl">
                  Premium Brand Partners
                </h2>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-ink-body sm:text-base">
                  At Cyber Automobiles, we partner with the most trusted names in the
                  automotive industry. As authorized distributors, we bring you a wide range
                  of premium two-wheeler and four-wheeler spare parts ensuring every product
                  we deliver is 100% genuine, high-performing, and built to last.
                </p>
              </div>
            </div>
          </FadeInView>
        </div>
      </section>

      {/* Search, Filter & Brand Grid */}
      <section className="bg-white py-12 lg:py-16">
        <div className="container-corporate">
          {/* Toolbar */}
          <div className="flex flex-col gap-4 rounded-2xl border border-surface-border bg-surface-grey p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Tabs */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter brands by segment"
            >
              {BRAND_CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      isSelected
                        ? 'bg-navy text-white shadow-sm'
                        : 'bg-white text-ink-body hover:bg-navy-50 hover:text-navy'
                    }`}
                  >
                    {cat.label}{' '}
                    <span
                      className={`ml-1 rounded-full px-1.5 py-0.5 text-[11px] ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-surface-grey text-ink-muted'
                      }`}
                    >
                      {categoryCounts[cat.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Search Input */}
            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brands (e.g. Bajaj, SKF, TATA)..."
                aria-label="Search automotive brand partners"
                className="w-full rounded-lg border border-surface-border bg-white py-2.5 pl-10 pr-9 text-sm text-ink-dark outline-none transition-colors placeholder:text-ink-muted focus:border-navy focus:ring-2 focus:ring-navy/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-muted hover:bg-surface-grey hover:text-navy"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-5 flex items-center justify-between text-xs text-ink-muted sm:text-sm">
            <p>
              Showing <span className="font-semibold text-navy-deep">{filteredBrands.length}</span>{' '}
              of {BRAND_PARTNERS.length} authorized brand partners
            </p>
            {(searchQuery || activeCategory !== 'all') && (
              <button
                type="button"
                onClick={clearFilters}
                className="font-semibold text-racing hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Grid */}
          {filteredBrands.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-surface-border bg-surface-grey/60 px-6 py-16 text-center">
              <Search className="mx-auto h-10 w-10 text-ink-muted" aria-hidden="true" />
              <h3 className="mt-4 font-heading text-lg font-bold text-navy-deep">
                No matching brand partners found
              </h3>
              <p className="mt-1 text-sm text-ink-body">
                No brands matched &ldquo;{searchQuery}&rdquo;. Try another keyword or view all
                categories.
              </p>
              <button type="button" onClick={clearFilters} className="btn-primary-navy mt-6">
                Show All 31 Brands
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filteredBrands.map((brand) => (
                <div
                  key={brand.name}
                  className="card-corporate group flex flex-col justify-between p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-corporate-hover"
                >
                  <div className="flex h-24 items-center justify-center rounded-lg bg-white p-2">
                    <img
                      src={brand.logo}
                      alt={`${brand.displayName} logo`}
                      loading="lazy"
                      className="max-h-16 w-auto max-w-full object-contain"
                    />
                  </div>
                  <div className="mt-3 border-t border-surface-border/70 pt-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-heading text-sm font-bold text-navy-deep">
                          {brand.displayName}
                        </p>
                        <p className="text-[11px] font-medium text-ink-muted">
                          {brand.categoryLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openEnquiry({
                            category: 'Product / Brand Availability',
                            subject: `Product Enquiry — ${brand.displayName}`,
                          })
                        }
                        aria-label={`Enquire about ${brand.displayName} products`}
                        className="shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold text-racing transition-colors hover:bg-racing-light"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Two-Wheeler & Four-Wheeler Segments */}
      <section className="bg-surface-grey py-16 lg:py-20">
        <div className="container-corporate">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRODUCT_SEGMENTS.map((segment, idx) => {
              const Icon = idx === 0 ? Wrench : Car;
              return (
                <FadeInView key={segment.id} delay={idx * 0.08}>
                  <div className="card-corporate h-full p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-heading text-2xl font-bold text-navy-deep">
                      {segment.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-body sm:text-base">
                      {segment.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory(segment.id);
                        window.scrollTo({ top: 320, behavior: 'smooth' });
                      }}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-racing hover:underline"
                    >
                      Filter {segment.title}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </FadeInView>
              );
            })}
          </div>

          {/* Quality Assurance Statement */}
          <FadeInView className="mt-10">
            <div className="rounded-2xl bg-gradient-to-r from-navy-deep to-navy p-8 text-center text-white shadow-corporate-hover sm:p-10">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-racing/20 text-racing">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-2xl font-extrabold sm:text-3xl">
                Setting the Standard in Automotive Excellence
              </h2>
              <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-white/80 sm:text-base">
                Our commitment to superior quality has made us a trusted partner for over
                6,000 dealers across South India. Each product we distribute is rigorously
                vetted for authenticity and performance.
              </p>
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    category: 'Product / Brand Availability',
                    subject: 'General Product Range Enquiry',
                  })
                }
                className="btn-primary-orange mt-7"
              >
                Request Product Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </FadeInView>
        </div>
      </section>
    </div>
  );
};
