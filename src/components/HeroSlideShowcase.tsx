import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { IMAGES, Language } from '../data/templeContent';

interface SlideItem {
  id: string;
  image: string;
  isLandscape?: boolean;
  imagePosition?: string;
  kicker: Record<Language, string>;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
}

const HERO_SLIDES: SlideItem[] = [
  {
    id: 'slide_bal_hanuman',
    image: IMAGES.balHanumanGarbhagriha,
    kicker: {
      en: 'RAKSHAKA BAL HANUMAN · GARBHAGRIHA DARSHAN',
      hi: 'रक्षक बाल हनुमान · गर्भगृह प्रत्यक्ष दर्शन',
      sa: 'रक्षकबालहनुमान् · गर्भगृहप्रत्यक्षदर्शनम्',
    },
    title: {
      en: 'Shree Bal Hanuman Mandir, IIT Indore',
      hi: 'श्री बाल हनुमान मन्दिर, आईआईटी इन्दौर',
      sa: 'श्रीबालहनुमन्मन्दिरम्, भा.प्रौ.सं. इन्दौरम्',
    },
    subtitle: {
      en: 'Daily vermilion shringar, Ram-naam paan leaf garland, and serene morning & evening aarti.',
      hi: 'नित्य सिन्दूर श्रृंगार, राम-नाम पान पत्र माला एवं प्रातः-सायं मंगल आरती।',
      sa: 'नित्यसिन्दूरशृङ्गारः, रामनाम-ताम्बूलपत्रमाला प्रातःसायम् आरार्तिक्यं च।',
    },
  },
  {
    id: 'slide_mandir_exterior',
    image: IMAGES.mandirExterior,
    kicker: {
      en: 'PURATAN & NUTAN MANDIR · NEAR SPORTS COMPLEX',
      hi: 'पुरातन एवं नूतन मन्दिर · क्रीड़ा संकुल के समीप',
      sa: 'पुरातन-नूतन-मन्दिरम् · क्रीडासङ्कुलसमीपे',
    },
    title: {
      en: 'Sacred Campus Grounds Open to All',
      hi: 'समस्त श्रद्धालुओं हेतु खुला पावन परिसर',
      sa: 'सर्वेभ्यो भक्तेभ्यः पावनं मन्दिरप्राङ्गणम्',
    },
    subtitle: {
      en: 'Nestled beneath tranquil shade trees near the IIT Indore Sports Complex in Simrol.',
      hi: 'सिमरोल स्थित आईआईटी इन्दौर क्रीड़ा संकुल के समीप शांत वृक्षों की छाया में स्थित।',
      sa: 'सिमरोलस्थ-भा.प्रौ.सं. इन्दौर-क्रीडासङ्कुलसमीपे शान्तवृक्षच्छायायां स्थितम्।',
    },
  },
  {
    id: 'slide_mahadeva',
    image: IMAGES.adhipatiMahadeva,
    kicker: {
      en: 'ADHIPATI MAHADEVA · SHIVALINGA SANCTUM',
      hi: 'अधिपति महादेव · शिवलिंग गर्भगृह',
      sa: 'अधिपतिमहादेवः · शिवलिङ्गगर्भगृहम्',
    },
    title: {
      en: 'Adhipati Mahadeva & Sacred Vilva Brksa',
      hi: 'अधिपति महादेव एवं पावन बिल्व वृक्ष',
      sa: 'अधिपतिमहादेवः पवित्रबिल्ववृक्षश्च',
    },
    subtitle: {
      en: 'Floral Om adornment, daily jalabhisheka, and ceremonial Mata Avahan beneath the Vilva tree.',
      hi: 'पुष्प निर्मित ॐ अलंकरण, नित्य जलाभिषेक एवं बिल्व वृक्ष के नीचे माता का आवाहन।',
      sa: 'पुष्पनिर्मित-ॐ-अलङ्करणम्, नित्यजलाभिषेकः बिल्ववृक्षमूले मातृ-आवाहनं च।',
    },
  },
  {
    id: 'slide_vyakaran_mandapam',
    image: IMAGES.vyakaranMandapam,
    kicker: {
      en: 'VYAKARAN MANDAPAM · EVERY FRIDAY 19:30 IST',
      hi: 'व्याकरण मण्डपम् · प्रत्येक शुक्रवार सायं 07:30',
      sa: 'व्याकरणमण्डपम् · प्रत्येकभृगुवासरे सायं ०७:३०',
    },
    title: {
      en: 'Weekly Friday Sundarkand Path & Satsang',
      hi: 'साप्ताहिक शुक्रवार सुन्दरकाण्ड पाठ एवं सत्संग',
      sa: 'साप्ताहिकः भृगुवासर-सुन्दरकाण्डपाठः सत्सङ्गश्च',
    },
    subtitle: {
      en: 'Students, faculty, and campus families gathering together for collective Ramcharitmanas recitation.',
      hi: 'विद्यार्थियों, प्राध्यापकों एवं परिसर परिवारों का सामूहिक श्री रामचरितमानस पाठ।',
      sa: 'छात्राणाम् आचार्याणां परिसरपरिवाराणां च सामूहिकः श्रीरामचरितमानसपाठः।',
    },
  },
  {
    id: 'slide_durga_pujo',
    image: IMAGES.durgaPujo,
    isLandscape: true,
    kicker: {
      en: 'SHARADIYA NAVARATRI · VYAKARAN MANDAPAM',
      hi: 'शारदीय नवरात्रि · व्याकरण मण्डपम्',
      sa: 'शारदीयनवरात्रिः · व्याकरणमण्डपम्',
    },
    title: {
      en: 'Sharadiya Durga Pujo & Mata Avahan',
      hi: 'शारदीय दुर्गा पूजो एवं माता आवाहन',
      sa: 'शारदीयदुर्गापूजा मातृ-आवाहनं च',
    },
    subtitle: {
      en: 'Traditional Bodhan at the Vilva Brksa followed by Pushpanjali, Sandhi Puja, and Dhunuchi Aarti.',
      hi: 'बिल्व वृक्ष पर पारम्परिक बोधन, पुष्पांजलि, सन्धि पूजा एवं धुनुची आरती।',
      sa: 'बिल्ववृक्षे पारम्परिकबोधनम्, पुष्पाञ्जलिः, सन्धिपूजा धुनुची-आरार्तिक्यं च।',
    },
  },
  {
    id: 'slide_ganesh_puja',
    image: IMAGES.ganeshPuja,
    kicker: {
      en: 'BHADRAPADA MAHOTSAV · VYAKARAN MANDAPAM',
      hi: 'भाद्रपद महोत्सव · व्याकरण मण्डपम्',
      sa: 'भाद्रपदमहोत्सवः · व्याकरणमण्डपम्',
    },
    title: {
      en: 'Campus Ganeshotsav & Vedic Sthapana',
      hi: 'परिसर गणेशोत्सव एवं वैदिक स्थापना',
      sa: 'परिसर-गणेशोत्सवः वैदिकस्थापना च',
    },
    subtitle: {
      en: 'Morning Atharvashirsha chanting, modak naivedya, and joyful evening campus aarti.',
      hi: 'प्रातः गणपति अथर्वशीर्ष पाठ, मोदक नैवेद्य एवं सायंकालीन सामूहिक आरती।',
      sa: 'प्रातः गणपत्यथर्वशीर्षपाठः, मोदकनैवेद्यं सायंकालीन-आरार्तिक्यं च।',
    },
  },
  {
    id: 'slide_kirtan',
    image: IMAGES.kirtanSamagam,
    isLandscape: true,
    kicker: {
      en: 'BHAKTI SANGAM · VYAKARAN MANDAPAM',
      hi: 'भक्ति संगम · व्याकरण मण्डपम्',
      sa: 'भक्तिसङ्गमः · व्याकरणमण्डपम्',
    },
    title: {
      en: 'Kirtan Samagam & Bhajan Sandhya',
      hi: 'कीर्तन समागम एवं भजन संध्या',
      sa: 'कीर्तनसमागमः भजनसन्ध्या च',
    },
    subtitle: {
      en: 'Devotional singing with harmonium, dholak, and kartal uniting the entire IIT Indore community.',
      hi: 'हारमोनियम, ढोलक एवं करताल के साथ सम्पूर्ण आईआईटी इन्दौर परिवार का भक्ति संगम।',
      sa: 'वाद्ययन्त्रैः सह सम्पूर्ण-भा.प्रौ.सं. इन्दौरपरिवारस्य भक्तिसङ्गमः।',
    },
  },
];

