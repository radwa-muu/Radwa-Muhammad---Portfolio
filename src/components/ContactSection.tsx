import React from 'react';
import { ArrowUp, ArrowUpRight, Send } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SocialLinkItem } from '../utils/portfolioData';

interface ContactSectionProps {
  onOpenInquiry?: (serviceName?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenInquiry }) => {
  const { data } = usePortfolio();

  const whatsappItem = data.contact.socialLinks.find((s) => s.platform === 'whatsapp');
  const socialOrder: Array<SocialLinkItem['platform']> = [
    'facebook',
    'linkedin',
    'x',
    'instagram',
  ];
  const orderedSocialLinks = socialOrder
    .map((platform) =>
      data.contact.socialLinks.find((s) => s.platform === platform && s.url.trim())
    )
    .filter((item): item is SocialLinkItem => Boolean(item));
  const whatsappNumber = whatsappItem?.handle || '+20 120 784 5340';
  const whatsappHref = whatsappItem?.url || 'https://wa.me/RA.3009';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const normalizeExternalUrl = (rawUrl: string): string => {
    const trimmed = rawUrl.trim();
    if (!trimmed) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  };

  return (
    <footer id="contact" className="pt-14 sm:pt-16 pb-24 lg:pb-12 px-4 sm:px-6 relative overflow-x-clip">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* 1. Top: Closing Bilingual Lockup */}
        <div className="text-center pb-9 sm:pb-11">
          <div className="inline-flex flex-col items-center cursor-default select-none interactive-lockup max-w-full">
            <h2 className="font-displayEn font-normal uppercase tracking-[0.03em] leading-[0.94] text-heading-linear text-[40px] sm:text-[56px] lg:text-[68px]">
              Thank you for being here
            </h2>
            <p className="font-body-plex text-[15px] sm:text-[17px] text-[var(--tone-text-body)] mt-2 tracking-[0.02em] leading-[1.6]">
              Let&apos;s turn this ending into the beginning of a new collaboration.
            </p>
            <div dir="rtl" className="mt-4 space-y-1">
              <p className="font-amiri font-bold text-[26px] sm:text-[34px] lg:text-[38px] text-white leading-tight">
                شكرًا لوجودكم هنا،
              </p>
              <p className="font-body-plex text-[15px] sm:text-[16px] text-[var(--tone-text-body)] leading-[1.65]">
                لنجعل من هذه النهاية بداية لتعاون جديد.
              </p>
            </div>
          </div>
        </div>

        {/* Thin Divider */}
        <div className="h-px w-full bg-white/12" aria-hidden="true" />

        {/* 2. Side-by-Side Two-Column Row on Both Mobile & Desktop: DIRECT CONTACT (Left) + ARCHIVE & SOCIALS (Right) */}
        <div className="pt-8 sm:pt-11 grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] sm:grid-cols-2 gap-4 sm:gap-12">
          {/* Left Column: Direct Contact */}
          <div className="min-w-0 text-left">
            <p className="font-body-plex text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[var(--tone-text-muted)]/90 mb-4 sm:mb-5">
              DIRECT CONTACT
            </p>

            <div className="space-y-4 sm:space-y-5">
              <div>
                <span className="block font-body-plex text-[9.5px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.16em] text-[var(--tone-text-muted)]/90 mb-1">
                  EMAIL
                </span>
                <a
                  href={`mailto:${data.contact.email}`}
                  dir="ltr"
                  className="inline-block max-w-full font-body-plex text-[13px] sm:text-[16px] font-medium text-[var(--tone-text)] hover:text-[var(--tone-red-soft)] transition-colors duration-200 break-words"
                >
                  {data.contact.email}
                </a>
              </div>

              <div>
                <span className="block font-body-plex text-[9.5px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.16em] text-[var(--tone-text-muted)]/90 mb-1">
                  DIRECT PHONE
                </span>
                <a
                  href={`tel:${whatsappNumber.replace(/\s+/g, '')}`}
                  dir="ltr"
                  className="inline-block font-body-plex text-[13px] sm:text-[16px] font-medium text-[var(--tone-text)] hover:text-[var(--tone-red-soft)] transition-colors duration-200 tabular-nums whitespace-nowrap"
                >
                  {whatsappNumber}
                </a>
              </div>

              <div>
                <span className="block font-body-plex text-[9.5px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.16em] text-[var(--tone-text-muted)]/90 mb-1">
                  WHATSAPP
                </span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 sm:gap-1.5 font-body-plex text-[13px] sm:text-[16px] font-medium text-[var(--tone-text)] hover:text-[var(--tone-red-soft)] transition-colors duration-200"
                >
                  <span>Chat Directly</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--tone-red-soft2)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Archive & Socials */}
          <div className="min-w-0 text-right flex flex-col items-end">
            <p className="font-body-plex text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[var(--tone-text-muted)]/90 mb-4 sm:mb-5">
              Socials
            </p>

            <ul className="flex flex-col items-end space-y-3 sm:space-y-3.5">
              {orderedSocialLinks.map((soc) => {
                const safeHref = normalizeExternalUrl(soc.url);
                if (!safeHref) return null;
                return (
                  <li key={soc.id}>
                    <a
                      href={safeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-end gap-1 sm:gap-1.5 font-body-plex text-[13px] sm:text-[16px] font-medium text-[var(--tone-text)] hover:text-[var(--tone-red-soft)] transition-colors duration-200"
                    >
                      <span>{soc.labelEn}</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--tone-red-soft2)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* 3. Centered Service Request Pill Button below the two columns */}
        {onOpenInquiry && (
          <div data-footer-cta className="mt-9 sm:mt-11 pb-8 sm:pb-10 flex justify-center">
            <button
              type="button"
              onClick={() => onOpenInquiry()}
              className="interactive-btn inline-flex items-center justify-center gap-2.5 px-8 py-3 min-h-[44px] rounded-full bg-[#8A1526] hover:bg-[#a61b30] on-accent text-xs sm:text-[13px] font-body-plex font-semibold shadow-[0_8px_24px_-4px_rgba(184,29,51,0.5)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span dir="rtl">طلب خدمة</span>
            </button>
          </div>
        )}

        {/* Thin Divider */}
        <div className="h-px w-full bg-white/12" aria-hidden="true" />

        {/* 4. Bottom Copyright (No Year) + Top Pill */}
        <div
          data-footer-bar
          className="pt-6 sm:pt-7 flex items-center justify-between gap-3"
        >
          <p className="font-body-plex text-[11px] sm:text-[12px] text-[var(--tone-text-muted)]/80 leading-relaxed">
            Copyright © Radwa Muhammad. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to Top | للأعلى"
            className="interactive-btn shrink-0 min-h-[36px] sm:min-h-[38px] px-3.5 sm:px-4 py-1.5 rounded-full border border-white/25 hover:border-[#b81d33] hover:bg-[#68101C]/35 inline-flex items-center justify-center gap-1.5 text-xs font-body-plex font-medium text-[var(--tone-text-body)] hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[var(--tone-red-soft2)]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
