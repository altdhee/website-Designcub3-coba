import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { PortfolioItem, ServiceCategory, SUCCESS_STORIES } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface CaseStudyModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onStartSimilarProject: (category: ServiceCategory) => void;
}

export function CaseStudyModal({
  item,
  onClose,
  onStartSimilarProject,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const relatedStory = SUCCESS_STORIES.find((story) => story.id === item.storyId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-primary/70 p-4 backdrop-blur-xs md:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-light-outline-variant/40 bg-light-surface shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-light-outline-variant/40 bg-light-surface/95 px-6 py-4 backdrop-blur-sm md:px-8">
          <div className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.06em] text-light-on-surface-variant">
            <span className="text-light-primary">{item.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{item.client}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{item.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup studi kasus"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-light-outline-variant/60 bg-light-surface text-light-on-surface transition-colors hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-6 p-6 md:p-8">
          <div className="overflow-hidden rounded-lg border border-light-outline-variant/40 bg-light-surface-container-low">
            <ResilientImage
              src={item.imageSrc}
              alt={item.imageAlt}
              fallbackTitle={item.title}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-4 border-b border-light-outline-variant/40 pb-6 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1.5">
              <h2
                id="case-study-title"
                className="font-display text-[24px] font-bold leading-8 tracking-[-0.5px] text-light-on-surface text-balance md:text-[32px] md:leading-[38px]"
              >
                {item.title}
              </h2>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant">
                Durasi pengerjaan: {item.timeline}
              </p>
            </div>

            <div className="flex shrink-0 flex-col sm:items-end">
              <span className="font-display text-[28px] font-bold leading-9 text-light-primary tabular-nums md:text-[34px]">
                {item.metricValue}
              </span>
              <span className="font-label text-[12px] font-medium uppercase tracking-[0.06em] text-light-on-surface-variant">
                {item.metricLabel}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-[16px] font-semibold text-light-on-surface">
                Tantangan Bisnis
              </h3>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant text-pretty">
                {item.challenge}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-[16px] font-semibold text-light-on-surface">
                Pendekatan Designcub3
              </h3>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant text-pretty">
                {item.solution}
              </p>
            </div>
          </div>

          {/* Deliverables */}
          <div className="flex flex-col gap-3 rounded-lg bg-light-surface-container-low p-5">
            <h3 className="font-headline text-[15px] font-semibold text-light-on-surface">
              Lingkup Pekerjaan &amp; Deliverables
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {item.deliverables.map((deliverable) => (
                <li
                  key={deliverable}
                  className="flex items-center gap-2 font-body text-[14px] leading-5 text-light-on-surface"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-light-primary"
                    aria-hidden="true"
                  />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>

          {relatedStory && (
            <blockquote className="rounded-lg border border-light-outline-variant/50 bg-light-surface p-5">
              <p className="font-body text-[15px] leading-6 text-light-on-surface text-pretty">
                {relatedStory.quote}
              </p>
              <footer className="mt-3 flex items-center gap-2 text-[14px] text-light-on-surface-variant">
                <span className="font-semibold text-light-on-surface">
                  {relatedStory.authorName}
                </span>
                <span aria-hidden="true">·</span>
                <span>{relatedStory.authorRole}</span>
              </footer>
            </blockquote>
          )}

          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant/40 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded border border-light-outline-variant px-5 py-2.5 font-label text-[14px] font-semibold text-light-on-surface transition-colors hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Tutup
            </button>

            <button
              type="button"
              onClick={() => onStartSimilarProject(item.category)}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded bg-light-primary px-6 py-2.5 font-label text-[14px] font-semibold text-light-on-primary transition-colors hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Diskusikan Proyek Serupa</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
