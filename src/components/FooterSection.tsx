import { Mail } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface FooterSectionProps {
  onOpenInquiry: () => void;
}

export function FooterSection({ onOpenInquiry }: FooterSectionProps) {
  return (
    <footer
      id="kontak"
      className="bg-light-primary py-12 text-light-on-primary md:py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:px-12">
        <RevealOnScroll className="grid grid-cols-1 items-center gap-8 border-b border-light-on-primary-container/30 pb-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <span className="font-label text-[12px] font-medium uppercase leading-4 tracking-[0.08em] text-light-inverse-primary">
              MARI BERKOLABORASI
            </span>
            <h2 className="font-display text-[28px] font-bold leading-[34px] tracking-[-0.5px] text-light-on-primary text-balance md:text-[44px] md:leading-[50px] md:tracking-[-1px]">
              Siap Membangun Karya Digital Berikutnya Bersama Designcub3?
            </h2>
            <p className="max-w-prose font-body text-[17px] leading-[27px] text-light-inverse-primary text-pretty md:text-[18px] md:leading-[28px]">
              Diskusikan kebutuhan Graphic Design, Website Development, atau
              Social Media Management Anda langsung bersama tim kami.
            </p>
          </div>

          {/* Contact Actions: Email & Instagram */}
          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded bg-light-surface px-6 py-3.5 font-label text-[14px] font-semibold leading-5 text-light-primary transition-all duration-150 ease-out hover:bg-light-secondary-container active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-surface"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Kirim Email</span>
            </button>

            <a
              href="https://instagram.com/designcub3"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded border border-light-inverse-primary/50 bg-light-primary-container px-6 py-3.5 font-label text-[14px] font-semibold leading-5 text-light-on-primary transition-all duration-150 ease-out hover:bg-light-surface hover:text-light-primary active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-surface"
            >
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>Instagram Kami</span>
            </a>
          </div>
        </RevealOnScroll>

        {/* Bottom Bar */}
        <RevealOnScroll
          delayMs={100}
          variant="fade"
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-2">
            <span className="font-headline text-[16px] font-semibold leading-6 text-light-on-primary">
              Designcub3
            </span>
            <span className="font-body text-[15px] leading-6 text-light-inverse-primary">
              — Creative Digital Agency
            </span>
          </div>
          <p className="font-body text-[15px] leading-6 text-light-inverse-primary">
            © 2026 Designcub3. Seluruh hak cipta dilindungi.
          </p>
        </RevealOnScroll>
      </div>
    </footer>
  );
}
