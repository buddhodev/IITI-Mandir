import React, { useRef, useState } from 'react';
import { Bell, Check, ChevronLeft, ChevronRight, Clock, HeartHandshake } from 'lucide-react';
import { DAILY_PUJA_SCHEDULE, DailyRitual, Language } from '../data/templeContent';

interface PujaScheduleStripProps {
  lang: Language;
  onSponsorSeva: (tierId: string) => void;
}

const COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterMorning: string;
    filterMidday: string;
    filterEvening: string;
    sessionMorning: string;
    sessionMidday: string;
    sessionEvening: string;
    nextUpcoming: string;
    locationLabel: string;
    offeringLabel: string;
    remindBtn: string;
    remindedBtn: string;
    sevaBtn: string;
    scrollPrev: string;
    scrollNext: string;
  }
> = {
  en: {
    kicker: 'PUJA SCHEDULE · NITYA VIDHI & RITUAL TIMINGS',
    title: 'Upcoming Daily Rituals at Vyakaran Mandapam & Sanctums',
    subtitle:
      'Scroll horizontally to view today’s complete sequence of aartis, abhishekas, Vilva Brksa offerings, and evening satsangs in Indian Standard Time (IST).',
    filterAll: 'All Rituals',
    filterMorning: 'Morning',
    filterMidday: 'Midday',
    filterEvening: 'Evening',
    sessionMorning: 'Morning',
    sessionMidday: 'Midday',
    sessionEvening: 'Evening',
    nextUpcoming: 'Next Upcoming',
    locationLabel: 'Sanctum / Hall',
    offeringLabel: 'Offering',
    remindBtn: 'Set Reminder',
    remindedBtn: 'Reminder Set',
    sevaBtn: 'Offer Seva',
    scrollPrev: 'Scroll previous rituals',
    scrollNext: 'Scroll next rituals',
  },
  hi: {
    kicker: 'पूजा समय-सारणी · नित्य विधि एवं अनुष्ठान क्रम',
    title: 'व्याकरण मण्डपम् एवं गर्भगृहों के आगामी दैनिक अनुष्ठान',
    subtitle:
      'आज की सम्पूर्ण आरती, अभिषेक, बिल्व वृक्ष पूजन एवं सायंकालीन सत्संग की समय-सारणी देखने हेतु दाएँ-बाएँ स्क्रॉल करें (भारतीय मानक समय)।',
    filterAll: 'सभी अनुष्ठान',
    filterMorning: 'प्रातःकाल',
    filterMidday: 'मध्याह्न',
    filterEvening: 'सायंकाल',
    sessionMorning: 'प्रातःकाल',
    sessionMidday: 'मध्याह्न',
    sessionEvening: 'सायंकाल',
    nextUpcoming: 'आगामी अनुष्ठान',
    locationLabel: 'स्थान',
    offeringLabel: 'प्रमुख अर्पण',
    remindBtn: 'स्मरण जोड़ें',
    remindedBtn: 'स्मरण अंकित',
    sevaBtn: 'सेवा समर्पण',
    scrollPrev: 'पिछले अनुष्ठान देखें',
    scrollNext: 'अगले अनुष्ठान देखें',
  },
  sa: {
    kicker: 'पूजा-समयसारणी · नित्यविधिः अनुष्ठानक्रमश्च',
    title: 'व्याकरणमण्डपस्य गर्भगृहाणां च आगामि-दैनिकानुष्ठानानि',
    subtitle:
      'अद्यतनारार्तिक्याभिषेक-बिल्ववृक्षपूजन-सायंकालीनसत्सङ्गानां सम्पूर्णक्रमं द्रष्टुं वामदक्षिणतः सञ्चालयत (भारतीयमानककालः)।',
    filterAll: 'सर्वाणि अनुष्ठानानि',
    filterMorning: 'प्रातःकालः',
    filterMidday: 'मध्याह्नः',
    filterEvening: 'सायंकालः',
    sessionMorning: 'प्रातःकालः',
    sessionMidday: 'मध्याह्नः',
    sessionEvening: 'सायंकालः',
    nextUpcoming: 'आगामि-अनुष्ठानम्',
    locationLabel: 'स्थानम्',
    offeringLabel: 'मुख्यसमर्पणम्',
    remindBtn: 'स्मरणं स्थापयत',
    remindedBtn: 'स्मरणं स्थापितम्',
    sevaBtn: 'सेवासमर्पणम्',
    scrollPrev: 'पूर्वानुष्ठानानि पश्यत',
    scrollNext: 'अग्रिमानुष्ठानानि पश्यत',
  },
};

function getNextUpcomingRitualId(rituals: DailyRitual[]): string {
  try {
    const nowIst = new Date(
      new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
    );
    const currentMinutes = nowIst.getHours() * 60 + nowIst.getMinutes();

    for (const r of rituals) {
      const [h, m] = r.time24.split(':').map(Number);
      if (h * 60 + m >= currentMinutes) {
        return r.id;
      }
    }
  } catch {
    // Fallback to first morning ritual if Intl timezone unsupported
  }
  return rituals[0]?.id ?? '';
}

