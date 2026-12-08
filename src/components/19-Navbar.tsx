import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, ChevronDown, Menu, X } from 'lucide-react';
import { scrollToSectionId } from '../hooks/useDesktopScale';
import { useScrollProgressAndActiveSection } from '../hooks/useScrollAnimations';
import { usePortfolio } from '../context/PortfolioContext';
import { SocialLinkItem } from '../utils/portfolioData';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  onOpenInquiry?: (defaultService?: string) => void;
  showBackToTop?: boolean;
}

const NAV_SECTION_IDS = [
  'hero',
  'about',
  'services',
  'clients',
  'selected-work',
  'social-media-content',
  'scripts',
  'motion-scripts',
  'company-profile',
  'content-strategy',
  'marketing-plan',
  'contact',
];

const HeaderSocialIcon: React.FC<{ platform: SocialLinkItem['platform'] }> = ({ platform }) => {
  switch (platform) {
    case 'whatsapp':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.688-.641-2.969-1.281-4.906-4.266-5.047-4.453-.156-.188-1.203-1.609-1.203-3.063s.766-2.172 1.031-2.469c.266-.297.578-.375.781-.375s.391 0 .563.016c.188.016.438-.078.672.5.25.609.844 2.063.922 2.219.078.156.125.328.016.531-.109.203-.156.328-.313.5-.156.172-.328.391-.469.531-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1s.516.234.594.359c.078.125.078.734-.172 1.438z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'x':
      return (
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
        </svg>
      );
    default:
      return null;
  }
};

