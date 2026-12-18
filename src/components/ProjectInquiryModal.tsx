import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Mail, Send, X } from 'lucide-react';
import { ServiceCategory } from '../data/agencyData';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  initialService?: ServiceCategory;
  onClose: () => void;
}

const SERVICE_OPTIONS: Array<{ value: ServiceCategory; label: string }> = [
  { value: 'graphic-design', label: 'Graphic Design & Branding' },
  { value: 'website-development', label: 'Website Development' },
  { value: 'social-media', label: 'Social Media Management' },
];

export function ProjectInquiryModal({
  isOpen,
  initialService = 'graphic-design',
  onClose,
}: ProjectInquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState<ServiceCategory>(initialService);
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    brief?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors: { name?: string; email?: string; brief?: string } = {};

    if (!name.trim()) {
      nextErrors.name = 'Mohon masukkan nama lengkap Anda.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      nextErrors.email = 'Alamat email wajib diisi.';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Format alamat email tidak valid.';
    }
    if (!brief.trim() || brief.trim().length < 10) {
      nextErrors.brief =
        'Ceritakan kebutuhan proyek Anda minimal 10 karakter.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setName('');
    setEmail('');
    setCompany('');
    setBrief('');
    setErrors({});
    setSubmitted(false);
    onClose();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@designcub3.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-primary/70 p-4 backdrop-blur-xs md:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-light-outline-variant/40 bg-light-surface shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant/40 px-6 py-4 md:px-8">
          <div>
            <span className="font-label text-[12px] font-medium uppercase tracking-[0.06em] text-light-primary">
              MULAI KOLABORASI
            </span>
            <h2
              id="inquiry-modal-title"
              className="font-headline text-[20px] font-semibold leading-7 text-light-on-surface"
            >
              Diskusikan Proyek Bersama Designcub3
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir proyek"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-light-outline-variant/60 bg-light-surface text-light-on-surface transition-colors hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-start gap-5 p-6 md:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-light-secondary-container text-light-primary">
              <Check className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-[22px] font-semibold text-light-on-surface">
                Brief Proyek Terkirim
              </h3>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant">
                Terima kasih, <span className="font-semibold text-light-on-surface">{name}</span>. Tim produser kreatif Designcub3 akan meninjau kebutuhan{' '}
                <span className="font-semibold text-light-on-surface">
                  {SERVICE_OPTIONS.find((opt) => opt.value === service)?.label}
                </span>{' '}
                Anda dan menghubungi melalui{' '}
                <span className="font-semibold text-light-on-surface">{email}</span>{' '}
                dalam 1×24 jam kerja.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded bg-light-primary px-6 py-2.5 font-label text-[14px] font-semibold text-light-on-primary transition-colors hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Kembali ke Beranda
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded border border-light-outline-variant px-5 py-2.5 font-label text-[14px] font-semibold text-light-on-surface transition-colors hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Kirim Brief Lain
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-6 md:p-8">
            {/* Direct Email Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-light-surface-container-low p-4">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-light-primary" aria-hidden="true" />
                <a
                  href="mailto:hello@designcub3.com"
                  className="font-label text-[14px] font-semibold text-light-primary underline-offset-4 hover:underline"
                >
                  hello@designcub3.com
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded border border-light-outline-variant bg-light-surface px-3 py-1.5 font-label text-[12px] font-semibold text-light-on-surface transition-colors hover:bg-light-secondary-container"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-light-primary" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Salin Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="inquiry-name"
                  className="font-label text-[13px] font-semibold text-light-on-surface"
                >
                  Nama Lengkap
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Nadia Kusuma"
                  className="min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
                {errors.name && (
                  <span className="font-body text-[13px] text-light-error">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="inquiry-email"
                  className="font-label text-[13px] font-semibold text-light-on-surface"
                >
                  Email Kerja
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="nadia@perusahaan.com"
                  className="min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
                {errors.email && (
                  <span className="font-body text-[13px] text-light-error">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="inquiry-company"
                  className="font-label text-[13px] font-semibold text-light-on-surface"
                >
                  Nama Brand / Perusahaan
                </label>
                <input
                  id="inquiry-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Opsional"
                  className="min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="inquiry-service"
                  className="font-label text-[13px] font-semibold text-light-on-surface"
                >
                  Layanan Utama
                </label>
                <select
                  id="inquiry-service"
                  value={service}
                  onChange={(e) => setService(e.target.value as ServiceCategory)}
                  className="min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="inquiry-brief"
                className="font-label text-[13px] font-semibold text-light-on-surface"
              >
                Ringkasan Kebutuhan Proyek
              </label>
              <textarea
                id="inquiry-brief"
                rows={4}
                value={brief}
                onChange={(e) => {
                  setBrief(e.target.value);
                  if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                }}
                placeholder="Jelaskan target bisnis, linimasa, atau ruang lingkup yang Anda rencanakan..."
                className="rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
              {errors.brief && (
                <span className="font-body text-[13px] text-light-error">
                  {errors.brief}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-light-outline-variant/40 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded border border-light-outline-variant px-5 py-2.5 font-label text-[14px] font-semibold text-light-on-surface transition-colors hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Batal
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded bg-light-primary px-6 py-2.5 font-label text-[14px] font-semibold text-light-on-primary transition-colors hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Kirim Brief Proyek</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
