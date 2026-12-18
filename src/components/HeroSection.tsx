import { ArrowDown, Box } from 'lucide-react';
import { AGENCY_METRICS, HERO_KEYVISUAL } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';

interface HeroSectionProps {
  onOpenInquiry: () => void;
}

export function HeroSection({ onOpenInquiry }: HeroSectionProps) {
  return (
    <section className="bg-light-surface py-12 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Hero Copy */}
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <span
              className="animate-dc3-enter font-label text-[12px] font-medium uppercase leading-4 tracking-[0.08em] text-light-primary"
              style={{ animationDelay: '0ms' }}
            >
              CREATIVE DIGITAL AGENCY
            </span>

            <h1
              className="animate-dc3-enter font-display text-[32px] font-bold leading-[38px] tracking-[-0.75px] text-light-on-surface text-balance md:text-[56px] md:leading-[62px] md:tracking-[-1.4px] lg:text-[60px] lg:leading-[66px] lg:tracking-[-1.5px]"
              style={{ animationDelay: '60ms' }}
            >
              Merancang Identitas, Web, &amp; Pertumbuhan Digital.
            </h1>

            <p
              className="animate-dc3-enter max-w-prose font-body text-[17px] leading-[27px] text-light-on-surface-variant text-pretty md:text-[18px] md:leading-[28px]"
              style={{ animationDelay: '120ms' }}
            >
              Designcub3 membantu bisnis tampil relevan dan kompetitif melalui
              Graphic Design yang berkarakter, Website Development berkinerja
              tinggi, serta Social Media Management yang terukur.
            </p>

            <div
              className="animate-dc3-enter flex flex-wrap items-center gap-4 pt-1"
              style={{ animationDelay: '170ms' }}
            >
              <a
                href="#portofolio"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded bg-light-primary px-6 py-3.5 font-label text-[14px] font-semibold leading-5 text-light-on-primary transition-all duration-150 ease-out hover:bg-light-primary-container active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Lihat Portofolio</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded border border-light-outline-variant bg-light-surface px-6 py-3.5 font-label text-[14px] font-semibold leading-5 text-light-primary transition-all duration-150 ease-out hover:border-light-primary hover:bg-light-surface-container-low active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Diskusi Proyek</span>
              </button>
            </div>

            {/* Key Agency Metrics */}
            <RevealOnScroll delayMs={180} className="w-full">
              <div className="mt-2 grid w-full grid-cols-3 gap-4 border-t border-light-outline-variant/50 pt-6">
                {AGENCY_METRICS.map((metric) => (
                  <div key={metric.label} className="flex flex-col gap-1">
                    <span className="font-headline text-[22px] font-semibold leading-8 tracking-[-0.25px] text-light-primary tabular-nums md:text-[24px]">
                      {metric.value}
                    </span>
                    <span className="font-body text-[14px] leading-5 text-light-on-surface-variant md:text-[15px] md:leading-6">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>

          {/* Hero Keyvisual */}
          <RevealOnScroll
            delayMs={100}
            variant="subtle-scale"
            className="relative lg:col-span-6"
          >
            <div className="overflow-hidden rounded-xl border border-light-outline-variant/40 bg-light-surface-container-low">
              <ResilientImage
                src={HERO_KEYVISUAL.src}
                alt={HERO_KEYVISUAL.alt}
                fallbackTitle="Designcub3 Architectural Studio"
                className="block aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
              />
            </div>

            <RevealOnScroll
              delayMs={220}
              className="mt-4 max-w-xs md:absolute md:bottom-6 md:left-6 md:mt-0"
            >
              <div className="rounded-lg border border-light-primary-container bg-light-primary p-4 text-light-on-primary md:p-6">
                <div className="mb-1.5 flex items-center gap-2">
                  <Box
                    className="h-4 w-4 shrink-0 text-light-inverse-primary"
                    aria-hidden="true"
                  />
                  <span className="font-label text-[12px] font-medium uppercase leading-4 tracking-[0.06em] text-light-inverse-primary">
                    360° DIGITAL CRAFT
                  </span>
                </div>
                <p className="font-body text-[14px] leading-[22px] text-light-on-primary md:text-[15px] md:leading-6">
                  Sinergi desain visual, teknologi web, dan strategi konten
                  dalam satu tim terpadu.
                </p>
              </div>
            </RevealOnScroll>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