export const Navbar: React.FC<NavbarProps> = ({ showBackToTop = false }) => {
  const { data } = usePortfolio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [workMenuOpen, setWorkMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const navScopeRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const workMenuRef = useRef<HTMLDivElement>(null);
  const workLinkRef = useRef<HTMLAnchorElement>(null);
  const workItemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const suppressNextFocusOpenRef = useRef(false);
  const workChevronPointerRef = useRef<{ type: string; wasOpenOnDown: boolean } | null>(null);

  useScrollProgressAndActiveSection(NAV_SECTION_IDS, 1, progressBarRef, navScopeRef);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navScopeRef.current && !navScopeRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!workMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setWorkMenuOpen(false);
        suppressNextFocusOpenRef.current = true;
        workLinkRef.current?.focus();
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (workMenuRef.current && !workMenuRef.current.contains(e.target as Node)) {
        setWorkMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [workMenuOpen]);

  const navLinks = [
    { href: '#about', id: 'about', en: 'ABOUT', ar: 'عنّـي' },
    { href: '#services', id: 'services', en: 'SERVICES', ar: 'الخدمات' },
    { href: '#clients', id: 'clients', en: 'CLIENTS', ar: 'عملائي' },
    { href: '#selected-work', id: 'selected-work', en: 'WORK', ar: 'نماذج أعمالي' },
    { href: '#social-media-content', id: 'social-media-content', en: 'SOCIAL', ar: 'سوشيال ميديا' },
    { href: '#scripts', id: 'scripts', en: 'SCRIPTS', ar: 'السكربتات' },
    { href: '#motion-scripts', id: 'motion-scripts', en: 'MOTION SCRIPTS', ar: 'سكربتات الموشن' },
    { href: '#company-profile', id: 'company-profile', en: 'COMPANY PROFILE', ar: 'الملف التعريفي' },
    { href: '#content-strategy', id: 'content-strategy', en: 'STRATEGY', ar: 'استراتيجية' },
    { href: '#marketing-plan', id: 'marketing-plan', en: 'PLANS', ar: 'خطط تسويقية' },
    { href: '#contact', id: 'contact', en: 'CONTACT', ar: 'تواصل' },
  ];

  const workDropdownLinks = [
    { href: '#social-media-content', id: 'social-media-content', en: 'SOCIAL', ar: 'سوشيال ميديا' },
    { href: '#scripts', id: 'scripts', en: 'SCRIPTS', ar: 'السكربتات' },
    { href: '#motion-scripts', id: 'motion-scripts', en: 'MOTION SCRIPTS', ar: 'سكربتات الموشن' },
    { href: '#company-profile', id: 'company-profile', en: 'COMPANY PROFILE', ar: 'الملف التعريفي' },
    { href: '#content-strategy', id: 'content-strategy', en: 'STRATEGY', ar: 'استراتيجية' },
    { href: '#marketing-plan', id: 'marketing-plan', en: 'PLANS', ar: 'خطط تسويقية' },
  ];

  const desktopPrimaryBeforeWork = [
    { href: '#about', id: 'about', en: 'ABOUT', ar: 'عنّـي' },
    { href: '#services', id: 'services', en: 'SERVICES', ar: 'الخدمات' },
    { href: '#clients', id: 'clients', en: 'CLIENTS', ar: 'عملائي' },
  ];

  const headerSocialOrder: Array<SocialLinkItem['platform']> = [
    'whatsapp',
    'linkedin',
    'instagram',
    'x',
    'facebook',
  ];
  const headerSocialLinks = headerSocialOrder
    .map((platform) => data.contact.socialLinks.find((s) => s.platform === platform && s.url.trim()))
    .filter((item): item is SocialLinkItem => Boolean(item));

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setWorkMenuOpen(false);
    scrollToSectionId(href);
  };

  const handleWorkTriggerKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setWorkMenuOpen(true);
      requestAnimationFrame(() => {
        workItemRefs.current[0]?.focus();
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setWorkMenuOpen(true);
      requestAnimationFrame(() => {
        workItemRefs.current[workDropdownLinks.length - 1]?.focus();
      });
    } else if (e.key === 'Escape') {
      setWorkMenuOpen(false);
    }
  };

  const handleWorkItemKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>, index: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (index + 1) % workDropdownLinks.length;
      workItemRefs.current[nextIndex]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = (index - 1 + workDropdownLinks.length) % workDropdownLinks.length;
      workItemRefs.current[prevIndex]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      workItemRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      workItemRefs.current[workDropdownLinks.length - 1]?.focus();
    }
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 w-full z-50 pointer-events-none"
        id="navbar"
      >
      <div ref={navScopeRef} className="pointer-events-auto w-full px-1.5 sm:px-6 py-1.5 sm:py-3">
        {/* Main Floating Glass Pill */}
        <div className="relative overflow-hidden xl:overflow-visible max-w-7xl mx-auto flex xl:grid xl:grid-cols-[auto_1fr_auto] items-center justify-between gap-2 sm:gap-3 glass-nav px-2 sm:px-5 py-1.5 lg:py-2 rounded-full shadow-lg">
          {/* Left: Icon-Only Social Links (Mobile & Desktop) */}
          <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
            {headerSocialLinks.map((soc) => {
              const isWhatsApp = soc.platform === 'whatsapp';
              return (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${soc.labelEn} | ${soc.labelAr}`}
                  title={soc.labelEn}
                  className={
                    isWhatsApp
                      ? 'w-9 h-9 rounded-full inline-flex items-center justify-center bg-[#dc2626] hover:bg-[#b91c1c] on-accent border border-[var(--tone-red-accent)]/60 shadow-md active:scale-95 transition-[background-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-white mr-0.5'
                      : 'w-8 h-8 sm:w-9 sm:h-9 rounded-full inline-flex items-center justify-center text-[var(--tone-text-body)]/85 hover:text-white hover:bg-white/[0.08] active:scale-95 transition-[background-color,color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-white'
                  }
                >
                  <HeaderSocialIcon platform={soc.platform} />
                </a>
              );
            })}
          </div>

          {/* Desktop Navigation Links - Centered Inline */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center justify-center gap-7 text-[var(--tone-text-body)] justify-self-center"
          >
            {desktopPrimaryBeforeWork.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-nav-id={link.id}
                data-active="false"
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative flex items-center group py-1.5 text-center whitespace-nowrap shrink-0 active:scale-95 transition-transform duration-300 ease-out focus-visible:outline-2 focus-visible:outline-white rounded"
              >
                <span className="text-[11px] font-body-plex font-semibold tracking-[0.05em] transition-colors duration-300 whitespace-nowrap text-[var(--tone-text-body)]/90 group-hover:text-white group-active:text-white group-data-[active=true]:text-white">
                  {link.en}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 inset-x-0.5 h-[1.5px] bg-[#dc2626] rounded-full transition-[transform,opacity] duration-300 ease-out origin-center opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100 group-data-[active=true]:opacity-100 group-data-[active=true]:scale-x-100"
                />
              </a>
            ))}

            {/* Desktop WORK Item with Hover & Keyboard Dropdown */}
            <div
              ref={workMenuRef}
              className="relative flex items-center"
              onMouseEnter={() => setWorkMenuOpen(true)}
              onMouseLeave={() => setWorkMenuOpen(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setWorkMenuOpen(false);
                }
              }}
            >
              <div className="inline-flex items-center gap-0.5">
                <a
                  ref={workLinkRef}
                  href="#selected-work"
                  data-nav-id="selected-work"
                  data-active="false"
                  onClick={(e) => handleNavClick(e, '#selected-work')}
                  onFocus={(e) => {
                    if (suppressNextFocusOpenRef.current) {
                      suppressNextFocusOpenRef.current = false;
                      return;
                    }
                    if (e.currentTarget.matches(':focus-visible')) {
                      setWorkMenuOpen(true);
                    }
                  }}
                  onKeyDown={handleWorkTriggerKeyDown}
                  className="relative flex items-center group py-1.5 text-center whitespace-nowrap shrink-0 active:scale-95 transition-transform duration-300 ease-out focus-visible:outline-2 focus-visible:outline-white rounded"
                >
                  <span className="text-[11px] font-body-plex font-semibold tracking-[0.05em] transition-colors duration-300 whitespace-nowrap text-[var(--tone-text-body)]/90 group-hover:text-white group-active:text-white group-data-[active=true]:text-white">
                    WORK
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 inset-x-0.5 h-[1.5px] bg-[#dc2626] rounded-full transition-[transform,opacity] duration-300 ease-out origin-center group-hover:opacity-100 group-hover:scale-x-100 group-data-[active=true]:opacity-100 group-data-[active=true]:scale-x-100 ${
                      workMenuOpen ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                  />
                </a>
                <button
                  type="button"
                  aria-label="Work sections menu"
                  aria-haspopup="true"
                  aria-expanded={workMenuOpen}
                  aria-controls="desktop-work-dropdown"
                  onPointerDown={(e) => {
                    workChevronPointerRef.current = {
                      type: e.pointerType,
                      wasOpenOnDown: workMenuOpen,
                    };
                  }}
                  onClick={(e) => {
                    const pointerInfo = workChevronPointerRef.current;
                    workChevronPointerRef.current = null;

                    if (e.detail === 0) {
                      setWorkMenuOpen((prev) => !prev);
                      return;
                    }

                    const nativePointerType =
                      'pointerType' in e.nativeEvent
                        ? (e.nativeEvent as PointerEvent).pointerType
                        : '';
                    const pointerType = pointerInfo?.type || nativePointerType;

                    if (pointerType === 'mouse') {
                      setWorkMenuOpen(true);
                      return;
                    }

                    if (pointerType === 'touch' && pointerInfo) {
                      setWorkMenuOpen(!pointerInfo.wasOpenOnDown);
                      return;
                    }

                    setWorkMenuOpen((prev) => !prev);
                  }}
                  onKeyDown={handleWorkTriggerKeyDown}
                  className="p-1 rounded text-[var(--tone-text-body)]/80 hover:text-[var(--tone-red-soft)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      workMenuOpen ? 'rotate-180 text-[var(--tone-red-soft)]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Hover-Bridged Dropdown Panel */}
              <div
                id="desktop-work-dropdown"
                aria-label="Work categories"
                className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 transition-[opacity,transform] duration-200 ease-out ${
                  workMenuOpen
                    ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                    : 'opacity-0 -translate-y-1 pointer-events-none invisible'
                }`}
              >
                <div className="min-w-[216px] rounded-2xl bg-[var(--tone-0)]/96 backdrop-blur-xl border border-[#8A1526]/55 shadow-[0_20px_50px_rgba(0,0,0,0.82),0_0_24px_rgba(138,21,38,0.24)] p-2 flex flex-col gap-0.5">
                  {workDropdownLinks.map((subLink, idx) => (
                    <a
                      key={subLink.href}
                      ref={(el) => {
                        workItemRefs.current[idx] = el;
                      }}
                      href={subLink.href}
                      data-nav-id={subLink.id}
                      data-active="false"
                      tabIndex={workMenuOpen ? 0 : -1}
                      onClick={(e) => handleNavClick(e, subLink.href)}
                      onKeyDown={(e) => handleWorkItemKeyDown(e, idx)}
                      className="group/item px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-3 text-[11px] font-body-plex font-semibold tracking-[0.06em] uppercase text-[var(--tone-text-body)] hover:text-white hover:bg-[#68101C]/50 border border-transparent hover:border-[#8A1526]/60 data-[active=true]:bg-[#68101C]/65 data-[active=true]:border-[#dc2626]/65 data-[active=true]:text-white transition-[background-color,border-color,color] duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <span>{subLink.en}</span>
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[var(--tone-red-soft2)]/45 group-hover/item:bg-[var(--tone-red-soft)] group-data-[active=true]/item:bg-[var(--tone-red-accent)] transition-colors duration-200 shrink-0"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Desktop CONTACT Link */}
            <a
              href="#contact"
              data-nav-id="contact"
              data-active="false"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="relative flex items-center group py-1.5 text-center whitespace-nowrap shrink-0 active:scale-95 transition-transform duration-300 ease-out focus-visible:outline-2 focus-visible:outline-white rounded"
            >
              <span className="text-[11px] font-body-plex font-semibold tracking-[0.05em] transition-colors duration-300 whitespace-nowrap text-[var(--tone-text-body)]/90 group-hover:text-white group-active:text-white group-data-[active=true]:text-white">
                CONTACT
              </span>
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 inset-x-0.5 h-[1.5px] bg-[#dc2626] rounded-full transition-[transform,opacity] duration-300 ease-out origin-center opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100 group-data-[active=true]:opacity-100 group-data-[active=true]:scale-x-100"
              />
            </a>
          </nav>

          {/* Right Action: Hamburger Menu Icon Button (Mobile & Desktop) */}
          <div className="flex items-center justify-self-end shrink-0 gap-1 sm:gap-1.5">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu | إغلاق القائمة' : 'Open navigation menu | فتح القائمة'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full inline-flex items-center justify-center text-[var(--tone-text)] hover:text-white hover:bg-white/[0.08] active:scale-95 transition-[background-color,color,transform] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Scroll Progress Indicator Bar */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 inset-x-4 sm:inset-x-5 h-[2px] bg-white/[0.05] rounded-full overflow-hidden pointer-events-none"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full bg-gradient-to-r from-[#8A1526] via-[#dc2626] to-[var(--tone-red-soft3)] origin-left transition-transform duration-100 ease-out"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>

        {/* Slide-Down Navigation Drawer (All 11 Sections Preserved in EN & AR, incl. CONTACT) */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="mt-2 max-w-7xl mx-auto rounded-2xl glass-nav border border-[#8A1526]/45 shadow-2xl p-2.5 modal-panel-enter max-h-[72dvh] overflow-y-auto"
          >
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1.5" aria-label="Navigation Menu">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-nav-id={link.id}
                  data-active="false"
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="group min-h-[46px] px-4 py-2.5 rounded-xl flex items-center justify-between gap-3 bg-white/[0.03] hover:bg-[#8A1526]/25 active:bg-[#8A1526]/35 border border-white/[0.08] data-[active=true]:border-[#dc2626]/70 data-[active=true]:bg-[#68101C]/45 transition-[background-color,border-color] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className="font-body-plex text-xs font-bold tracking-[0.06em] text-white uppercase">
                    {link.en}
                  </span>
                  <span dir="rtl" className="font-body-plex text-[15px] text-[var(--tone-text-body)] group-data-[active=true]:text-white">
                    {link.ar}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
      </header>

      {/* Mobile/Tablet Floating Back-to-Top Control (bottom-right, hides when drawer or any modal/viewer is open) */}
      {showBackToTop && !mobileMenuOpen && (
        <button
          id="mobile-back-to-top"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top | العودة للأعلى"
          title="Back to top | العودة للأعلى"
          className="inline-flex xl:hidden fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 w-11 h-11 rounded-full bg-[var(--tone-0)]/95 hover:bg-[#68101C] text-[var(--tone-text)] hover-on-accent border border-[#8A1526]/65 shadow-xl items-center justify-center transition-[background-color,border-color,transform] duration-200 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
};
