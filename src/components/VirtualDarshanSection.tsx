import React, { useState } from 'react';
import { Flame, Flower2, Bell, BookOpen, Check, Volume2 } from 'lucide-react';
import { Language, SHRINES, ShrineItem, UI_COPY } from '../data/templeContent';
import { ResilientImage } from './ResilientImage';
import {
  BrassDeepamIcon,
  PothiCornerOrnament,
  SacredLotusDivider,
} from './SanskritiMotifs';

interface VirtualDarshanProps {
  lang: Language;
  activeShrineId: ShrineItem['id'];
  onSelectShrine: (id: ShrineItem['id']) => void;
}

interface SankalpaEntry {
  id: string;
  name: string;
  gotra: string;
  prayer: string;
  shrineName: string;
  timestamp: string;
}

// Synthesize an authentic metallic temple bell chime via Web Audio API
function playTempleBellChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Harmonic partials of a bronze temple ghanta
    const frequencies = [528, 1056, 1584, 2112, 792];
    const gains = [0.25, 0.15, 0.08, 0.04, 0.12];
    const decays = [2.8, 2.1, 1.5, 1.0, 2.4];

    frequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gainNode.gain.setValueAtTime(0.001, now);
      gainNode.gain.exponentialRampToValueAtTime(gains[idx], now + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + decays[idx]);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + decays[idx] + 0.05);
    });
  } catch {
    // AudioContext blocked or unsupported; silent visual fallback applies
  }
}

