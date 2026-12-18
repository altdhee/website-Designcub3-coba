import { PORTFOLIO_ITEMS, PortfolioItem, SUCCESS_STORIES } from '../data/agencyData';
import { RevealOnScroll } from './RevealOnScroll';

interface SuccessStoriesSectionProps {
  onSelectPortfolio: (item: PortfolioItem) => void;
}

export function SuccessStoriesSection({
  onSelectPortfolio,
}: SuccessStoriesSectionProps) {
  return (
    <section
      id="stories"
      className="border-t border-light-outline-variant/40 bg-light-surface-container-low py-12 md:py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:px-12">
        {/* Header */}
        <RevealOnScroll className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] font-medium uppercase leading-4 tracking-[0.08em] text-light-primary">
              DAMPAK NYATA
            </span>
            <h2 className="font-display text-[28px] font-bold leading-[34px] tracking-[-0.5px] text-light-on-surface text-balance md:text-[44px] md:leading-[50px] md:tracking-[-1px]">
              Success Stories
            </h2>
          </div>
          <p className="max-w-md font-body text-[15px] leading-6 text-light-on-surface-variant text-pretty">
            Keberhasilan klien adalah tolok ukur utama kami. Berikut hasil
            terukur dari kolaborasi strategis bersama Designcub3.
          </p>
        </RevealOnScroll>

        {/* Success Stories Grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {SUCCESS_STORIES.map((story, index) => {
            const linkedPortfolio = PORTFOLIO_ITEMS.find(
              (p) => p.id === story.portfolioId
            );

            return (
              <RevealOnScroll
                key={story.id}
                delayMs={index * 80}
                variant="subtle-scale"
                className="h-full min-w-0"
              >
                <article
                  onClick={() => {
                    if (linkedPortfolio) {
                      onSelectPortfolio(linkedPortfolio);
                    }
                  }}
                  className="group flex h-full min-w-0 cursor-pointer flex-col justify-between gap-6 rounded-lg border border-light-outline-variant/40 bg-light-surface p-6 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-light-primary/50 active:scale-[0.99] lg:p-8"
                >
                  <div className="flex min-w-0 flex-col gap-4">
                    <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-light-outline-variant/40 pb-4">
                      <span className="shrink-0 font-display text-[28px] font-bold leading-[34px] tracking-[-0.5px] text-light-primary tabular-nums md:text-[36px] md:leading-[42px] lg:text-[44px] lg:leading-[50px] lg:tracking-[-1px]">
                        {story.metricValue}
                      </span>
                      <span className="min-w-0 max-w-full break-words font-label text-[12px] font-medium uppercase leading-4 tracking-[0.06em] text-light-on-surface-variant">
                        {story.metricLabel}
                      </span>
                    </div>

                    <h3 className="font-headline text-[20px] font-semibold leading-7 text-light-on-surface transition-colors duration-150 group-hover:text-light-primary">
                      {story.title}
                    </h3>

                    <p className="font-body text-[15px] leading-6 text-light-on-surface-variant text-pretty">
                      {story.quote}
                    </p>
                  </div>

                  <footer className="flex items-center gap-3 pt-2">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-light-primary font-label text-[12px] font-medium leading-4 tracking-[0.04em] text-light-on-primary transition-transform duration-200 group-hover:scale-105">
                      {story.authorInitials}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-title text-[16px] font-semibold leading-6 text-light-on-surface">
                        {story.authorName}
                      </span>
                      <span className="font-body text-[15px] leading-6 text-light-on-surface-variant">
                        {story.authorRole}
                      </span>
                    </div>
                  </footer>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
