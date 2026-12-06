import React, { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Compass,
  Flame,
  Heart,
  MapPin,
  Menu,
  Check,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  IMAGES,
  INSTAGRAM_GALLERY,
  InstaPostItem,
  Language,
  MANDAPAM_EVENTS,
  SHRINES,
  ShrineItem,
  UI_COPY,
} from './data/templeContent';
import { ResilientImage } from './components/ResilientImage';
import { VirtualDarshanSection } from './components/VirtualDarshanSection';
import { DonationPortalSection } from './components/DonationPortalSection';
import { PujaScheduleStrip } from './components/PujaScheduleStrip';
import { InstagramLogoLink } from './components/InstagramLogoLink';
import { HeroSlideShowcase } from './components/HeroSlideShowcase';
import { IitiForBharatTab } from './components/IitiForBharatTab';
import { IITI_FOR_BHARAT_ASSETS } from './data/iitiForBharatContent';
import {
  BilvaTrishulIcon,
  BrassDeepamIcon,
  KalashaIcon,
  MangalacharanCrest,
  MangalTorana,
  PadmaMandalaIcon,
  PothiCornerOrnament,
  SacredLotusDivider,
  TempleShikharaHorizon,
} from './components/SanskritiMotifs';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<'mandir' | 'iiti_for_bharat'>(
    'mandir'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeDarshanShrine, setActiveDarshanShrine] =
    useState<ShrineItem['id']>('bal_hanuman');
  const [mandapamFilter, setMandapamFilter] = useState<
    'all' | 'weekly' | 'festivals'
  >('all');
  const [fridayRegistered, setFridayRegistered] = useState<boolean>(false);
  const [preselectedSevaTier, setPreselectedSevaTier] = useState<string | null>(
    null
  );
  const [lightboxItem, setLightboxItem] = useState<InstaPostItem | null>(null);

  const copy = UI_COPY[lang];

  const handleNavigateMandirSection = (sectionId?: string) => {
    setMobileMenuOpen(false);
    if (activeTab !== 'mandir') {
      setActiveTab('mandir');
      window.setTimeout(() => {
        if (sectionId) {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenIitiForBharat = () => {
    setMobileMenuOpen(false);
    setActiveTab('iiti_for_bharat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDarshanForShrine = (shrineId: ShrineItem['id']) => {
    setActiveDarshanShrine(shrineId);
    handleNavigateMandirSection('virtual-darshan');
  };

  const handleSelectSevaAndScroll = (tierId: string) => {
    setPreselectedSevaTier(tierId);
    handleNavigateMandirSection('seva-donation');
  };

  const filteredMandapamEvents = MANDAPAM_EVENTS.filter((item) => {
    if (mandapamFilter === 'weekly') return item.id === 'sundarkand';
    if (mandapamFilter === 'festivals') return item.id !== 'sundarkand';
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#1C1917] flex flex-col overflow-x-clip">
      {/* Top Bar Contract: Strictly 3 zones separated by gap-8 on desktop, compact touch header on mobile */}
      <header className="sticky top-0 z-40 bg-[#FBF8F1]/95 backdrop-blur-md border-b border-[#D6C2A3]">
        <div className="max-w-[1240px] mx-auto flex items-center justify-between gap-3 sm:gap-8 px-4 sm:px-6 py-3 sm:py-4">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavigateMandirSection();
            }}
            className="font-serif-display text-lg sm:text-2xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap truncate min-w-0"
          >
            {copy.topBar.brand}
          </a>

          {/* Zone 2: 5 concise single-line navigation links including separate IITI for Bhārat tab */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#57534E]">
            <a
              href="#sacred-shrines"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateMandirSection('sacred-shrines');
              }}
              className={`hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'mandir' ? 'text-[#1C1917]' : ''
              }`}
            >
              {copy.topBar.navShrines}
            </a>
            <a
              href="#virtual-darshan"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateMandirSection('virtual-darshan');
              }}
              className="hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.topBar.navDarshan}
            </a>
            <a
              href="#vyakaran-mandapam"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateMandirSection('vyakaran-mandapam');
              }}
              className="hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.topBar.navMandapam}
            </a>
            <a
              href="#gau-seva"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateMandirSection('gau-seva');
              }}
              className="hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.topBar.navGauSeva}
            </a>
            <button
              type="button"
              onClick={handleOpenIitiForBharat}
              aria-current={activeTab === 'iiti_for_bharat' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeTab === 'iiti_for_bharat'
                  ? 'text-[#9A3412] font-semibold border-[#9A3412]'
                  : 'text-[#1C1917] border-transparent hover:text-[#9A3412]'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-white border border-[#D6C2A3] p-0.5 overflow-hidden inline-flex items-center justify-center shrink-0">
                <img
                  src={IITI_FOR_BHARAT_ASSETS.logo}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-contain"
                />
              </span>
              <span>IITI for Bhārat</span>
            </button>
          </nav>

          {/* Zone 3: Primary action + mobile navigation drawer trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#seva-donation"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateMandirSection('seva-donation');
              }}
              className="px-3.5 sm:px-4 py-2 min-h-[40px] inline-flex items-center justify-center text-xs sm:text-sm font-medium text-[#FBF9F5] bg-[#9A3412] hover:bg-[#7C2D12] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {copy.topBar.ctaSeva}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-stone-300 bg-[#F7F4EE] text-[#1C1917] hover:bg-[#EBE6DF] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Touch Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden bg-[#FBF9F5] border-t border-stone-200 px-4 py-3 shadow-md"
          >
            {/* Dedicated Separate Tab Entry for IITI for Bhārat */}
            <button
              type="button"
              onClick={handleOpenIitiForBharat}
              className={`w-full mb-2 px-3.5 py-2.5 min-h-[48px] rounded-xl border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                activeTab === 'iiti_for_bharat'
                  ? 'bg-[#9A3412] text-white border-[#9A3412]'
                  : 'bg-[#F5EFE2] text-[#1C1917] border-[#C8AD82] hover:border-[#9A3412]'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-full bg-white p-1 overflow-hidden inline-flex items-center justify-center shrink-0">
                  <img
                    src={IITI_FOR_BHARAT_ASSETS.logo}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-contain"
                  />
                </span>
                <span className="text-left min-w-0">
                  <span className="block text-sm font-semibold leading-tight">
                    IITI for Bhārat
                  </span>
                  <span
                    className={`block text-[11px] leading-tight mt-0.5 ${
                      activeTab === 'iiti_for_bharat'
                        ? 'text-amber-100'
                        : 'text-[#57534E]'
                    }`}
                  >
                    Vivekananda Study Circle · Fridays 9:30 PM
                  </span>
                </span>
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <div className="flex flex-col divide-y divide-stone-200/80">
              {[
                { id: 'sacred-shrines', label: copy.topBar.navShrines },
                { id: 'virtual-darshan', label: copy.topBar.navDarshan },
                { id: 'vyakaran-mandapam', label: copy.topBar.navMandapam },
                {
                  id: 'puja-schedule',
                  label:
                    lang === 'en'
                      ? 'Puja Schedule'
                      : lang === 'hi'
                      ? 'पूजा समय-सारणी'
                      : 'पूजा-समयसारणी',
                },
                { id: 'gau-seva', label: copy.topBar.navGauSeva },
                { id: 'visit-grounds', label: copy.topBar.navVisit },
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigateMandirSection(link.id);
                  }}
                  className="min-h-[46px] flex items-center justify-between text-sm font-medium text-[#1C1917] hover:text-[#9A3412] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
                </a>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-stone-200 flex items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Select Language"
                className="inline-flex items-center gap-1 p-1 bg-[#EBE6DF] rounded-lg"
              >
                {(
                  [
                    { code: 'en', label: 'English' },
                    { code: 'hi', label: 'हिन्दी' },
                    { code: 'sa', label: 'संस्कृतम्' },
                  ] as { code: Language; label: string }[]
                ).map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    className={`px-3 py-2 min-h-[38px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === item.code
                        ? 'bg-[#9A3412] text-white'
                        : 'text-[#44403C] hover:text-[#1C1917]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <InstagramLogoLink
                size="md"
                className="bg-[#F7F4EE] border border-stone-300"
              />
            </div>
          </nav>
        )}
      </header>

      {/* Operational Utility & Trilingual Switcher Ribbon */}
      <div
        id="top"
        className="bg-[#EBE6DF] border-b border-stone-300/80 text-xs text-[#44403C]"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Unboxed Operational Metadata */}
          <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 leading-relaxed">
            <span>
              <strong className="text-[#1C1917] font-semibold">
                {copy.utilityBar.hoursLabel}:
              </strong>{' '}
              <span className="font-mono-tabular">
                {copy.utilityBar.hoursValue}
              </span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span>
              <strong className="text-[#9A3412] font-semibold">
                {copy.utilityBar.fridayLabel}:
              </strong>{' '}
              {copy.utilityBar.fridayValue}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span>
              <strong className="text-[#1C1917] font-semibold">
                {copy.utilityBar.locationLabel}:
              </strong>{' '}
              {copy.utilityBar.locationValue}
            </span>
          </div>

          {/* Quick Mobile Tab Switcher + Language Switcher + Clickable Instagram Logo */}
          <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2.5 shrink-0 w-full md:w-auto">
            {/* Mobile-only instant 1-tap switcher between Mandir Portal and IITI for Bhārat */}
            <div
              role="tablist"
              aria-label="Portal Section"
              className="lg:hidden inline-flex items-center gap-1 p-1 bg-[#FBF9F5] border border-stone-300 rounded-lg"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'mandir'}
                onClick={() => handleNavigateMandirSection()}
                className={`px-2.5 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'mandir'
                    ? 'bg-[#1C1917] text-white'
                    : 'text-[#44403C] hover:text-[#1C1917]'
                }`}
              >
                {lang === 'en' ? 'Mandir' : lang === 'hi' ? 'मन्दिर' : 'मन्दिरम्'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'iiti_for_bharat'}
                onClick={handleOpenIitiForBharat}
                className={`px-2.5 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'iiti_for_bharat'
                    ? 'bg-[#9A3412] text-white'
                    : 'text-[#44403C] hover:text-[#1C1917]'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white p-0.5 overflow-hidden inline-flex items-center justify-center shrink-0">
                  <img
                    src={IITI_FOR_BHARAT_ASSETS.logo}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-contain"
                  />
                </span>
                <span>IITI for Bhārat</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] uppercase tracking-wider text-stone-500 hidden sm:inline">
                {copy.hero.langPrompt}:
              </span>
              <div
                role="group"
                aria-label="Select Language"
                className="inline-flex items-center gap-1 p-1 bg-[#FBF9F5] border border-stone-300 rounded-lg"
              >
                {(
                  [
                    { code: 'en', label: 'English' },
                    { code: 'hi', label: 'हिन्दी' },
                    { code: 'sa', label: 'संस्कृतम्' },
                  ] as { code: Language; label: string }[]
                ).map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    className={`px-2.5 py-1.5 sm:py-1 min-h-[36px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === item.code
                        ? 'bg-[#9A3412] text-white'
                        : 'text-[#44403C] hover:text-[#1C1917]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <InstagramLogoLink
              size="sm"
              className="bg-[#FBF9F5] border border-stone-300"
            />
          </div>
        </div>
      </div>

      <main className="flex-1">
        {/* Sacred Mangal Torana (मङ्गल तोरण) — Mango Leaves & Marigold Portal Threshold */}
        <MangalTorana />

        {activeTab === 'iiti_for_bharat' ? (
          <IitiForBharatTab
            lang={lang}
            onReturnToMandir={() => handleNavigateMandirSection()}
          />
        ) : (
          <>
            {/* Auspicious Mangalacharan Invocation Crest */}
            <div className="bg-temple-jaali pt-2">
              <MangalacharanCrest lang={lang} />
            </div>

            {/* Auto-Moving Homepage Photo Slideshow Above Main Hero */}
            <HeroSlideShowcase lang={lang} />

        {/* Institutional Hero Section — Real 2-Photo Editorial Diptych */}
        <section className="py-8 sm:py-12 lg:py-14 bg-temple-jaali border-b border-[#D6C2A3]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left 5 Columns: Editorial Typography & Primary CTAs */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest font-medium text-[#9A3412] mb-2.5 sm:mb-3">
                    {copy.hero.kicker}
                  </p>
                  <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.15] tracking-tight [text-wrap:balance]">
                    {copy.hero.title}
                  </h1>
                  <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#44403C] leading-relaxed">
                    {copy.hero.subtitle}
                  </p>

                  {/* Primary & Secondary Action Controls */}
                  <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href="#virtual-darshan"
                      className="px-5 py-3 min-h-[46px] bg-[#9A3412] hover:bg-[#7C2D12] text-white text-sm font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <Flame className="w-4 h-4 shrink-0" />
                      <span>{copy.hero.primaryCta}</span>
                    </a>
                    <a
                      href="#sacred-shrines"
                      className="px-5 py-3 min-h-[46px] bg-[#EBE6DF] hover:bg-stone-300/80 text-[#1C1917] text-sm font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <span>{copy.hero.secondaryCta}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </a>
                  </div>
                </div>

                {/* Editorial Pull Quote */}
                <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-stone-300">
                  <p className="font-serif-display text-base sm:text-xl italic text-[#292524] leading-relaxed">
                    {copy.hero.welcomeQuote}
                  </p>
                  <p className="mt-2 text-xs text-stone-500">
                    {copy.utilityBar.locationValue} ·{' '}
                    {copy.utilityBar.welcomeNote}
                  </p>
                </div>
              </div>

              {/* Right 7 Columns: Authentic 2-Photo Diptych Framed in Subtle Temple Arches */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div className="grid grid-cols-2 gap-3 sm:gap-4 h-full">
                  <div className="rounded-t-[32px] sm:rounded-t-[44px] rounded-b-xl p-1.5 bg-[#F5EFE2] border border-[#C8AD82] shadow-xs">
                    <div className="rounded-t-[26px] sm:rounded-t-[38px] rounded-b-lg overflow-hidden bg-[#EBE6DF] aspect-[4/5] w-full">
                      <ResilientImage
                        src={IMAGES.mandirExterior}
                        alt="Shree Bal Hanuman Puratan Mandir exterior under campus trees at IIT Indore"
                        fallbackTitle={copy.topBar.brand}
                        fallbackSubtitle={copy.utilityBar.locationValue}
                        className="w-full h-full object-cover object-top"
                        containerClassName="w-full h-full"
                      />
                    </div>
                  </div>
                  <div className="rounded-t-[32px] sm:rounded-t-[44px] rounded-b-xl p-1.5 bg-[#F5EFE2] border border-[#C8AD82] shadow-xs">
                    <div className="rounded-t-[26px] sm:rounded-t-[38px] rounded-b-lg overflow-hidden bg-[#EBE6DF] aspect-[4/5] w-full">
                      <ResilientImage
                        src={IMAGES.balHanumanGarbhagriha}
                        alt="Shree Bal Hanuman Garbhagriha sanctum darshan at IIT Indore"
                        fallbackTitle="Shree Bal Hanuman"
                        fallbackSubtitle={copy.utilityBar.locationValue}
                        className="w-full h-full object-cover object-center"
                        containerClassName="w-full h-full"
                      />
                    </div>
                  </div>
                </div>
                <p className="text-xs font-serif-display italic text-stone-500 mt-2.5">
                  {copy.hero.figureCaption}
                </p>
              </div>
            </div>

            {/* Full-Width 4-Column Sanctum & Campus Summary Strip Below Hero Split */}
            <div className="mt-10 sm:mt-12 pt-7 sm:pt-8 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              <div>
                <span className="text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] block">
                  01 / RAKSHAKA BAL HANUMAN
                </span>
                <p className="font-serif-display text-lg font-semibold text-[#1C1917] mt-1">
                  {lang === 'en'
                    ? 'Puratan & Nutan Mandir'
                    : lang === 'hi'
                    ? 'पुरातन एवं नूतन मन्दिर'
                    : 'पुरातन-नूतन-मन्दिरम्'}
                </p>
                <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
                  {lang === 'en'
                    ? 'Presiding guardian sanctums preserving both the historic campus shrine and expanded garbhagriha.'
                    : lang === 'hi'
                    ? 'मूल ऐतिहासिक पीठ एवं विस्तारित गर्भगृह दोनों का पावन संगम।'
                    : 'मूलपीठस्य विस्तारितगर्भगृहस्य च पावनः सङ्गमः।'}
                </p>
              </div>

              <div>
                <span className="text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] block">
                  02 / ADHIPATI MAHADEVA & VILVA
                </span>
                <p className="font-serif-display text-lg font-semibold text-[#1C1917] mt-1">
                  {lang === 'en'
                    ? 'Shivalinga & Mata Avahan Tree'
                    : lang === 'hi'
                    ? 'शिवलिंग एवं माता आवाहन बिल्व वृक्ष'
                    : 'शिवलिङ्गं मातृ-आवाहन-बिल्ववृक्षश्च'}
                </p>
                <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
                  {lang === 'en'
                    ? 'Adhipati Mahadeva sanctum adjacent to the sacred Vilva Brksa where Mata Avahan takes place.'
                    : lang === 'hi'
                    ? 'अधिपति महादेव गर्भगृह एवं प्रांगण का पवित्र बिल्व वृक्ष जहाँ माता का आवाहन होता है।'
                    : 'अधिपतिमहादेवगर्भगृहं पवित्रबिल्ववृक्षश्च यत्र मातुः आवाहनं भवति।'}
                </p>
              </div>

              <div>
                <span className="text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] block">
                  03 / VYAKARAN MANDAPAM
                </span>
                <p className="font-serif-display text-lg font-semibold text-[#1C1917] mt-1">
                  {lang === 'en'
                    ? 'Friday Sundarkand & Utsavs'
                    : lang === 'hi'
                    ? 'शुक्रवार सुन्दरकाण्ड एवं उत्सव'
                    : 'भृगुवासर-सुन्दरकाण्डः उत्सवाश्च'}
                </p>
                <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
                  {lang === 'en'
                    ? 'Weekly Friday Sundarkand Path at 19:30 IST, Ganesh Puja, Sharadiya Durga Pujo & Kirtan Samagam.'
                    : lang === 'hi'
                    ? 'प्रत्येक शुक्रवार सायं 07:30 बजे सुन्दरकाण्ड पाठ, गणेश पूजा, दुर्गा पूजो एवं कीर्तन समागम।'
                    : 'प्रत्येकभृगुवासरे सुन्दरकाण्डपाठः, गणेशपूजा, दुर्गापूजा कीर्तनसमागमश्च।'}
                </p>
              </div>

              <div>
                <span className="text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] block">
                  04 / GAU MATA & CAMPUS ACCESS
                </span>
                <p className="font-serif-display text-lg font-semibold text-[#1C1917] mt-1">
                  {lang === 'en'
                    ? 'Gau Seva Near Sports Complex'
                    : lang === 'hi'
                    ? 'क्रीड़ा संकुल के समीप गौ सेवा'
                    : 'क्रीडासङ्कुलसमीपे गोमातृसेवा'}
                </p>
                <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
                  {lang === 'en'
                    ? 'Daily Gograsa seva for our temple Gau Mata; open and welcoming to everyone visiting IIT Indore.'
                    : lang === 'hi'
                    ? 'मन्दिर की गौ माता हेतु नित्य गोग्रास सेवा; परिसर में सभी श्रद्धालुओं का हार्दिक स्वागत।'
                    : 'मन्दिरगोमात्रे नित्यगोग्राससेवा; परिसरे सर्वेषां भक्तानां स्वागतम्।'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter I: The Three Sacred Sanctums & Living Altars */}
        <section id="sacred-shrines" className="scroll-mt-20 py-12 sm:py-16 lg:py-20 bg-[#FBF8F1]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <SacredLotusDivider symbol="trishul" className="mb-8 sm:mb-10" />

            <div className="max-w-3xl mb-10 sm:mb-14">
              <p className="text-xs uppercase tracking-widest font-medium text-[#9A3412] mb-2">
                {copy.shrinesSection.kicker}
              </p>
              <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight [text-wrap:balance]">
                {copy.shrinesSection.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
                {copy.shrinesSection.intro}
              </p>
            </div>

            <div className="space-y-12 sm:space-y-16">
              {SHRINES.map((shrine, idx) => (
                <article
                  key={shrine.id}
                  className="pt-8 sm:pt-10 first:pt-0 border-t border-[#D6C2A3]/80 first:border-t-0 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start"
                >
                  {/* Image Column — Garbhagriha Temple Arch Portrait Frame */}
                  <div
                    className={`lg:col-span-5 ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="rounded-t-[44px] sm:rounded-t-[56px] rounded-b-xl p-2 bg-[#F5EFE2] border-2 border-[#C8AD82] shadow-xs">
                      <div className="rounded-t-[36px] sm:rounded-t-[48px] rounded-b-lg overflow-hidden aspect-[4/5] bg-[#EBE6DF]">
                        <ResilientImage
                          src={shrine.image}
                          alt={shrine.name[lang]}
                          fallbackTitle={shrine.name[lang]}
                          fallbackSubtitle={shrine.subtitle[lang]}
                          className={`w-full h-full object-cover ${
                            shrine.imagePosition || 'object-center'
                          }`}
                          containerClassName="w-full h-full"
                        />
                      </div>
                    </div>
                    <p className="text-xs font-serif-display italic text-stone-500 mt-2.5 text-center sm:text-left">
                      {shrine.index} · {shrine.sanctumNote[lang]}
                    </p>
                  </div>

                  {/* Editorial Narrative & Archival Metadata Grid */}
                  <div
                    className={`lg:col-span-7 ${
                      idx % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs text-[#9A3412] font-mono-tabular uppercase tracking-widest">
                      {shrine.id === 'bal_hanuman' ? (
                        <BrassDeepamIcon className="w-5 h-5 text-[#9A3412] shrink-0" />
                      ) : shrine.id === 'mahadeva' ? (
                        <BilvaTrishulIcon className="w-5 h-5 text-[#9A3412] shrink-0" />
                      ) : (
                        <PadmaMandalaIcon className="w-5 h-5 text-[#9A3412] shrink-0" />
                      )}
                      <span>SANCTUM {shrine.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{shrine.subtitle[lang]}</span>
                    </div>

                    <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#1C1917] mt-2">
                      {shrine.name[lang]}
                    </h3>

                    <p className="mt-3 text-base text-[#44403C] leading-relaxed max-w-2xl">
                      {shrine.description[lang]}
                    </p>

                    {/* Dual-Sanctum Architectural Comparison for Puratan & Nutan Mandir */}
                    {shrine.puratanNutanNote && (
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-[#F7F4EE] border border-stone-200/90 rounded-xl">
                        <div>
                          <h4 className="font-serif-display text-base font-semibold text-[#9A3412]">
                            {shrine.puratanNutanNote[lang].puratanTitle}
                          </h4>
                          <p className="text-xs text-[#44403C] mt-1 leading-relaxed">
                            {shrine.puratanNutanNote[lang].puratanText}
                          </p>
                        </div>
                        <div className="sm:border-l sm:border-stone-300 sm:pl-4">
                          <h4 className="font-serif-display text-base font-semibold text-[#1C1917]">
                            {shrine.puratanNutanNote[lang].nutanTitle}
                          </h4>
                          <p className="text-xs text-[#44403C] mt-1 leading-relaxed">
                            {shrine.puratanNutanNote[lang].nutanText}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Museum Accession-Style Definition List */}
                    <dl className="mt-6 pt-5 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-xs">
                      <div>
                        <dt className="uppercase tracking-wider text-stone-500">
                          {copy.shrinesSection.deityLabel}
                        </dt>
                        <dd className="font-semibold text-[#1C1917] mt-0.5">
                          {shrine.archivalSpecs.deity[lang]}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-wider text-stone-500">
                          {copy.shrinesSection.aartiLabel}
                        </dt>
                        <dd className="font-mono-tabular font-semibold text-[#9A3412] mt-0.5">
                          {shrine.archivalSpecs.aartiTimes}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-wider text-stone-500">
                          {copy.shrinesSection.offeringLabel}
                        </dt>
                        <dd className="text-[#44403C] mt-0.5">
                          {shrine.archivalSpecs.primaryOffering[lang]}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-wider text-stone-500">
                          {copy.shrinesSection.sacredDayLabel}
                        </dt>
                        <dd className="text-[#44403C] mt-0.5">
                          {shrine.archivalSpecs.sacredDay[lang]}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleOpenDarshanForShrine(shrine.id)}
                        className="px-4 py-2.5 min-h-[44px] bg-[#1C1917] hover:bg-stone-800 text-[#FBF9F5] text-xs sm:text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{copy.shrinesSection.enterDarshanBtn}</span>
                      </button>

                      {shrine.id === 'bal_hanuman' && (
                        <InstagramLogoLink
                          size="md"
                          className="bg-[#EBE6DF] hover:bg-stone-300/80"
                        />
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Chapter II: Interactive Nitya Virtual Darshan & Digital Sankalpa */}
        <VirtualDarshanSection
          lang={lang}
          activeShrineId={activeDarshanShrine}
          onSelectShrine={setActiveDarshanShrine}
        />

        {/* Chapter III: Vyakaran Mandapam, Weekly Friday Sundarkand Path & Seasonal Pujas */}
        <section id="vyakaran-mandapam" className="scroll-mt-20 py-12 sm:py-16 lg:py-20 bg-temple-jaali">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <SacredLotusDivider symbol="lotus" className="mb-8 sm:mb-10" />

            <div className="max-w-3xl mb-10 sm:mb-12">
              <p className="text-xs uppercase tracking-widest font-medium text-[#9A3412] mb-2">
                {copy.mandapamSection.kicker}
              </p>
              <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight [text-wrap:balance]">
                {copy.mandapamSection.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
                {copy.mandapamSection.intro}
              </p>
            </div>

            {/* Actual Vyakaran Mandapam ("व्याकरण मण्डपम") Feature Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div className="rounded-t-[36px] rounded-b-xl p-1.5 bg-[#F5EFE2] border-2 border-[#C8AD82]">
                  <div className="rounded-t-[30px] rounded-b-lg overflow-hidden aspect-[4/5] max-h-[560px] w-full bg-[#EBE6DF]">
                    <ResilientImage
                      src={IMAGES.vyakaranMandapam}
                      alt="Vyakaran Mandapam (व्याकरण मण्डपम) with devotees gathered at IIT Indore"
                      fallbackTitle={copy.topBar.navMandapam}
                      fallbackSubtitle={copy.mandapamSection.fridayBannerTitle}
                      className="w-full h-full object-cover object-center"
                      containerClassName="w-full h-full"
                    />
                  </div>
                </div>
                <p className="text-xs font-serif-display italic text-stone-500 mt-2">
                  {copy.mandapamSection.figureCaption}
                </p>
              </div>

              {/* Weekly Friday Sundarkand Path Dedicated Pothi Panel */}
              <div className="lg:col-span-6 temple-pothi-card rounded-xl p-6 sm:p-8 flex flex-col justify-between">
                <PothiCornerOrnament position="tl" />
                <PothiCornerOrnament position="tr" />
                <PothiCornerOrnament position="bl" />
                <PothiCornerOrnament position="br" />
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-mono-tabular text-[#9A3412] font-semibold">
                    <KalashaIcon className="w-5 h-5 text-[#9A3412] shrink-0" />
                    <span>{copy.mandapamSection.fridayBannerKicker}</span>
                  </div>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#1C1917] mt-2">
                    {copy.mandapamSection.fridayBannerTitle}
                  </h3>
                  <p className="mt-3 text-sm text-[#44403C] leading-relaxed">
                    {copy.mandapamSection.fridayBannerDesc}
                  </p>

                  {/* Doha Verse Highlight */}
                  <div className="mt-5 py-4 border-y border-[#D6C2A3]">
                    <p className="font-serif-display text-base sm:text-lg text-[#9A3412] font-semibold leading-relaxed">
                      “जामवंत के बचन सुहाए । सुनि हनुमंत हृदय अति भाए ॥”
                    </p>
                    <p className="text-xs text-stone-500 mt-1">
                      Sri Ramcharitmanas · Sundarkand Collective Parayan · Every
                      Friday
                    </p>
                  </div>

                  {/* Secondary real photo of Akhand Ramayan & Sundarkand Altar */}
                  <div className="mt-5 rounded-lg overflow-hidden border border-stone-300 aspect-[16/9] bg-[#EBE6DF]">
                    <ResilientImage
                      src={IMAGES.akhandRamayanPothi}
                      alt="Sri Ramcharitmanas Pothi and puja vedi at Vyakaran Mandapam"
                      fallbackTitle="Sundarkand & Ramcharitmanas Pothi"
                      className="w-full h-full object-cover object-center"
                      containerClassName="w-full h-full"
                    />
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  {fridayRegistered ? (
                    <div className="p-3 bg-emerald-950/5 border border-emerald-800/30 rounded-lg flex items-center gap-2 text-xs text-emerald-900 font-medium">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{copy.mandapamSection.fridayJoinedMsg}</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setFridayRegistered(true)}
                      className="w-full py-3 px-4 min-h-[44px] bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      {copy.mandapamSection.fridayJoinBtn}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      handleSelectSevaAndScroll('sundarkand_prasad')
                    }
                    className="w-full py-2.5 px-4 min-h-[44px] bg-[#EBE6DF] hover:bg-stone-300/80 text-[#1C1917] text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer"
                  >
                    Sponsor Friday Sundarkand Maha-Prasad (₹1,100)
                  </button>
                </div>
              </div>
            </div>

            {/* Upcoming Daily Rituals — Scrollable Puja Schedule Cards */}
            <PujaScheduleStrip
              lang={lang}
              onSponsorSeva={handleSelectSevaAndScroll}
            />

            {/* Interactive Filter Bar for Vyakaran Mandapam Pujas & Gatherings */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-200 mb-8">
              <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#1C1917]">
                {lang === 'en'
                  ? 'Annual Utsav & Satsang Calendar at Vyakaran Mandapam'
                  : lang === 'hi'
                  ? 'व्याकरण मण्डपम् के वार्षिक उत्सव एवं सत्संग पंचांग'
                  : 'व्याकरणमण्डपस्य वार्षिक-उत्सव-सत्सङ्गपञ्चाङ्गम्'}
              </h3>

              <div className="flex sm:inline-flex items-center gap-1 p-1 bg-[#EBE6DF] rounded-lg overflow-x-auto max-w-full self-start sm:self-auto">
                {(
                  [
                    { id: 'all', label: copy.mandapamSection.filterAll },
                    { id: 'weekly', label: copy.mandapamSection.filterWeekly },
                    {
                      id: 'festivals',
                      label: copy.mandapamSection.filterFestivals,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMandapamFilter(tab.id)}
                    className={`px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      mandapamFilter === tab.id
                        ? 'bg-[#1C1917] text-[#FBF9F5]'
                        : 'text-[#44403C] hover:text-[#1C1917]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2-Column Editorial Catalog of Mandapam Events WITH Real Cropped Photographs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredMandapamEvents.map((ev) => (
                <article
                  key={ev.id}
                  className="bg-[#F7F4EE] border border-stone-200/90 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EBE6DF] border-b border-stone-200">
                      <ResilientImage
                        src={ev.image}
                        alt={ev.title[lang]}
                        fallbackTitle={ev.title[lang]}
                        fallbackSubtitle={ev.season[lang]}
                        className={`w-full h-full object-cover ${
                          ev.imagePosition || 'object-center'
                        }`}
                        containerClassName="w-full h-full"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#9A3412]">
                        {ev.season[lang]}
                      </p>
                      <h4 className="font-serif-display text-2xl font-semibold text-[#1C1917] mt-1.5">
                        {ev.title[lang]}
                      </h4>
                      <p className="text-xs text-stone-600 mt-1 font-medium">
                        {ev.schedule[lang]}
                      </p>
                      <p className="mt-3 text-sm text-[#44403C] leading-relaxed">
                        {ev.description[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-3.5 border-t border-stone-200/80 text-xs text-stone-600">
                    {ev.highlights[lang]}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Campus Utsav & Darshan Gallery with Clickable Instagram Logo */}
        <section
          id="instagram-darshan"
          className="scroll-mt-20 py-12 sm:py-16 lg:py-20 bg-chandan-surface border-t border-[#D6C2A3]"
        >
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <SacredLotusDivider symbol="lotus" className="mb-8 sm:mb-10" />

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10 pb-6 border-b border-[#D6C2A3]">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-widest font-medium text-[#9A3412] mb-2">
                  {lang === 'en'
                    ? 'CAMPUS PHOTO ARCHIVE · SHREE BAL HANUMAN MANDIR IIT INDORE'
                    : lang === 'hi'
                    ? 'परिसर चित्र संग्रह · श्री बाल हनुमान मन्दिर आईआईटी इन्दौर'
                    : 'परिसरचित्रसङ्ग्रहः · श्रीबालहनुमन्मन्दिरम् भा.प्रौ.सं. इन्दौरम्'}
                </p>
                <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight [text-wrap:balance]">
                  {lang === 'en'
                    ? 'Authentic Campus Utsav & Darshan Gallery'
                    : lang === 'hi'
                    ? 'परिसर उत्सव एवं प्रत्यक्ष दर्शन दीर्घा'
                    : 'परिसरोत्सवः प्रत्यक्षदर्शनदीर्घा च'}
                </h2>
                <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                  {lang === 'en'
                    ? 'Real moments from our campus temple community — daily shringar, Hanuman Janmotsav, Ram Lalla Pran-Pratishtha Havan, Diwali Deepotsav, Durga Pujo, Ganeshotsav, Holika Dahan, and Vijayadashami. Tap any photograph to inspect full view.'
                    : lang === 'hi'
                    ? 'परिसर मन्दिर परिवार के प्रत्यक्ष क्षण — नित्य श्रृंगार, हनुमान जन्मोत्सव, राम लला प्राण-प्रतिष्ठा हवन, दीपावली दीपोत्सव, दुर्गा पूजो, गणेशोत्सव, होलिका दहन एवं विजयादशमी। पूर्ण दर्शन हेतु किसी भी चित्र पर टैप करें।'
                    : 'परिसरमन्दिरपरिवारस्य प्रत्यक्षदृश्यानि — नित्यशृङ्गारः, हनुमज्जन्मोत्सवः, हवनयज्ञः, दीपावली-दीपोत्सवः, दुर्गापूजा, गणेशोत्सवः, होलिकादहनं विजयादशमी च।'}
                </p>
              </div>

              <div className="flex items-center shrink-0">
                <InstagramLogoLink
                  size="lg"
                  className="bg-[#FBF9F5] border border-stone-300 shadow-xs"
                />
              </div>
            </div>

            {/* 3-Column Photo Archive Grid of 9 Real Cropped Photos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {INSTAGRAM_GALLERY.map((item) => (
                <div
                  key={item.id}
                  className="group bg-[#FBF9F5] border border-stone-200/90 hover:border-stone-400 rounded-xl overflow-hidden flex flex-col justify-between transition-colors"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="relative block aspect-[4/3] w-full overflow-hidden bg-[#EBE6DF] border-b border-stone-200 cursor-pointer text-left"
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.title[lang]}
                        fallbackTitle={item.title[lang]}
                        fallbackSubtitle={item.dateTag[lang]}
                        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                          item.imagePosition || 'object-center'
                        }`}
                        containerClassName="w-full h-full"
                      />
                      <span className="absolute bottom-2.5 right-2.5 bg-black/70 text-white p-1.5 rounded-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-4 h-4" />
                      </span>
                    </button>

                    <div className="p-4 sm:p-5">
                      <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#9A3412]">
                        {item.dateTag[lang]}
                      </p>
                      <h3 className="font-serif-display text-lg sm:text-xl font-semibold text-[#1C1917] mt-1">
                        {item.title[lang]}
                      </h3>
                      <p className="text-xs text-[#44403C] mt-1.5 leading-relaxed">
                        {item.caption[lang]}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 sm:px-5 py-2.5 border-t border-stone-200/80 flex items-center justify-between text-[11px] text-stone-500">
                    <span>IIT Indore Mandir Complex</span>
                    <InstagramLogoLink size="sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Chapter IV: Gau Mata Seva Section — Editorial Monument Layout (Zero AI Images) */}
        <section
          id="gau-seva"
          className="scroll-mt-20 py-12 sm:py-16 lg:py-20 bg-temple-jaali border-t border-[#D6C2A3]"
        >
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <SacredLotusDivider symbol="om" className="mb-8 sm:mb-10" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left 5 Columns: Dignified Editorial Gau Vandana Shloka & Courtyard Monument */}
              <div className="lg:col-span-5 temple-pothi-card rounded-xl p-6 sm:p-8 flex flex-col justify-between">
                <PothiCornerOrnament position="tl" />
                <PothiCornerOrnament position="tr" />
                <PothiCornerOrnament position="bl" />
                <PothiCornerOrnament position="br" />
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-widest text-[#14532D] font-semibold">
                    <PadmaMandalaIcon className="w-5 h-5 text-[#14532D] shrink-0" />
                    <span>GAU VANDANA · VEDIC INVOCATION</span>
                  </div>
                  <p className="mt-5 sm:mt-6 font-serif-display text-xl sm:text-3xl text-[#1C1917] leading-relaxed font-semibold">
                    मातरः सर्वभूतानां गावः सर्वसुखप्रदाः ।
                    <br />
                    वृद्धिमाकाङ्क्षता नित्यं गावः कार्याः प्रदक्षिणाः ॥
                  </p>
                  <p className="mt-3 text-xs italic text-stone-600 leading-relaxed">
                    Matarah Sarvabhutanam Gavah Sarvasukhapradah |
                    Vriddhimakankshata Nityam Gavah Karyah Pradakshinah ||
                  </p>
                  <p className="mt-4 pt-4 border-t border-stone-300 text-sm text-[#44403C] leading-relaxed">
                    {lang === 'en'
                      ? '“Cows are the mothers of all living beings and the bestowers of universal well-being. Those who seek inner harmony and prosperity honour and serve Gau Mata daily.”'
                      : lang === 'hi'
                      ? '“गौ माता समस्त प्राणियों की जननी एवं सर्वसुख प्रदान करने वाली हैं। कल्याण एवं समृद्धि की कामना करने वाले श्रद्धालु नित्य गौ माता की सेवा एवं प्रदक्षिणा करते हैं।”'
                      : '“गावः सर्वेषां भूतानां मातरः सर्वसुखप्रदाश्च सन्ति। कल्याणकाङ्क्षिभिः नित्यं गोमातुः सेवा प्रदक्षिणा च कर्तव्या।”'}
                  </p>
                </div>

                {/* Real Campus Evening Deepotsav Thumbnail showing the Temple Courtyard */}
                <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-stone-300">
                  <div className="rounded-lg overflow-hidden border border-stone-300 aspect-[16/10] bg-[#EBE6DF]">
                    <ResilientImage
                      src={IMAGES.diwaliOmDeepotsav}
                      alt="Sacred courtyard of the IIT Indore Mandir Complex near the Sports Complex"
                      fallbackTitle={copy.gauSevaSection.title}
                      className="w-full h-full object-cover object-[center_65%]"
                      containerClassName="w-full h-full"
                    />
                  </div>
                  <p className="text-xs font-serif-display italic text-stone-500 mt-2">
                    {copy.gauSevaSection.figureCaption}
                  </p>
                </div>
              </div>

              {/* Right 7 Columns: Gau Seva Narrative, Timings & Gograsa Sponsorship */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest font-medium text-[#14532D] mb-2">
                    {copy.gauSevaSection.kicker}
                  </p>
                  <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight [text-wrap:balance]">
                    {copy.gauSevaSection.title}
                  </h2>
                  <p className="text-sm font-medium text-[#78350F] mt-1">
                    {copy.gauSevaSection.subtitle}
                  </p>

                  <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#44403C] leading-relaxed">
                    {copy.gauSevaSection.description1}
                  </p>
                  <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                    {copy.gauSevaSection.description2}
                  </p>

                  {/* Daily Gograsa Schedule & Care Box */}
                  <div className="mt-6 sm:mt-8 p-5 sm:p-6 bg-[#F7F4EE] border border-stone-300 rounded-xl space-y-3">
                    <h3 className="font-serif-display text-xl font-semibold text-[#1C1917]">
                      {copy.gauSevaSection.scheduleTitle}
                    </h3>
                    <div className="text-xs sm:text-sm text-[#44403C] font-mono-tabular space-y-1.5">
                      <p>• {copy.gauSevaSection.morningGograsa}</p>
                      <p>• {copy.gauSevaSection.eveningGograsa}</p>
                    </div>
                    <div className="pt-3 border-t border-stone-200 text-xs sm:text-sm">
                      <span className="font-semibold text-[#1C1917]">
                        {copy.gauSevaSection.dietLabel}:
                      </span>{' '}
                      <span className="text-[#44403C]">
                        {copy.gauSevaSection.dietValue}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 sm:mt-8">
                  <button
                    type="button"
                    onClick={() => handleSelectSevaAndScroll('gograsa')}
                    className="w-full sm:w-auto px-5 py-3 min-h-[46px] bg-[#14532D] hover:bg-emerald-950 text-white text-sm font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Heart className="w-4 h-4 shrink-0" />
                    <span>{copy.gauSevaSection.bookGograsaBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter V: Seva & Donation Portal */}
        <DonationPortalSection
          lang={lang}
          preselectedTierId={preselectedSevaTier}
        />

        {/* Chapter VI: Visitor Guide & Campus Location Near Sports Complex */}
        <section
          id="visit-grounds"
          className="scroll-mt-20 py-12 sm:py-16 lg:py-20 bg-[#FBF9F5] border-t border-stone-200"
        >
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-10 sm:mb-12">
              <p className="text-xs uppercase tracking-widest font-medium text-[#9A3412] mb-2">
                {copy.visitSection.kicker}
              </p>
              <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight [text-wrap:balance]">
                {copy.visitSection.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
                {copy.visitSection.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-[#F7F4EE] border border-stone-200 rounded-xl">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#9A3412] font-semibold mb-2">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>01 / LOCATION</span>
                </div>
                <h3 className="font-serif-display text-xl font-semibold text-[#1C1917]">
                  {copy.visitSection.landmarkTitle}
                </h3>
                <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
                  {copy.visitSection.landmarkText}
                </p>
              </div>

              <div className="p-6 bg-[#F7F4EE] border border-stone-200 rounded-xl">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#9A3412] font-semibold mb-2">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>02 / DARSHAN TIMINGS</span>
                </div>
                <h3 className="font-serif-display text-xl font-semibold text-[#1C1917]">
                  {copy.visitSection.hoursTitle}
                </h3>
                <div className="mt-2 text-sm text-[#44403C] space-y-1.5 font-mono-tabular">
                  <p>{copy.visitSection.hoursMorning}</p>
                  <p>{copy.visitSection.hoursEvening}</p>
                </div>
              </div>

              <div className="p-6 bg-[#F7F4EE] border border-stone-200 rounded-xl">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#9A3412] font-semibold mb-2">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>03 / OPEN WELCOME & SOCIAL</span>
                </div>
                <h3 className="font-serif-display text-xl font-semibold text-[#1C1917]">
                  {copy.visitSection.etiquetteTitle}
                </h3>
                <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
                  {copy.visitSection.etiquetteText}
                </p>
                <div className="mt-4 pt-3 border-t border-stone-200 flex items-center justify-between">
                  <span className="text-xs text-stone-500">
                    {lang === 'en'
                      ? 'Connect with the temple community'
                      : lang === 'hi'
                      ? 'मन्दिर परिवार से जुड़ें'
                      : 'मन्दिरपरिवारेण सह युज्यताम्'}
                  </span>
                  <InstagramLogoLink
                    size="md"
                    className="bg-[#EBE6DF] hover:bg-stone-300/80"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
          </>
        )}
      </main>

      {/* Nagara Shikhara Temple Horizon Crowning the Footer */}
      <TempleShikharaHorizon />

      {/* Quiet Editorial Institutional Footer */}
      <footer className="bg-[#1C1917] text-[#D6CEBE] py-10 sm:py-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <BrassDeepamIcon className="w-7 h-7 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-serif-display text-lg sm:text-xl text-[#FBF9F5]">
                {copy.visitSection.footerMantra}
              </p>
              <p className="text-xs text-stone-400 mt-1.5">
                {copy.visitSection.footerSub}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-stone-400">
            <InstagramLogoLink
              size="md"
              className="bg-stone-800/80 hover:bg-stone-700"
            />
            <span aria-hidden="true" className="text-stone-600">
              |
            </span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`py-2 px-1.5 min-h-[40px] hover:text-white cursor-pointer ${
                lang === 'en' ? 'text-amber-300 font-semibold' : ''
              }`}
            >
              English
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`py-2 px-1.5 min-h-[40px] hover:text-white cursor-pointer ${
                lang === 'hi' ? 'text-amber-300 font-semibold' : ''
              }`}
            >
              हिन्दी
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setLang('sa')}
              className={`py-2 px-1.5 min-h-[40px] hover:text-white cursor-pointer ${
                lang === 'sa' ? 'text-amber-300 font-semibold' : ''
              }`}
            >
              संस्कृतम्
            </button>
          </div>
        </div>

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 mt-8 pt-5 border-t border-stone-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-stone-400">
          <p className="text-stone-300">
            {lang === 'en'
              ? 'Designed and developed by Buddhodev Ghosh (CRDT, IIT Indore)'
              : lang === 'hi'
              ? 'अभिकल्पना एवं विकास: बुद्धदेव घोष (CRDT, IIT Indore)'
              : 'अभिकल्पनं विकासश्च: बुद्धदेवघोषः (CRDT, IIT Indore)'}
          </p>
          <p className="text-stone-500">
            IIT Indore Mandir Complex · Simrol, Indore
          </p>
        </div>
      </footer>

      {/* Lightbox Modal for Full-Resolution Viewing of Cropped Real Photographs */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title[lang]}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FBF9F5] text-[#1C1917] rounded-xl overflow-hidden max-w-3xl w-full max-h-[92vh] flex flex-col border border-stone-700"
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-stone-200">
              <div className="min-w-0">
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#9A3412]">
                  {lightboxItem.dateTag[lang]}
                </p>
                <h3 className="font-serif-display text-lg sm:text-xl font-semibold text-[#1C1917] truncate">
                  {lightboxItem.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close full image view"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#141210] flex-1 overflow-auto flex items-center justify-center p-2 sm:p-3">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title[lang]}
                className="max-h-[62vh] sm:max-h-[68vh] w-auto object-contain rounded"
              />
            </div>
            <div className="px-4 sm:px-5 py-3 border-t border-stone-200 flex items-center justify-between gap-3 text-xs">
              <p className="text-[#44403C]">{lightboxItem.caption[lang]}</p>
              <InstagramLogoLink
                size="sm"
                className="bg-[#EBE6DF] hover:bg-stone-300/80"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