export const VirtualDarshanSection: React.FC<VirtualDarshanProps> = ({
  lang,
  activeShrineId,
  onSelectShrine,
}) => {
  const copy = UI_COPY[lang].darshanSection;
  const activeShrine = SHRINES.find((s) => s.id === activeShrineId) || SHRINES[0];

  const [diyaLitMap, setDiyaLitMap] = useState<Record<string, boolean>>({
    bal_hanuman: true,
    mahadeva: false,
    vilva_brksa: false,
  });

  const [diyaCounts, setDiyaCounts] = useState<Record<string, number>>({
    bal_hanuman: 148,
    mahadeva: 112,
    vilva_brksa: 94,
  });

  const [pushpaCounts, setPushpaCounts] = useState<Record<string, number>>({
    bal_hanuman: 216,
    mahadeva: 184,
    vilva_brksa: 139,
  });

  const [petalBurstKey, setPetalBurstKey] = useState<number>(0);
  const [showPetals, setShowPetals] = useState<boolean>(false);
  const [bellRinging, setBellRinging] = useState<boolean>(false);
  const [showSankalpaForm, setShowSankalpaForm] = useState<boolean>(false);

  const [devoteeName, setDevoteeName] = useState('');
  const [devoteeGotra, setDevoteeGotra] = useState('');
  const [devoteePrayer, setDevoteePrayer] = useState('');
  const [sankalpaSaved, setSankalpaSaved] = useState(false);

  const [recentSankalpas, setRecentSankalpas] = useState<SankalpaEntry[]>([
    {
      id: 'sk-1',
      name: 'Dr. R. K. Mishra & Family',
      gotra: 'Bharadwaja',
      prayer: 'Gratitude for peaceful campus life and Friday Sundarkand blessings.',
      shrineName: 'Rakshaka Bal Hanuman',
      timestamp: '07:15 IST',
    },
    {
      id: 'sk-2',
      name: 'Ananya Verma (B.Tech CSE)',
      gotra: 'Kashyapa',
      prayer: 'Seeking strength, focus, and wisdom ahead of semester examinations.',
      shrineName: 'Adhipati Mahadeva',
      timestamp: '08:40 IST',
    },
  ]);

  const isDiyaLit = !!diyaLitMap[activeShrine.id];

  const handleKindleDiya = () => {
    if (!isDiyaLit) {
      setDiyaLitMap((prev) => ({ ...prev, [activeShrine.id]: true }));
      setDiyaCounts((prev) => ({
        ...prev,
        [activeShrine.id]: (prev[activeShrine.id] || 100) + 1,
      }));
    } else {
      // Offering another lamp glow
      setDiyaCounts((prev) => ({
        ...prev,
        [activeShrine.id]: (prev[activeShrine.id] || 100) + 1,
      }));
    }
  };

  const handleOfferFlowers = () => {
    setPushpaCounts((prev) => ({
      ...prev,
      [activeShrine.id]: (prev[activeShrine.id] || 120) + 1,
    }));
    setPetalBurstKey((prev) => prev + 1);
    setShowPetals(true);
    setTimeout(() => {
      setShowPetals(false);
    }, 2400);
  };

  const handleRingBell = () => {
    playTempleBellChime();
    setBellRinging(true);
    setTimeout(() => {
      setBellRinging(false);
    }, 1800);
  };

  const handleSankalpaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!devoteeName.trim()) return;

    const newEntry: SankalpaEntry = {
      id: `sk-${Date.now()}`,
      name: devoteeName.trim(),
      gotra: devoteeGotra.trim() || '—',
      prayer:
        devoteePrayer.trim() ||
        (lang === 'en'
          ? 'Offered with reverence for peace and well-being.'
          : 'शांति एवं लोककल्याण की कामना के साथ श्रद्धापूर्वक समर्पित।'),
      shrineName: activeShrine.name[lang],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' IST',
    };

    setRecentSankalpas((prev) => [newEntry, ...prev.slice(0, 3)]);
    setSankalpaSaved(true);
    setDevoteeName('');
    setDevoteeGotra('');
    setDevoteePrayer('');
    setTimeout(() => {
      setSankalpaSaved(false);
    }, 4000);
  };

  return (
    <section
      id="virtual-darshan"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 bg-chandan-surface border-y border-[#D6C2A3]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <SacredLotusDivider symbol="om" className="mb-8 sm:mb-10" />

        {/* Editorial Chapter Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <p className="text-xs uppercase tracking-widest font-medium text-[#9A3412] mb-2">
            {copy.kicker}
          </p>
          <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight [text-wrap:balance]">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
            {copy.intro}
          </p>
        </div>

        {/* Interactive Sanctum Switcher Tabs */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-300">
          <div className="w-full sm:w-auto min-w-0">
            <span className="text-xs uppercase tracking-widest text-stone-500 block mb-2">
              {copy.selectSanctum}
            </span>
            <div className="flex sm:inline-flex items-center gap-1.5 p-1.5 bg-[#EBE6DF] rounded-lg border border-stone-300/80 overflow-x-auto max-w-full">
              {SHRINES.map((shrine) => {
                const isSelected = shrine.id === activeShrine.id;
                return (
                  <button
                    key={shrine.id}
                    type="button"
                    onClick={() => onSelectShrine(shrine.id)}
                    className={`px-3.5 sm:px-4 py-2.5 sm:py-2 min-h-[42px] sm:min-h-0 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C1917] text-[#FBF9F5] shadow-xs'
                        : 'text-[#44403C] hover:text-[#1C1917] hover:bg-stone-200/60'
                    }`}
                  >
                    {shrine.index}. {shrine.name[lang].split('—')[0].trim()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Unboxed Tabular Devotional Metrics */}
          <div className="flex items-center gap-4 text-xs text-stone-600 font-mono-tabular">
            <span>
              {copy.diyaCountLabel}:{' '}
              <strong className="text-[#9A3412] font-semibold">
                {diyaCounts[activeShrine.id]}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {copy.pushpaCountLabel}:{' '}
              <strong className="text-[#78350F] font-semibold">
                {pushpaCounts[activeShrine.id]}
              </strong>
            </span>
          </div>
        </div>

        {/* Main 2-Column Museum / Sanctum Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Columns: Framed Sanctum Altarpiece with Live Lamp & Floral Overlay */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#1C1917] text-[#FBF9F5] rounded-2xl overflow-hidden border-2 border-[#B45309]/45 relative">
            <div className="relative aspect-[4/5] sm:aspect-[10/11] max-h-[620px] w-full overflow-hidden bg-[#141210]">
              <ResilientImage
                src={activeShrine.image}
                alt={activeShrine.name[lang]}
                fallbackTitle={activeShrine.name[lang]}
                fallbackSubtitle={activeShrine.subtitle[lang]}
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  activeShrine.imagePosition || 'object-center'
                }`}
                containerClassName="w-full h-full relative"
              />

              {/* Measured bottom contrast scrim for lamp and caption legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

              {/* Animated Floral Pushpanjali Petals Overlay */}
              {showPetals && (
                <div
                  key={petalBurstKey}
                  className="absolute inset-0 pointer-events-none overflow-hidden"
                  aria-hidden="true"
                >
                  {[12, 24, 38, 52, 66, 78, 88].map((leftPct, i) => (
                    <div
                      key={i}
                      style={{
                        left: `${leftPct}%`,
                        animationDelay: `${i * 90}ms`,
                      }}
                      className="absolute top-4 animate-petal flex flex-col items-center"
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full shadow-sm ${
                          i % 2 === 0
                            ? 'bg-amber-400 border border-amber-200'
                            : 'bg-orange-600 border border-orange-300'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Sanctum Bell Resonance Banner */}
              {bellRinging && (
                <div className="absolute top-4 left-4 right-4 flex items-center justify-center pointer-events-none">
                  <div className="bg-black/80 text-amber-200 border border-amber-500/40 px-4 py-2 rounded-md text-xs tracking-wide flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-amber-400" />
                    <span>{copy.bellStatus}</span>
                  </div>
                </div>
              )}

              {/* Bottom Altar Bar with Glowing Brass Diya Visualization */}
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex items-end justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs uppercase tracking-widest text-amber-300/90 font-mono-tabular truncate">
                    {activeShrine.sanctumNote[lang]}
                  </p>
                  <h3 className="font-serif-display text-xl sm:text-3xl font-semibold text-white mt-0.5 sm:mt-1 leading-tight">
                    {activeShrine.name[lang]}
                  </h3>
                </div>

                {/* Brass Deepam Lamp Indicator */}
                <button
                  type="button"
                  onClick={handleKindleDiya}
                  title={copy.actionDiya}
                  className="flex flex-col items-center group cursor-pointer shrink-0"
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all ${
                      isDiyaLit
                        ? 'bg-amber-500/25 border-amber-400 text-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.55)]'
                        : 'bg-stone-800/80 border-stone-600 text-stone-400 hover:text-amber-200'
                    }`}
                  >
                    <Flame
                      className={`w-6 h-6 ${
                        isDiyaLit ? 'text-amber-400 fill-amber-400 animate-flame' : ''
                      }`}
                    />
                  </div>
                  <span className="text-[11px] text-amber-200/90 mt-1.5 font-medium whitespace-nowrap">
                    {isDiyaLit ? copy.actionDiyaActive : copy.actionDiya}
                  </span>
                </button>
              </div>
            </div>

            {/* Interactive Puja Action Controls Strip */}
            <div className="p-3.5 sm:p-5 bg-[#141210] border-t border-stone-800 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={handleKindleDiya}
                className="flex items-center justify-center gap-2 px-3 py-3 sm:py-2.5 min-h-[44px] rounded-lg text-xs font-medium bg-[#9A3412] hover:bg-[#7C2D12] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Flame className="w-4 h-4 shrink-0" />
                <span className="truncate">{copy.actionDiya}</span>
              </button>

              <button
                type="button"
                onClick={handleOfferFlowers}
                className="flex items-center justify-center gap-2 px-3 py-3 sm:py-2.5 min-h-[44px] rounded-lg text-xs font-medium bg-stone-800 hover:bg-stone-700 text-amber-200 border border-stone-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Flower2 className="w-4 h-4 shrink-0" />
                <span className="truncate">{copy.actionFlowers}</span>
              </button>

              <button
                type="button"
                onClick={handleRingBell}
                className="flex items-center justify-center gap-2 px-3 py-3 sm:py-2.5 min-h-[44px] rounded-lg text-xs font-medium bg-stone-800 hover:bg-stone-700 text-stone-100 border border-stone-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Bell className="w-4 h-4 shrink-0" />
                <span className="truncate">{copy.actionBell}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSankalpaForm((prev) => !prev)}
                className={`flex items-center justify-center gap-2 px-3 py-3 sm:py-2.5 min-h-[44px] rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showSankalpaForm
                    ? 'bg-amber-100 text-stone-900 border-amber-300'
                    : 'bg-stone-800 hover:bg-stone-700 text-stone-200 border-stone-700'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span className="truncate">{copy.actionSankalpa}</span>
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Dhyana Mantra, Archival Specs & Sanctum Prayer Register */}
          <div className="lg:col-span-5 flex flex-col justify-between temple-pothi-card rounded-xl p-6 sm:p-8">
            <PothiCornerOrnament position="tl" />
            <PothiCornerOrnament position="tr" />
            <PothiCornerOrnament position="bl" />
            <PothiCornerOrnament position="br" />
            <div>
              <div className="pb-5 border-b border-[#D6C2A3]/80">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#9A3412] font-medium">
                  <BrassDeepamIcon className="w-5 h-5 text-[#9A3412] shrink-0" />
                  <span>Dhyana Shloka & Presiding Mantra</span>
                </div>
                <p className="mt-3 font-serif-display text-xl sm:text-2xl text-[#1C1917] leading-relaxed font-medium">
                  {activeShrine.mantra.devanagari}
                </p>
                <p className="mt-2 text-xs italic text-stone-600 leading-relaxed">
                  {activeShrine.mantra.transliteration}
                </p>
                <p className="mt-3 text-sm text-[#44403C] leading-relaxed">
                  {activeShrine.mantra.meaning[lang]}
                </p>
              </div>

              {/* Conditional Prayer Sankalpa Entry Form OR Archival Sanctum Details */}
              {showSankalpaForm ? (
                <form onSubmit={handleSankalpaSubmit} className="mt-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif-display text-lg font-semibold text-[#1C1917]">
                      {copy.actionSankalpa}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setShowSankalpaForm(false)}
                      className="text-xs text-stone-500 hover:text-stone-800 underline cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    value={devoteeName}
                    onChange={(e) => setDevoteeName(e.target.value)}
                    placeholder={copy.sankalpaPlaceholderName}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412]"
                  />
                  <input
                    type="text"
                    value={devoteeGotra}
                    onChange={(e) => setDevoteeGotra(e.target.value)}
                    placeholder={copy.sankalpaPlaceholderGotra}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412]"
                  />
                  <textarea
                    rows={2}
                    value={devoteePrayer}
                    onChange={(e) => setDevoteePrayer(e.target.value)}
                    placeholder={copy.sankalpaPlaceholderPrayer}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 px-4 min-h-[44px] bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer"
                  >
                    {copy.sankalpaSubmit}
                  </button>
                </form>
              ) : (
                <div className="mt-5">
                  <p className="text-xs uppercase tracking-widest text-stone-500 mb-3">
                    Recent Sanctum Prayer Register (Sankalpa Patrika)
                  </p>
                  <div className="space-y-3">
                    {recentSankalpas.map((entry) => (
                      <div
                        key={entry.id}
                        className="pb-3 border-b border-stone-200/80 last:border-b-0"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 text-xs text-stone-500">
                          <span className="font-semibold text-[#1C1917]">
                            {entry.name}
                          </span>
                          <span className="font-mono-tabular">
                            {entry.gotra !== '—' ? `Gotra: ${entry.gotra} · ` : ''}
                            {entry.timestamp}
                          </span>
                        </div>
                        <p className="text-xs text-[#44403C] mt-1 leading-relaxed">
                          “{entry.prayer}”
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {sankalpaSaved && (
                <div className="mt-4 p-3 bg-emerald-950/5 border border-emerald-800/30 rounded-lg flex items-center gap-2 text-xs text-emerald-900">
                  <Check className="w-4 h-4 shrink-0 text-emerald-700" />
                  <span>{copy.sankalpaConfirmed}</span>
                </div>
              )}
            </div>

            {/* Bottom Quick Action to Open Sankalpa Register */}
            {!showSankalpaForm && (
              <div className="mt-6 pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
                <span>Aarti: {activeShrine.archivalSpecs.aartiTimes}</span>
                <button
                  type="button"
                  onClick={() => setShowSankalpaForm(true)}
                  className="py-1.5 font-medium text-[#9A3412] hover:underline cursor-pointer"
                >
                  + {copy.actionSankalpa}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
