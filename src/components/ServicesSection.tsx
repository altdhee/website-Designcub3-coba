import { Code2, Megaphone, Palette } from 'lucide-react';
import {
  CORE_SERVICES,
  SERVICES_KEYVISUAL,
  ServiceCategory,
  ServiceItem,
} from '../data/agencyData';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';

interface ServicesSectionProps {
  onSelectService: (category: ServiceCategory) => void;
}

function renderServiceIcon(iconName: ServiceItem['iconName']) {
  switch (iconName) {
    case 'palette':
      return <Palette className="h-6 w-6" aria-hidden="true" />;
    case 'code':
      return <Code2 className="h-6 w-6" aria-hidden="true" />;
    case 'campaign':
      return <Megaphone className="h-6 w-6" aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="layanan"
      className="border-y border-light-outline-variant/40 bg-light-surface-container-low py-12 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Intro + Services Hero Keyvisual */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <RevealOnScroll className="flex flex-col gap-4">
              <span className="font-label text-[12px] font-medium uppercase leading-4 tracking-[0.08em] text-light-primary">
                LAYANAN INTI
              </span>
              <h2 className="font-headline text-[24px] font-semibold leading-[30px] tracking-[-0.25px] text-light-on-surface text-balance md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
                Tiga Pilar Kreatif untuk Pertumbuhan Brand Anda
              </h2>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant text-pretty">
                Setiap layanan dirancang saling terhubung agar identitas merek
                Anda konsisten di setiap titik sentuh digital.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100} variant="subtle-scale">
              <div className="overflow-hidden rounded-xl border border-light-outline-variant/40 bg-light-surface p-4">
                <ResilientImage
                  src={SERVICES_KEYVISUAL.src}
                  alt={SERVICES_KEYVISUAL.alt}
                  fallbackTitle="Designcub3 Isometric Studio"
                  className="block aspect-square w-full object-contain"
                />
              </div>
            </RevealOnScroll>
          </div>

          {/* Right 3 Core Services List */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {CORE_SERVICES.map((service, index) => (
              <RevealOnScroll key={service.id} delayMs={index * 80}>
                <article
                  onClick={() => onSelectService(service.id)}
                  className="group flex cursor-pointer flex-col justify-between gap-6 rounded-lg border border-light-outline-variant/40 bg-light-surface p-6 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-light-primary/50 active:scale-[0.995] sm:flex-row sm:items-center md:p-8"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-light-secondary-container text-light-primary transition-all duration-200 group-hover:scale-105 group-hover:bg-light-primary group-hover:text-light-on-primary">
                      {renderServiceIcon(service.iconName)}
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-[20px] font-semibold leading-7 text-light-on-surface transition-colors duration-150 group-hover:text-light-primary">
                        {service.title}
                      </h3>
                      <p className="max-w-prose font-body text-[15px] leading-6 text-light-on-surface-variant">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 whitespace-nowrap font-label text-[12px] font-medium uppercase leading-4 tracking-[0.06em] text-light-primary">
                    {service.disciplines}
                  </span>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
