import { MouseEvent, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { AGENCY_METRICS, HERO_KEYVISUAL } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';

interface HeroSectionProps {
  onOpenInquiry: () => void;
}

export function HeroSection({ onOpenInquiry }: HeroSectionProps) {
  const tiltCardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const card = tiltCardRef.current;
    if (!card) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
  };

  const handleMouseLeave = () => {
    const card = tiltCardRef.current;
    if (!card) return;
    card.style.transform = 'rotateY(0deg) rotateX(0deg)';
  };

  return (
    <section className="bg-light-surface py-12 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Hero Copy */}
          <div className="animate-hero-enter flex flex-col items-start gap-6 lg:col-span-6">
            <span className="font-label text-[12px] font-medium uppercase leading-4 tracking-[0.08em] text-light-primary">
              CREATIVE DIGITAL AGENCY
            </span>

            <h1 className="font-display text-[32px] font-bold leading-[38px] tracking-[-0.75px] text-light-on-surface text-balance md:text-[56px] md:leading-[62px] md:tracking-[-1.4px] lg:text-[60px] lg:leading-[66px] lg:tracking-[-1.5px]">
              Merancang Identitas, Web, &amp; Pertumbuhan Digital.
            </h1>

            <p className="max-w-prose font-body text-[17px] leading-[27px] text-light-on-surface-variant text-pretty md:text-[18px] md:leading-[28px]">
              Designcub3 membantu bisnis tampil relevan dan kompetitif melalui
              Graphic Design yang berkarakter, Website Development berkinerja
              tinggi, serta Social Media Management yang terukur.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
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
            <RevealOnScroll delayMs={160} className="w-full">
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

          {/* Hero Keyvisual with Interactive 3D Tilt Stage & Orbit Ring */}
          <div className="hero-tilt-stage animate-hero-enter-delay relative lg:col-span-6">
            <div
              ref={tiltCardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="hero-tilt-card relative flex items-center justify-center p-4 md:p-6"
            >
              {/* Orbiting geometric accent ring */}
              <div
                aria-hidden="true"
                className="animate-hero-orbit pointer-events-none absolute inset-4 rounded-full border border-dashed border-light-outline-variant/60"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-light-primary" />
                <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-light-primary bg-light-secondary-container" />
              </div>

              {/* Floating 3D Keyvisual */}
              <div className="animate-hero-float relative z-10 mx-auto w-full max-w-lg">
                <ResilientImage
                  src={HERO_KEYVISUAL.src}
                  alt={HERO_KEYVISUAL.alt}
                  fallbackTitle="Designcub3 3D Creative Studio"
                  className="block aspect-square w-full rounded-full object-contain [mask-image:radial-gradient(circle,black_66%,transparent_98%)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
