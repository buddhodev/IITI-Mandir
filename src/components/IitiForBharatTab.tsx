import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import { Language } from '../data/templeContent';
import {
  IITI_FOR_BHARAT_ASSETS,
  IITI_FOR_BHARAT_COPY,
  SANSKRIT_GENRES,
  VSC_EVENTS,
  VSC_OBJECTIVES,
  VSC_TEAM,
  VSC_VALUES,
} from '../data/iitiForBharatContent';
import {
  BrassDeepamIcon,
  KalashaIcon,
  PadmaMandalaIcon,
  PothiCornerOrnament,
  SacredLotusDivider,
} from './SanskritiMotifs';
import { ResilientImage } from './ResilientImage';

interface IitiForBharatTabProps {
  lang: Language;
  onReturnToMandir: () => void;
}

type VscSubTab = 'purpose' | 'newsletter' | 'events' | 'team';

const WhatsAppGlyph: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .12 5.35.12 11.94c0 2.1.55 4.16 1.59 5.97L0 24l6.26-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.59 0 11.94-5.35 11.94-11.94 0-3.19-1.24-6.19-3.49-8.42ZM12.07 21.82h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.84 9.84 0 0 1-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.87-9.92 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
      fill="currentColor"
    />
  </svg>
);

export const IitiForBharatTab: React.FC<IitiForBharatTabProps> = ({
  lang,
  onReturnToMandir,
}) => {
  const [subTab, setSubTab] = useState<VscSubTab>('purpose');
  const [fridayRsvp, setFridayRsvp] = useState<boolean>(false);

  const copy = IITI_FOR_BHARAT_COPY[lang];

  return (
    <div className="bg-temple-jaali">
      {/* Institutional Masthead for IITI for Bhārat */}
      <section className="py-8 sm:py-12 lg:py-14 border-b border-[#D6C2A3]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <button
              type="button"
              onClick={onReturnToMandir}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#57534E] hover:text-[#9A3412] transition-colors min-h-[40px] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{copy.backToMandir}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Official IITI for Bhārat Circular Crest Logo */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-white p-6 sm:p-7 border-2 border-[#C8AD82] shadow-sm overflow-hidden flex items-center justify-center">
                <img
                  src={IITI_FOR_BHARAT_ASSETS.logo}
                  alt="Official logo of IITI for Bhārat"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="mt-3 text-xs font-mono-tabular uppercase tracking-widest text-[#78350F] text-center">
                IIT INDORE · BHĀRATĪYA SANSKRITI &amp; IKS
              </p>
            </div>

            {/* Masthead Narrative & Pull Quote */}
            <div className="lg:col-span-8">
              <p className="text-xs uppercase tracking-widest font-medium text-[#9A3412] mb-2">
                {copy.umbrellaKicker}
              </p>
              <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.12] tracking-tight [text-wrap:balance]">
                {copy.umbrellaTitle}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base font-medium text-[#78350F]">
                {copy.umbrellaSubtitle}
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#44403C] leading-relaxed max-w-2xl">
                {copy.umbrellaMission}
              </p>

              {/* Editorial Pull Quote — Hairline top & bottom dividers */}
              <div className="mt-6 pt-5 border-t border-[#D6C2A3]">
                <p className="font-serif-display text-xl sm:text-2xl italic text-[#1C1917] leading-snug">
                  {copy.vivekanandaQuote}
                </p>
                <p className="mt-1.5 text-xs uppercase tracking-wider text-[#57534E]">
                  {copy.vivekanandaQuoteAuthor}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vivekananda Study Circle Flagship Wing under IITI for Bhārat */}
      <section className="py-10 sm:py-14 bg-chandan-surface border-b border-[#D6C2A3]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <SacredLotusDivider symbol="om" className="mb-8 sm:mb-10" />

          {/* Flagship VSC Pothi Banner */}
          <div className="temple-pothi-card rounded-xl p-6 sm:p-8 lg:p-10">
            <PothiCornerOrnament position="tl" />
            <PothiCornerOrnament position="tr" />
            <PothiCornerOrnament position="bl" />
            <PothiCornerOrnament position="br" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              {/* VSC Official Emblem — Transparent / No Background */}
              <div className="lg:col-span-3 flex justify-center lg:justify-start">
                <div className="w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center shrink-0">
                  <ResilientImage
                    src={IITI_FOR_BHARAT_ASSETS.vscEmblem}
                    alt="Vivekananda Study Circle IIT Indore emblem"
                    fallbackTitle="Vivekananda Study Circle"
                    fallbackSubtitle="IIT Indore"
                    className="w-full h-full object-contain mix-blend-multiply brightness-[1.04] contrast-[1.08]"
                    containerClassName="w-full h-full flex items-center justify-center bg-transparent"
                  />
                </div>
              </div>

              {/* Core Title, Endorsements & Friday 9:30 PM Schedule */}
              <div className="lg:col-span-9">
                <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] font-semibold">
                  <BrassDeepamIcon className="w-5 h-5 text-[#9A3412] shrink-0" />
                  <span>{copy.vscKicker}</span>
                </div>

                <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#1C1917] mt-2 tracking-tight [text-wrap:balance]">
                  {copy.vscTitle}
                </h2>

                <p className="mt-2 text-sm sm:text-base font-medium text-[#1E3A8A]">
                  {copy.vscEndorsement}
                </p>

                {/* Unboxed Operational Schedule Metadata Strip */}
                <dl className="mt-5 pt-5 border-t border-[#D6C2A3] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
                  <div>
                    <dt className="text-[11px] uppercase tracking-widest text-stone-500 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#9A3412] shrink-0" />
                      <span>{copy.vscScheduleLabel}</span>
                    </dt>
                    <dd className="font-mono-tabular font-semibold text-[#9A3412] mt-1">
                      {copy.vscScheduleValue}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] uppercase tracking-widest text-stone-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#9A3412] shrink-0" />
                      <span>Venue</span>
                    </dt>
                    <dd className="font-semibold text-[#1C1917] mt-1">
                      {copy.vscVenueValue}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] uppercase tracking-widest text-stone-500 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#9A3412] shrink-0" />
                      <span>Co-ordinator</span>
                    </dt>
                    <dd className="font-mono-tabular font-semibold text-[#1C1917] mt-1">
                      <a
                        href={IITI_FOR_BHARAT_ASSETS.coordinatorPhoneHref}
                        className="hover:text-[#9A3412] transition-colors"
                      >
                        {IITI_FOR_BHARAT_ASSETS.coordinatorPhone} (
                        {IITI_FOR_BHARAT_ASSETS.coordinatorName})
                      </a>
                    </dd>
                  </div>
                </dl>

                {/* Action Row: WhatsApp Group Invite & Friday Session RSVP */}
                <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href={IITI_FOR_BHARAT_ASSETS.whatsappGroupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 min-h-[46px] bg-[#14532D] hover:bg-emerald-950 text-white text-xs sm:text-sm font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <WhatsAppGlyph className="w-4 h-4 shrink-0" />
                    <span>{copy.whatsappBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
                  </a>

                  {fridayRsvp ? (
                    <div className="px-4 py-2.5 min-h-[46px] bg-emerald-950/5 border border-emerald-800/30 rounded-lg inline-flex items-center gap-2 text-xs sm:text-sm text-emerald-900 font-medium">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{copy.rsvpDoneMsg}</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setFridayRsvp(true)}
                      className="px-5 py-3 min-h-[46px] bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs sm:text-sm font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Calendar className="w-4 h-4 shrink-0" />
                      <span>{copy.rsvpBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sub-Tab Navigation for Vivekananda Study Circle Sections */}
          <div
            role="tablist"
            aria-label="Vivekananda Study Circle Sections"
            className="mt-8 sm:mt-10 flex items-center gap-1.5 p-1.5 bg-[#EBE6DF] border border-[#D6C2A3] rounded-xl overflow-x-auto"
          >
            {(
              [
                { id: 'purpose', label: copy.tabs.purpose, icon: Sparkles },
                { id: 'newsletter', label: copy.tabs.newsletter, icon: BookOpen },
                { id: 'events', label: copy.tabs.events, icon: Calendar },
                { id: 'team', label: copy.tabs.team, icon: Users },
              ] as {
                id: VscSubTab;
                label: string;
                icon: React.ComponentType<{ className?: string }>;
              }[]
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = subTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSubTab(tab.id)}
                  className={`flex-1 min-w-[140px] px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1C1917] text-[#FBF9F5] shadow-xs'
                      : 'text-[#44403C] hover:text-[#1C1917] hover:bg-[#FBF8F1]/70'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Vivekananda Study Circle Sub-Tab Canvas */}
      <section className="py-10 sm:py-14 lg:py-16 bg-[#FBF8F1]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          {/* TAB 1: PURPOSE & VISION */}
          {subTab === 'purpose' && (
            <div className="space-y-12 sm:space-y-16">
              {/* Editorial Narrative + Authentic Campus Discussion Photo */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-7 max-w-2xl">
                  <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] mb-2">
                    01 / PURPOSE &amp; DIALOGUE
                  </p>
                  <h3 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight">
                    {copy.purposeHeading}
                  </h3>
                  <div className="mt-5 space-y-4 text-sm sm:text-base text-[#44403C] leading-relaxed">
                    {copy.purposeParagraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className={
                          idx === 0 && lang === 'en'
                            ? 'first-letter:text-5xl first-letter:font-serif-display first-letter:font-semibold first-letter:text-[#9A3412] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none'
                            : ''
                        }
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Authentic Campus Discussion Session Photograph */}
                <div className="lg:col-span-5">
                  <div className="rounded-t-[28px] rounded-b-xl p-2 bg-[#F5EFE2] border border-[#C8AD82]">
                    <div className="rounded-t-[22px] rounded-b-lg overflow-hidden aspect-[4/3] bg-[#EBE6DF]">
                      <ResilientImage
                        src={IITI_FOR_BHARAT_ASSETS.vscDiscussionSession}
                        alt="IIT Indore students participating in a Vivekananda Study Circle evening discussion session"
                        fallbackTitle="Vivekananda Study Circle"
                        fallbackSubtitle="IIT Indore Evening Dialogue"
                        className="w-full h-full object-cover object-center"
                        containerClassName="w-full h-full"
                      />
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs font-serif-display italic text-stone-500">
                    {copy.discussionPhotoCaption}
                  </p>
                </div>
              </div>

              {/* 5 Objectives — What We Hope to Achieve */}
              <div className="pt-10 border-t border-[#D6C2A3]">
                <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] mb-2">
                  <PadmaMandalaIcon className="w-5 h-5 text-[#9A3412] shrink-0" />
                  <span>02 / FIVE PILLARS OF VIVEKANANDA STUDY CIRCLE</span>
                </div>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#1C1917] mb-8">
                  {copy.achieveHeading}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {VSC_OBJECTIVES.map((item) => (
                    <article
                      key={item.index}
                      className="p-6 bg-[#F7F4EE] border border-[#D6C2A3]/90 rounded-xl flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] font-semibold">
                          PILLAR {item.index}
                        </span>
                        <h4 className="font-serif-display text-xl font-semibold text-[#1C1917] mt-1.5">
                          {item.title[lang]}
                        </h4>
                        <p className="mt-2.5 text-sm text-[#44403C] leading-relaxed">
                          {item.description[lang]}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: NEWSLETTER — SANSKRIT & SCIENTIFIC LANGUAGE */}
          {subTab === 'newsletter' && (
            <article className="space-y-10">
              {/* Monograph Header */}
              <header className="pb-6 border-b border-[#D6C2A3] max-w-3xl">
                <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412]">
                  {copy.newsletterKicker}
                </p>
                <h3 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#1C1917] mt-2 tracking-tight">
                  {copy.newsletterTitle}
                </h3>
                <p className="mt-2 text-xs sm:text-sm uppercase tracking-wider text-[#57534E]">
                  {copy.newsletterByline}
                </p>
              </header>

              {/* Asymmetric 70/30 Editorial Reading Canvas with Margin Note */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-8 space-y-8 max-w-2xl">
                  <div>
                    <h4 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#1C1917]">
                      {copy.newsletterSanskritTitle}
                    </h4>
                    <p className="mt-3 text-sm sm:text-base text-[#44403C] leading-relaxed">
                      {copy.newsletterSanskritBody}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#1C1917]">
                      {copy.newsletterSciTitle}
                    </h4>
                    <blockquote className="mt-4 py-5 border-y border-[#D6C2A3]">
                      <p className="font-serif-display text-xl sm:text-2xl italic text-[#1C1917] leading-relaxed">
                        {copy.newsletterSciQuote}
                      </p>
                      <footer className="mt-2 text-xs uppercase tracking-wider text-[#9A3412] font-medium">
                        {copy.newsletterSciAttribution}
                      </footer>
                    </blockquote>
                  </div>
                </div>

                {/* Margin Callout Sidebar: Cognitive Neuroscience Findings */}
                <aside className="lg:col-span-4 temple-pothi-card rounded-xl p-6">
                  <PothiCornerOrnament position="tl" />
                  <PothiCornerOrnament position="tr" />
                  <PothiCornerOrnament position="bl" />
                  <PothiCornerOrnament position="br" />

                  <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] font-semibold">
                    <KalashaIcon className="w-5 h-5 text-[#9A3412] shrink-0" />
                    <span>RESEARCH NOTE</span>
                  </div>
                  <h4 className="font-serif-display text-xl font-semibold text-[#1C1917] mt-2">
                    {copy.newsletterFactsTitle}
                  </h4>
                  <p className="mt-3 text-sm text-[#44403C] leading-relaxed">
                    {copy.newsletterFactsBody}
                  </p>
                  <p className="mt-4 pt-3 border-t border-[#D6C2A3] text-[11px] font-mono-tabular text-stone-500">
                    © IITIVSC 2026 · Indian Knowledge Systems Digest
                  </p>
                </aside>
              </div>

              {/* Sanskrit Scientific & Cultural Genres Index */}
              <div className="pt-8 border-t border-[#D6C2A3]">
                <h4 className="font-serif-display text-2xl font-semibold text-[#1C1917] mb-6">
                  {copy.newsletterGenresTitle}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {SANSKRIT_GENRES.map((genre, idx) => (
                    <div
                      key={idx}
                      className="p-5 sm:p-6 bg-[#F7F4EE] border border-[#D6C2A3]/90 rounded-xl"
                    >
                      <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#9A3412] font-semibold">
                        {genre.category[lang]}
                      </p>
                      <p className="font-serif-display text-xl font-semibold text-[#1C1917] mt-1.5">
                        {genre.texts}
                      </p>
                      <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
                        {genre.domain[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          )}

          {/* TAB 3: EVENTS & SCHEDULE */}
          {subTab === 'events' && (
            <div className="space-y-8">
              <div className="max-w-3xl">
                <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] mb-2">
                  VIVEKANANDA YOUTH CLUB · IIT INDORE
                </p>
                <h3 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight">
                  {copy.eventsHeading}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {copy.eventsIntro}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {VSC_EVENTS.map((ev) => (
                  <article
                    key={ev.id}
                    className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between ${
                      ev.featured
                        ? 'temple-pothi-card'
                        : 'bg-[#F7F4EE] border border-[#D6C2A3]/90'
                    }`}
                  >
                    {ev.featured && (
                      <>
                        <PothiCornerOrnament position="tl" />
                        <PothiCornerOrnament position="tr" />
                        <PothiCornerOrnament position="bl" />
                        <PothiCornerOrnament position="br" />
                      </>
                    )}

                    <div>
                      <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] font-semibold">
                        {ev.cadence[lang]}
                      </p>
                      <h4 className="font-serif-display text-2xl font-semibold text-[#1C1917] mt-2">
                        {ev.title[lang]}
                      </h4>

                      <div className="mt-4 pt-4 border-t border-[#D6C2A3]/80 space-y-1.5 text-xs sm:text-sm">
                        <p className="font-mono-tabular font-semibold text-[#9A3412] flex items-center gap-2">
                          <Clock className="w-4 h-4 shrink-0" />
                          <span>{ev.timing[lang]}</span>
                        </p>
                        <p className="text-[#1C1917] flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-stone-500 shrink-0" />
                          <span>{ev.venue[lang]}</span>
                        </p>
                      </div>

                      <p className="mt-4 text-sm text-[#44403C] leading-relaxed">
                        {ev.description[lang]}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#D6C2A3]/80 text-xs text-stone-600">
                      {ev.highlights[lang]}
                    </div>
                  </article>
                ))}
              </div>

              {/* Coordinator Contact & Community Invite Strip */}
              <div className="p-6 bg-[#F5EFE2] border border-[#D6C2A3] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412]">
                    {copy.contactLabel}
                  </p>
                  <p className="font-serif-display text-xl font-semibold text-[#1C1917] mt-1">
                    {IITI_FOR_BHARAT_ASSETS.coordinatorName} ·{' '}
                    <a
                      href={IITI_FOR_BHARAT_ASSETS.coordinatorPhoneHref}
                      className="font-mono-tabular text-[#9A3412] hover:underline"
                    >
                      {IITI_FOR_BHARAT_ASSETS.coordinatorPhone}
                    </a>
                  </p>
                </div>

                <a
                  href={IITI_FOR_BHARAT_ASSETS.whatsappGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 min-h-[44px] bg-[#14532D] hover:bg-emerald-950 text-white text-xs sm:text-sm font-medium rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                >
                  <WhatsAppGlyph className="w-4 h-4 shrink-0" />
                  <span>{copy.whatsappBtn}</span>
                </a>
              </div>
            </div>
          )}

          {/* TAB 4: VALUES & TEAM */}
          {subTab === 'team' && (
            <div className="space-y-12 sm:space-y-14">
              {/* Values That Unite Us */}
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] mb-2">
                  01 / GUIDING ETHOS
                </p>
                <h3 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#1C1917] mb-7">
                  {copy.valuesHeading}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {VSC_VALUES.map((val) => (
                    <div
                      key={val.index}
                      className="p-5 bg-[#F7F4EE] border border-[#D6C2A3]/90 rounded-xl flex items-start gap-3.5"
                    >
                      <span className="font-serif-display text-lg font-bold text-[#9A3412] w-7 shrink-0">
                        {val.index}.
                      </span>
                      <p className="text-sm sm:text-base text-[#1C1917] leading-relaxed">
                        {val.text[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Who We Are — Faculty Advisor & Core Team */}
              <div className="pt-10 border-t border-[#D6C2A3]">
                <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#9A3412] mb-2">
                  02 / STEWARDSHIP &amp; CO-ORDINATION
                </p>
                <h3 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#1C1917]">
                  {copy.teamHeading}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#57534E] max-w-2xl mb-8">
                  {copy.teamSubheading}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {VSC_TEAM.map((member) => (
                    <article
                      key={member.id}
                      className={`p-5 rounded-xl flex flex-col justify-between ${
                        member.highlight
                          ? 'temple-pothi-card sm:col-span-2 lg:col-span-2'
                          : 'bg-[#F7F4EE] border border-[#D6C2A3]/90'
                      }`}
                    >
                      {member.highlight && (
                        <>
                          <PothiCornerOrnament position="tl" />
                          <PothiCornerOrnament position="tr" />
                          <PothiCornerOrnament position="bl" />
                          <PothiCornerOrnament position="br" />
                        </>
                      )}
                      <div>
                        <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#9A3412] font-semibold">
                          {member.role[lang]}
                        </p>
                        <h4 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#1C1917] mt-1.5">
                          {member.name}
                        </h4>
                      </div>
                      <p className="mt-3 pt-3 border-t border-[#D6C2A3]/70 text-xs text-[#44403C] leading-relaxed">
                        {member.affiliation}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