export const PujaScheduleStrip: React.FC<PujaScheduleStripProps> = ({
  lang,
  onSponsorSeva,
}) => {
  const copy = COPY[lang];
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [sessionFilter, setSessionFilter] = useState<
    'all' | 'morning' | 'midday' | 'evening'
  >('all');
  const [remindedIds, setRemindedIds] = useState<Record<string, boolean>>({});

  const nextUpcomingId = getNextUpcomingRitualId(DAILY_PUJA_SCHEDULE);

  const visibleRituals = DAILY_PUJA_SCHEDULE.filter((ritual) => {
    if (sessionFilter === 'all') return true;
    return ritual.session === sessionFilter;
  });

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const delta = direction === 'left' ? -340 : 340;
    scrollRef.current.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const toggleReminder = (id: string) => {
    setRemindedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getSessionLabel = (session: DailyRitual['session']) => {
    if (session === 'morning') return copy.sessionMorning;
    if (session === 'midday') return copy.sessionMidday;
    return copy.sessionEvening;
  };

  return (
    <div id="puja-schedule" className="scroll-mt-20 mb-14 sm:mb-16 pt-10 sm:pt-12 border-t border-stone-200">
      {/* Header Row: Title + Interactive Filter Tabs + Horizontal Scroll Arrows */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-widest font-medium text-[#9A3412] mb-2">
            {copy.kicker}
          </p>
          <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#1C1917] tracking-tight [text-wrap:balance]">
            {copy.title}
          </h3>
          <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto shrink-0">
          {/* Interactive Session Filter Tabs — horizontally scrollable on narrow mobile screens */}
          <div
            role="group"
            aria-label="Filter daily rituals by session"
            className="flex items-center gap-1 p-1 bg-[#EBE6DF] rounded-lg overflow-x-auto max-w-full"
          >
            {(
              [
                { id: 'all', label: copy.filterAll },
                { id: 'morning', label: copy.filterMorning },
                { id: 'midday', label: copy.filterMidday },
                { id: 'evening', label: copy.filterEvening },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSessionFilter(tab.id)}
                className={`px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sessionFilter === tab.id
                    ? 'bg-[#1C1917] text-[#FBF9F5]'
                    : 'text-[#44403C] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Horizontal Scroll Navigation Controls */}
          <div className="hidden sm:inline-flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              aria-label={copy.scrollPrev}
              className="w-10 h-10 rounded-lg border border-stone-300 bg-[#FBF9F5] hover:bg-[#EBE6DF] text-[#1C1917] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              aria-label={copy.scrollNext}
              className="w-10 h-10 rounded-lg border border-stone-300 bg-[#FBF9F5] hover:bg-[#EBE6DF] text-[#1C1917] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scrollable Ritual Card Rail */}
      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
      >
        {visibleRituals.map((ritual, idx) => {
          const isNext = ritual.id === nextUpcomingId;
          const isReminded = !!remindedIds[ritual.id];

          return (
            <article
              key={ritual.id}
              className={`snap-start shrink-0 w-[84vw] max-w-[325px] sm:w-[325px] rounded-xl border p-5 sm:p-6 flex flex-col justify-between transition-colors ${
                isNext
                  ? 'bg-[#FBF9F5] border-[#9A3412] ring-1 ring-[#9A3412]/25'
                  : 'bg-[#F7F4EE] border-stone-200/90 hover:border-stone-300'
              }`}
            >
              <div>
                {/* Top Metadata Line — Clean unboxed tabular numerals & separators */}
                <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-stone-200 text-xs">
                  <span className="font-mono-tabular font-semibold text-[#9A3412] inline-flex items-center gap-1.5 whitespace-nowrap">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{ritual.timeLabel}</span>
                  </span>
                  <span className="text-[11px] text-stone-500 font-medium truncate">
                    {isNext ? (
                      <strong className="text-[#9A3412] font-semibold">
                        {copy.nextUpcoming}
                      </strong>
                    ) : (
                      <>
                        {String(idx + 1).padStart(2, '0')} ·{' '}
                        {getSessionLabel(ritual.session)}
                      </>
                    )}
                  </span>
                </div>

                {/* Ritual Title & Narrative */}
                <h4 className="font-serif-display text-xl font-semibold text-[#1C1917] mt-4 leading-snug">
                  {ritual.title[lang]}
                </h4>
                <p className="mt-2 text-xs text-[#44403C] leading-relaxed">
                  {ritual.description[lang]}
                </p>

                {/* Location & Offering Details */}
                <dl className="mt-4 pt-3.5 border-t border-stone-200/80 space-y-1.5 text-xs">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-stone-500 shrink-0">
                      {copy.locationLabel}:
                    </dt>
                    <dd className="text-[#1C1917] font-medium text-right truncate">
                      {ritual.location[lang]}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-stone-500 shrink-0">
                      {copy.offeringLabel}:
                    </dt>
                    <dd className="text-[#44403C] text-right truncate">
                      {ritual.offering[lang]}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Card Action Footer */}
              <div className="mt-5 pt-3.5 border-t border-stone-200/80 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => toggleReminder(ritual.id)}
                  className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isReminded
                      ? 'bg-emerald-950/10 text-emerald-900 border border-emerald-800/30'
                      : 'bg-[#EBE6DF] hover:bg-stone-300/80 text-[#1C1917]'
                  }`}
                >
                  {isReminded ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  ) : (
                    <Bell className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{isReminded ? copy.remindedBtn : copy.remindBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSponsorSeva(ritual.sevaTierId)}
                  className="min-h-[40px] px-2 text-xs font-semibold text-[#9A3412] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
                  <span>{copy.sevaBtn}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
