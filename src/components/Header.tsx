import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#stories', label: 'Success Stories' },
  { href: '#kontak', label: 'Kontak' },
];

export function Header({ onOpenInquiry }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant/40 bg-light-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 md:h-20 md:px-12">
        {/* Zone 1: Single-line Brand Mark */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded bg-light-primary text-light-on-primary">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" />
              <path d="M12 22V12" />
              <path d="M21 7L12 12L3 7" />
            </svg>
          </span>
          <span className="font-headline text-[20px] font-semibold leading-7 tracking-tight text-light-on-surface">
            Designcub3
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap font-label text-[14px] font-semibold leading-5 text-light-on-surface-variant underline-offset-4 transition-colors duration-150 ease-out hover:text-light-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded bg-light-primary px-4 py-2.5 font-label text-[14px] font-semibold leading-5 text-light-on-primary transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary md:px-6"
          >
            Mulai Proyek
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded border border-light-outline-variant/60 text-light-on-surface transition-colors hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-light-outline-variant/40 bg-light-surface px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded px-2 font-label text-[15px] font-semibold text-light-on-surface transition-colors hover:bg-light-surface-container-low hover:text-light-primary"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