interface HeroSlideShowcaseProps {
  lang: Language;
}

export const HeroSlideShowcase: React.FC<HeroSlideShowcaseProps> = ({ lang }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  return (
    <section
      aria-label={
        lang === 'en'
          ? 'Mandir Complex Photo Slideshow'
          : lang === 'hi'
          ? 'मन्दिर परिसर चित्र झलकियाँ'
          : 'मन्दिरपरिसर-चित्रप्रदर्शिनी'
      }
      className="pt-3 sm:pt-5 pb-3 bg-temple-jaali"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-2xl overflow-hidden border-2 border-[#C8AD82] bg-[#141210] shadow-sm"
        >
          {/* Sacred Kumkum-Swarna Top Accent Hairline */}
          <div className="temple-gold-rule relative z-30" />
          {/* Auto-Moving Horizontal Slide Track */}
          <div
            className="flex transition-transform duration-700 ease-out will-change-transform"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                aria-hidden={idx !== activeIndex}
                className="relative w-full shrink-0 h-[340px] sm:h-[430px] lg:h-[500px] overflow-hidden bg-[#141210]"
              >
                {/* Ambient blurred backdrop so portrait sanctum photos never look cramped or clipped */}
                <img
                  src={slide.image}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-40 pointer-events-none select-none"
                />

                {/* Primary Sharp Real Temple Photograph */}
                <img
                  src={slide.image}
                  alt={slide.title[lang]}
                  referrerPolicy="no-referrer"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={
                    slide.isLandscape
                      ? 'relative z-10 w-full h-full object-cover object-center'
                      : 'relative z-10 h-full w-auto max-w-full mx-auto object-contain'
                  }
                />

                {/* Measured Bottom Contrast Scrim */}
                <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/88 via-black/30 to-black/15 pointer-events-none" />

                {/* Slide Caption Overlay */}
                <div className="absolute bottom-0 inset-x-0 z-30 p-4 sm:p-7 lg:p-8 pr-4 sm:pr-44">
                  <p className="text-[11px] sm:text-xs font-mono-tabular uppercase tracking-widest text-amber-300 font-medium">
                    {String(idx + 1).padStart(2, '0')} /{' '}
                    {String(totalSlides).padStart(2, '0')} · {slide.kicker[lang]}
                  </p>
                  <h2 className="font-serif-display text-xl sm:text-3xl lg:text-4xl font-semibold text-white mt-1 leading-tight [text-wrap:balance]">
                    {slide.title[lang]}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-200 max-w-2xl leading-relaxed line-clamp-2">
                    {slide.subtitle[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Left / Right Navigation Arrows (44px mobile touch targets) */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Top-Right Pause/Play Toggle + Bottom-Right Slide Selector Indicators */}
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
            title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 min-w-[40px] min-h-[40px] px-2.5 rounded-lg bg-black/55 hover:bg-black/80 text-stone-100 border border-white/20 inline-flex items-center justify-center gap-1.5 text-[11px] font-medium backdrop-blur-xs transition-colors cursor-pointer"
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Pause className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">
              {isPaused
                ? lang === 'en'
                  ? 'Play'
                  : lang === 'hi'
                  ? 'चलाएँ'
                  : 'चालयत'
                : lang === 'en'
                ? 'Pause'
                : lang === 'hi'
                ? 'रोकें'
                : 'विरामः'}
            </span>
          </button>

          {/* Interactive Slide Progress Segment Controls */}
          <div
            role="tablist"
            aria-label="Select slide"
            className="hidden sm:flex items-center gap-1.5 absolute bottom-7 right-7 z-30"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${idx + 1}: ${slide.title[lang]}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    isActive
                      ? 'w-7 bg-amber-400'
                      : 'w-2 bg-white/45 hover:bg-white/80'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Mobile Interactive Slide Progress Bar Below Image */}
        <div
          role="tablist"
          aria-label="Select slide"
          className="flex sm:hidden items-center justify-center gap-2 mt-3"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${idx + 1}: ${slide.title[lang]}`}
                onClick={() => setActiveIndex(idx)}
                className="py-2 px-0.5 cursor-pointer"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all ${
                    isActive ? 'w-7 bg-[#9A3412]' : 'w-2 bg-stone-300'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
