import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  PortfolioItem,
  ServiceCategory,
} from '../data/agencyData';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';

interface PortfolioSectionProps {
  activeFilter: 'all' | ServiceCategory;
  onFilterChange: (filter: 'all' | ServiceCategory) => void;
  onSelectPortfolio: (item: PortfolioItem) => void;
}

export function PortfolioSection({
  activeFilter,
  onFilterChange,
  onSelectPortfolio,
}: PortfolioSectionProps) {
  const filteredItems =
    activeFilter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section id="portofolio" className="bg-light-surface py-12 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:px-12">
        {/* Section Header & Interactive Filters */}
        <RevealOnScroll className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] font-medium uppercase leading-4 tracking-[0.08em] text-light-primary">
              KARYA TERPILIH
            </span>
            <h2 className="font-display text-[28px] font-bold leading-[34px] tracking-[-0.5px] text-light-on-surface text-balance md:text-[44px] md:leading-[50px] md:tracking-[-1px]">
              Featured Portfolios
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter portofolio berdasarkan layanan"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onFilterChange(filter.id)}
                  className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full px-4 py-2 font-label text-[14px] font-semibold leading-5 transition-all duration-150 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant/60 bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-secondary-container hover:text-light-primary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {filteredItems.map((item, index) => (
            <RevealOnScroll
              key={item.id}
              delayMs={index * 80}
              variant="subtle-scale"
              className="h-full"
            >
              <button
                key={`${activeFilter}-${item.id}`}
                type="button"
                onClick={() => onSelectPortfolio(item)}
                className="animate-dc3-enter group flex h-full w-full cursor-pointer flex-col justify-between gap-4 rounded-lg border border-light-outline-variant/50 bg-light-surface p-4 text-left transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1 hover:border-light-primary/60 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <div className="flex w-full flex-col gap-4">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-md bg-light-surface-container">
                    <ResilientImage
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                    />
                  </div>

                  <header className="flex items-start justify-between gap-4 px-1">
                    <div className="flex flex-col gap-1">
                      <span className="font-label text-[12px] font-medium uppercase leading-4 tracking-[0.06em] text-light-primary">
                        {item.categoryLabel}
                      </span>
                      <h3 className="font-headline text-[20px] font-semibold leading-7 text-light-on-surface transition-colors duration-150 group-hover:text-light-primary">
                        {item.title}
                      </h3>
                    </div>
                    <ArrowUpRight
                      className="mt-1 h-5 w-5 shrink-0 text-light-primary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </header>
                </div>

                <p className="px-1 pb-1 font-body text-[15px] leading-6 text-light-on-surface-variant">
                  {item.summary}
                </p>
              </button>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
