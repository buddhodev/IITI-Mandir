import React, { useState, useEffect } from 'react';
import { CheckCircle2, HeartHandshake } from 'lucide-react';
import { Language, SEVA_TIERS, SevaTier, UI_COPY } from '../data/templeContent';
import {
  KalashaIcon,
  PothiCornerOrnament,
  SacredLotusDivider,
} from './SanskritiMotifs';

interface DonationPortalProps {
  lang: Language;
  preselectedTierId?: string | null;
}

interface CompletedReceipt {
  referenceId: string;
  tierTitle: string;
  amount: number;
  devoteeName: string;
  gotra: string;
  affiliation: string;
  sankalpaDate: string;
  note: string;
  timestamp: string;
}

export const DonationPortalSection: React.FC<DonationPortalProps> = ({
  lang,
  preselectedTierId,
}) => {
  const copy = UI_COPY[lang].donationSection;

  const [selectedTierId, setSelectedTierId] = useState<string>(
    preselectedTierId || SEVA_TIERS[0].id
  );
  const [customAmount, setCustomAmount] = useState<string>('');
  const [devoteeName, setDevoteeName] = useState<string>('');
  const [gotra, setGotra] = useState<string>('');
  const [affiliation, setAffiliation] = useState<string>('student');
  const [sankalpaDate, setSankalpaDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [prayerNote, setPrayerNote] = useState<string>('');
  const [receipt, setReceipt] = useState<CompletedReceipt | null>(null);

  useEffect(() => {
    if (preselectedTierId) {
      setSelectedTierId(preselectedTierId);
      setCustomAmount('');
      setReceipt(null);
    }
  }, [preselectedTierId]);

  const activeTier: SevaTier =
    SEVA_TIERS.find((t) => t.id === selectedTierId) || SEVA_TIERS[0];

  const finalAmount =
    customAmount.trim() !== '' && Number(customAmount) > 0
      ? Number(customAmount)
      : activeTier.amount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!devoteeName.trim()) return;

    const refNum = `IITI-MANDIR-${new Date().getFullYear()}-${Math.floor(
      10000 + Math.random() * 90000
    )}`;

    const affiliationLabels: Record<string, string> = {
      student: copy.roleStudent,
      faculty: copy.roleFaculty,
      alumni: copy.roleAlumni,
      visitor: copy.roleVisitor,
    };

    setReceipt({
      referenceId: refNum,
      tierTitle: activeTier.title[lang],
      amount: finalAmount,
      devoteeName: devoteeName.trim(),
      gotra: gotra.trim() || '—',
      affiliation: affiliationLabels[affiliation] || copy.roleVisitor,
      sankalpaDate,
      note: prayerNote.trim() || activeTier.subtitle[lang],
      timestamp: new Date().toLocaleString(),
    });
  };

  return (
    <section
      id="seva-donation"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 bg-chandan-surface border-t border-[#D6C2A3]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <SacredLotusDivider symbol="kalasha" className="mb-8 sm:mb-10" />

        <div className="max-w-3xl mb-10 sm:mb-12">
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

        {receipt ? (
          /* Official Seva Sankalpa Patra Receipt Card — Authentic Pothi Patra Styling */
          <div className="max-w-2xl mx-auto temple-pothi-card rounded-xl p-6 sm:p-9 shadow-sm">
            <PothiCornerOrnament position="tl" />
            <PothiCornerOrnament position="tr" />
            <PothiCornerOrnament position="bl" />
            <PothiCornerOrnament position="br" />
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 pb-5 sm:pb-6 border-b border-[#D6C2A3]">
              <div>
                <div className="flex items-center gap-2 text-emerald-800 text-xs font-semibold uppercase tracking-widest mb-1">
                  <KalashaIcon className="w-5 h-5 text-[#9A3412] shrink-0" />
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Sankalpa Recorded</span>
                </div>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  {copy.receiptTitle}
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  {copy.receiptSubtitle}
                </p>
              </div>
              <div className="sm:text-right font-mono-tabular">
                <span className="text-[11px] uppercase tracking-wider text-stone-500 block">
                  {copy.receiptIdLabel}
                </span>
                <span className="text-xs font-semibold text-[#9A3412]">
                  {receipt.referenceId}
                </span>
              </div>
            </div>

            <dl className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm border-b border-stone-200">
              <div>
                <dt className="text-xs text-stone-500 uppercase tracking-wider">
                  {copy.devoteeNameLabel.replace('2. ', '').replace('२. ', '')}
                </dt>
                <dd className="font-semibold text-[#1C1917] mt-0.5">
                  {receipt.devoteeName}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500 uppercase tracking-wider">
                  {copy.gotraLabel} · {copy.campusRoleLabel}
                </dt>
                <dd className="text-[#44403C] mt-0.5">
                  {receipt.gotra} · {receipt.affiliation}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500 uppercase tracking-wider">
                  Seva Sankalpa
                </dt>
                <dd className="font-semibold text-[#9A3412] mt-0.5">
                  {receipt.tierTitle}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500 uppercase tracking-wider">
                  Sankalpa Dakshina & Date
                </dt>
                <dd className="font-mono-tabular font-semibold text-[#1C1917] mt-0.5">
                  ₹{receipt.amount.toLocaleString('en-IN')} · {receipt.sankalpaDate}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-stone-500 uppercase tracking-wider">
                  {copy.prayerNoteLabel}
                </dt>
                <dd className="text-[#44403C] mt-0.5 italic">
                  “{receipt.note}”
                </dd>
              </div>
            </dl>

            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-stone-500 font-serif-display italic">
                “धर्मो रक्षति रक्षितः” — Presented at the IIT Indore Mandir Complex Sanctum
              </p>
              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  setDevoteeName('');
                  setPrayerNote('');
                }}
                className="px-4 py-2 bg-[#1C1917] hover:bg-stone-800 text-[#FBF9F5] text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.receiptNewBtn}
              </button>
            </div>
          </div>
        ) : (
          /* Two-Column Seva Tier Selector & Devotee Sankalpa Form */
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left 7 Columns: Seva Tier Selection Cards */}
            <div className="lg:col-span-7 space-y-4">
              <label className="block text-xs uppercase tracking-widest font-semibold text-stone-700 mb-3">
                {copy.selectSevaLabel}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SEVA_TIERS.map((tier) => {
                  const isSelected =
                    selectedTierId === tier.id && customAmount.trim() === '';
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => {
                        setSelectedTierId(tier.id);
                        setCustomAmount('');
                      }}
                      className={`text-left p-5 rounded-xl border transition-all flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-[#FBF9F5] border-[#9A3412] ring-1 ring-[#9A3412]'
                          : 'bg-[#FBF9F5]/70 border-stone-300 hover:border-stone-400'
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-mono-tabular text-xl font-bold text-[#9A3412]">
                            ₹{tier.amount.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] uppercase tracking-wider text-stone-500">
                            {tier.category.replace('_', ' ')}
                          </span>
                        </div>
                        <h3 className="font-serif-display text-lg font-semibold text-[#1C1917] mt-2 leading-snug">
                          {tier.title[lang]}
                        </h3>
                        <p className="text-xs text-[#57534E] mt-1.5 leading-relaxed">
                          {tier.subtitle[lang]}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-stone-200/80 text-[11px] text-stone-600">
                        {tier.impact[lang]}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Optional Custom Dakshina Input */}
              <div className="pt-2">
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  {copy.customAmountLabel}
                </label>
                <div className="relative sm:max-w-xs">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 font-mono-tabular text-sm">
                    ₹
                  </span>
                  <input
                    type="number"
                    min={51}
                    step={1}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="e.g. 251, 1500, 11000"
                    className="w-full pl-8 pr-4 py-2.5 text-base sm:text-sm font-mono-tabular bg-[#FBF9F5] border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412]"
                  />
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Devotee Sankalpa Details & Submission */}
            <div className="lg:col-span-5 temple-pothi-card rounded-xl p-6 sm:p-8 space-y-4">
              <PothiCornerOrnament position="tl" />
              <PothiCornerOrnament position="tr" />
              <PothiCornerOrnament position="bl" />
              <PothiCornerOrnament position="br" />
              <div className="pb-4 border-b border-[#D6C2A3]/80 flex items-center justify-between gap-3">
                <div className="min-w-0 flex items-center gap-2.5">
                  <KalashaIcon className="w-6 h-6 text-[#9A3412] shrink-0" />
                  <div className="min-w-0">
                    <span className="text-xs text-stone-500 block">
                      Selected Seva Sankalpa
                    </span>
                    <h4 className="font-serif-display text-lg font-semibold text-[#1C1917] leading-snug">
                      {activeTier.title[lang]}
                    </h4>
                  </div>
                </div>
                <span className="font-mono-tabular text-xl sm:text-2xl font-bold text-[#9A3412] shrink-0">
                  ₹{finalAmount.toLocaleString('en-IN')}
                </span>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {copy.devoteeNameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={devoteeName}
                  onChange={(e) => setDevoteeName(e.target.value)}
                  placeholder={copy.devoteeNamePlaceholder}
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {copy.gotraLabel}
                  </label>
                  <input
                    type="text"
                    value={gotra}
                    onChange={(e) => setGotra(e.target.value)}
                    placeholder={copy.gotraPlaceholder}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {copy.sankalpaDateLabel}
                  </label>
                  <input
                    type="date"
                    value={sankalpaDate}
                    onChange={(e) => setSankalpaDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm font-mono-tabular bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  {copy.campusRoleLabel}
                </label>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#EBE6DF] rounded-lg">
                  {[
                    { id: 'student', label: copy.roleStudent },
                    { id: 'faculty', label: copy.roleFaculty },
                    { id: 'alumni', label: copy.roleAlumni },
                    { id: 'visitor', label: copy.roleVisitor },
                  ].map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setAffiliation(role.id)}
                      className={`px-2.5 py-2.5 sm:py-1.5 min-h-[42px] sm:min-h-0 text-xs font-medium rounded-md transition-colors truncate cursor-pointer ${
                        affiliation === role.id
                          ? 'bg-[#1C1917] text-[#FBF9F5]'
                          : 'text-[#44403C] hover:text-[#1C1917]'
                      }`}
                    >
                      {role.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {copy.prayerNoteLabel}
                </label>
                <textarea
                  rows={2}
                  value={prayerNote}
                  onChange={(e) => setPrayerNote(e.target.value)}
                  placeholder={copy.prayerNotePlaceholder}
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-[#9A3412]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 sm:py-3 px-5 min-h-[48px] bg-[#9A3412] hover:bg-[#7C2D12] text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <HeartHandshake className="w-4 h-4 shrink-0" />
                <span>{copy.submitBtn}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
