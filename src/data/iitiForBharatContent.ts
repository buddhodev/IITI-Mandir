import { Language } from './templeContent';

export type TrilingualText = Record<Language, string>;

export const IITI_FOR_BHARAT_ASSETS = {
  logo: '/assets/aistudio/image_8d53e47f.png',
  vscEmblem: '/assets/vsc/vsc_emblem.jpg',
  vscDiscussionSession: '/assets/vsc/vsc_discussion_session.jpg',
  whatsappGroupUrl: 'https://chat.whatsapp.com/GXfYJ1d5EQW3vsgEhywmOv',
  coordinatorPhone: '+91 891 945 4054',
  coordinatorPhoneHref: 'tel:+918919454054',
  coordinatorName: 'Udayasri',
};

export interface VscObjective {
  index: string;
  title: TrilingualText;
  description: TrilingualText;
}

export interface VscValue {
  index: string;
  text: TrilingualText;
}

export interface VscTeamMember {
  id: string;
  role: TrilingualText;
  name: string;
  affiliation: string;
  highlight?: boolean;
}

export interface SanskritGenreItem {
  category: TrilingualText;
  texts: string;
  domain: TrilingualText;
}

export interface VscEventItem {
  id: string;
  cadence: TrilingualText;
  title: TrilingualText;
  timing: TrilingualText;
  venue: TrilingualText;
  description: TrilingualText;
  highlights: TrilingualText;
  featured?: boolean;
}

export const VSC_OBJECTIVES: VscObjective[] = [
  {
    index: '01',
    title: {
      en: 'Rediscover Civilizational Wisdom',
      hi: 'भारतीय सभ्यतागत ज्ञान की पुनः खोज',
      sa: 'भारतीय-सभ्यताज्ञानस्य पुनः अन्वेषणम्',
    },
    description: {
      en: 'Rediscover India’s civilizational wisdom through the lens of Swami Vivekananda and Indian Knowledge Systems (IKS).',
      hi: 'स्वामी विवेकानन्द एवं भारतीय ज्ञान परम्परा (IKS) की दृष्टि से भारत के सभ्यतागत ज्ञान को पुनः समझना।',
      sa: 'स्वामिविवेकानन्दस्य भारतीयज्ञानपरम्परायाश्च दृष्ट्या भारतस्य सभ्यताज्ञानस्य अन्वेषणम्।',
    },
  },
  {
    index: '02',
    title: {
      en: 'Critical Thinking & Dialogue',
      hi: 'तार्किक चिन्तन, संवाद एवं विमर्श',
      sa: 'विमर्शः तार्किकचिन्तनं संवादश्च',
    },
    description: {
      en: 'Encourage critical thinking, debate, and reflection on Indian philosophy, culture, and identity.',
      hi: 'भारतीय दर्शन, संस्कृति एवं अस्मिता पर गहन चिन्तन, स्वस्थ संवाद तथा बौद्धिक विमर्श को प्रोत्साहित करना।',
      sa: 'भारतीयदर्शने संस्कृतौ अस्मितायां च चिन्तनं वादविवादं विमर्शं च प्रोत्साहयितुम्।',
    },
  },
  {
    index: '03',
    title: {
      en: 'Ethical & Compassionate Leadership',
      hi: 'नैतिक, साहसी एवं करुणामय नेतृत्व',
      sa: 'नैतिकं साहसिकं करुणामयं नेतृत्वम्',
    },
    description: {
      en: 'Inspire leadership rooted in ethics, courage, and compassion for contemporary academic and civic life.',
      hi: 'नैतिकता, निर्भीकता एवं करुणा में निहित युवा नेतृत्व का निर्माण करना।',
      sa: 'नीतौ निर्भीकतायां करुणायां च प्रतिष्ठितं नेतृत्वं प्रेरयितुम्।',
    },
  },
  {
    index: '04',
    title: {
      en: 'Self & National Development',
      hi: 'आत्मविकास से राष्ट्रविकास',
      sa: 'आत्मविकासात् राष्ट्रविकासः',
    },
    description: {
      en: 'Build a vibrant campus community of youth committed to self-development and national development.',
      hi: 'आत्मनिर्माण एवं राष्ट्रनिर्माण के प्रति समर्पित विद्यार्थियों का सशक्त समुदाय निर्मित करना।',
      sa: 'आत्मनिर्माणाय राष्ट्रनिर्माणाय च समर्पितं युवासमुदायं निर्मातुम्।',
    },
  },
  {
    index: '05',
    title: {
      en: 'Tradition Meets Modern Science',
      hi: 'परम्परा एवं आधुनिक विज्ञान का सेतु',
      sa: 'परम्परायाः आधुनिकविज्ञानस्य च सेतुः',
    },
    description: {
      en: 'Connect timeless tradition with modern challenges in science, society, sustainability, and education.',
      hi: 'विज्ञान, समाज, सतत विकास एवं शिक्षा की समकालीन चुनौतियों को शाश्वत भारतीय परम्परा से जोड़ना।',
      sa: 'विज्ञाने समाजे धारणीयतायां शिक्षायां च आधुनिकसमस्याभिः सह शाश्वतपरम्परायाः संयोगः।',
    },
  },
];

export const VSC_VALUES: VscValue[] = [
  {
    index: 'I',
    text: {
      en: 'Faith in the potential of every individual',
      hi: 'प्रत्येक व्यक्ति की अनन्त सम्भावना में श्रद्धा',
      sa: 'प्रत्येकजनस्य अनन्तसामर्थ्ये श्रद्धा',
    },
  },
  {
    index: 'II',
    text: {
      en: 'Pursuit of knowledge with humility and courage',
      hi: 'विनम्रता एवं साहस के साथ ज्ञान की साधना',
      sa: 'विनयेन साहसेन च ज्ञानसाधना',
    },
  },
  {
    index: 'III',
    text: {
      en: 'Unity in diversity and respect for all traditions',
      hi: 'विविधता में एकता तथा समस्त परम्पराओं का सम्मान',
      sa: 'विविधतायाम् एकता सर्वपरम्पराणां सम्मानश्च',
    },
  },
  {
    index: 'IV',
    text: {
      en: 'Service as the highest form of spirituality',
      hi: 'सेवा ही सर्वोच्च आध्यात्मिक साधना',
      sa: 'सेवा एव परमः अध्यात्मयोगः',
    },
  },
  {
    index: 'V',
    text: {
      en: 'Strength, fearlessness, and character-building',
      hi: 'शक्ति, निर्भीकता एवं चरित्र-निर्माण',
      sa: 'शक्तिः अभयं चरित्रनिर्माणं च',
    },
  },
  {
    index: 'VI',
    text: {
      en: 'A commitment to India’s cultural and intellectual resurgence',
      hi: 'भारत के सांस्कृतिक एवं बौद्धिक पुनर्जागरण का संकल्प',
      sa: 'भारतस्य सांस्कृतिक-बौद्धिकपुनर्जागरणाय सङ्कल्पः',
    },
  },
];

export const VSC_TEAM: VscTeamMember[] = [
  {
    id: 'faculty_advisor',
    role: {
      en: 'Faculty Advisor',
      hi: 'संकाय परामर्शदाता (Faculty Advisor)',
      sa: 'आचार्य-परामर्शदाता',
    },
    name: 'Dr. Debayan Sarkar',
    affiliation: 'President Awardee & Associate Prof., Department of Chemistry',
    highlight: true,
  },
  {
    id: 'overall_coordinator',
    role: {
      en: 'Overall Student Co-ordinator',
      hi: 'प्रमुख छात्र समन्वयक',
      sa: 'प्रमुख-छात्रसमन्वयकः',
    },
    name: 'Udaysri',
    affiliation: 'B.Tech., Electrical Engineering',
  },
  {
    id: 'ug_rep',
    role: {
      en: 'UG Representative',
      hi: 'स्नातक (UG) प्रतिनिधि',
      sa: 'स्नातकप्रतिनिधिः',
    },
    name: 'Aiswarya Agarwal',
    affiliation: 'B.Tech., Chemical Engineering',
  },
  {
    id: 'pg_rep',
    role: {
      en: 'PG Representative',
      hi: 'परास्नातक (PG) प्रतिनिधि',
      sa: 'स्नातकोत्तरप्रतिनिधिः',
    },
    name: 'Nitish Kumar',
    affiliation: 'MS (Research), Mechanical Engineering',
  },
  {
    id: 'gymkhana_member',
    role: {
      en: 'Student Gymkhana Member',
      hi: 'छात्र जिमखाना सदस्य',
      sa: 'छात्रजिमखाना-सदस्यः',
    },
    name: 'Sai Abhilash Dash',
    affiliation: 'Head, Prakriti Club',
  },
  {
    id: 'general_coordinator',
    role: {
      en: 'General Co-ordinating Member',
      hi: 'सामान्य समन्वय सदस्य',
      sa: 'सामान्य-समन्वयसदस्यः',
    },
    name: 'Buddhodev Ghosh',
    affiliation: 'PhD, Centre for Rural Development and Technology (CRDT)',
  },
  {
    id: 'newsletter_coordinator',
    role: {
      en: 'Newsletter Co-ordinator',
      hi: 'समाचार-पत्रिका समन्वयक',
      sa: 'पत्रिकासमन्वयकः',
    },
    name: 'Bhim Sem',
    affiliation: 'PhD, Department of Physics',
  },
  {
    id: 'media_coordinator',
    role: {
      en: 'Media Co-ordinator',
      hi: 'मीडिया समन्वयक',
      sa: 'प्रसारमाध्यम-समन्वयकः',
    },
    name: 'Vikas Biradar',
    affiliation: 'B.Tech., Computer Science and Engineering',
  },
];

export const SANSKRIT_GENRES: SanskritGenreItem[] = [
  {
    category: {
      en: 'Architecture, Sciences & Engineering',
      hi: 'स्थापत्य, विज्ञान एवं अभियांत्रिकी',
      sa: 'स्थापत्यं विज्ञानम् अभियान्त्रिकी च',
    },
    texts: 'Vastushastra · Yantra Vidya · Rasaratnakara',
    domain: {
      en: 'Civil & Architecture, Mechanical Engineering, and Chemical Sciences (Rasashastra)',
      hi: 'सिविल एवं स्थापत्य कला, यान्त्रिक अभियान्त्रिकी तथा रसायन विज्ञान',
      sa: 'वास्तुशास्त्रम्, यन्त्रविद्या (यान्त्रिकी), रसरत्नाकरः (रसायनविज्ञानम्)',
    },
  },
  {
    category: {
      en: 'Medicine & Health Sciences',
      hi: 'आयुर्विज्ञान एवं चिकित्सा शास्त्र',
      sa: 'आयुर्वेदः चिकित्साशास्त्रं च',
    },
    texts: 'Charakasamhita',
    domain: {
      en: 'Foundational treatise on holistic medicine, clinical diagnosis, and human physiology',
      hi: 'समग्र चिकित्सा, निदान एवं शरीर-विज्ञान का आधारभूत ग्रन्थ',
      sa: 'समग्रचिकित्सायाः निदानस्य शरीरविज्ञानस्य च मूलग्रन्थः',
    },
  },
  {
    category: {
      en: 'Polity, Economics & Jurisprudence',
      hi: 'राजनीति, अर्थशास्त्र एवं विधि-शास्त्र',
      sa: 'राजनीतिः अर्थशास्त्रं विधिशास्त्रं च',
    },
    texts: 'Arthashastra · Dharmashastra',
    domain: {
      en: 'Statecraft, governance, economic policy, civic ethics, and classical jurisprudence',
      hi: 'शासन-व्यवस्था, आर्थिक नीति, नागरिक नीतिशास्त्र एवं विधि-दर्शन',
      sa: 'राज्यव्यवस्था, अर्थनीतिः, नागरिकधर्मः न्यायशास्त्रं च',
    },
  },
  {
    category: {
      en: 'Art of Living & Purusharthas',
      hi: 'जीवन-कला एवं पुरुषार्थ-दर्शन',
      sa: 'जीवनकला पुरुषार्थदर्शनं च',
    },
    texts: 'Kamasutra',
    domain: {
      en: 'Classical treatise on aesthetic refinement and the balanced art of living acknowledging the four Purusharthas',
      hi: 'चतुर्विध पुरुषार्थों के सन्तुलन के साथ कलात्मक एवं परिष्कृत जीवन-शैली का शास्त्रीय ग्रन्थ',
      sa: 'चतुर्विधपुरुषार्थानां समन्वयेन परिष्कृतजीवनकलायाः शास्त्रीयग्रन्थः',
    },
  },
];

export const VSC_EVENTS: VscEventItem[] = [
  {
    id: 'weekly_friday_vsc',
    cadence: {
      en: 'WEEKLY SANGOSHTHI · EVERY FRIDAY',
      hi: 'साप्ताहिक संगोष्ठी · प्रत्येक शुक्रवार',
      sa: 'साप्ताहिकसङ्गोष्ठी · प्रत्येकभृगुवासरे',
    },
    title: {
      en: 'Vivekananda Study Circle — Weekly Friday Session',
      hi: 'विवेकानन्द अध्ययन मण्डल — साप्ताहिक शुक्रवार सत्र',
      sa: 'विवेकानन्दाध्ययनमण्डलम् — साप्ताहिकभृगुवासरसत्रम्',
    },
    timing: {
      en: 'Every Friday · 9:30 PM IST',
      hi: 'प्रत्येक शुक्रवार · रात्रि 9:30 बजे',
      sa: 'प्रत्येकभृगुवासरे · रात्रौ ९:३० वादने',
    },
    venue: {
      en: 'IIT Indore Mandir Complex (Right after Friday Sundarkand & Aarti)',
      hi: 'आईआईटी इन्दौर मन्दिर प्रांगण (शुक्रवार सुन्दरकाण्ड एवं आरती के उपरान्त)',
      sa: 'भा.प्रौ.सं. इन्दौर-मन्दिरप्राङ्गणम्',
    },
    description: {
      en: 'An interactive campus circle of reflection, readings from Swami Vivekananda’s Complete Works, Indian Knowledge Systems (IKS) dialogues, and youth leadership conversations in the serene ambience of the campus Mandir.',
      hi: 'मन्दिर के पावन वातावरण में स्वामी विवेकानन्द के साहित्य का पठन, भारतीय ज्ञान परम्परा (IKS) पर संवाद तथा युवा चरित्र-निर्माण विषयक खुली चर्चा।',
      sa: 'मन्दिरस्य पावने वातावरणे स्वामिविवेकानन्दसाहित्यस्य पठनं, भारतीयज्ञानपरम्परायां संवादः, युवानेतृत्वविमर्शश्च।',
    },
    highlights: {
      en: 'Endorsed by CISKS & Ramakrishna Mission Indore · Open to all UG, PG, PhD students & faculty',
      hi: 'CISKS एवं रामकृष्ण मिशन इन्दौर द्वारा समर्थित · समस्त विद्यार्थियों एवं संकाय हेतु खुला मंच',
      sa: 'CISKS तथा रामकृष्णमिशन-इन्दौरद्वारा समर्थितम् · सर्वेषां कृते मुक्तम्',
    },
    featured: true,
  },
  {
    id: 'movie_screening',
    cadence: {
      en: 'CULTURAL DIALOGUE · CAMPUS SCREENING',
      hi: 'सांस्कृतिक संवाद · चलचित्र प्रदर्शन',
      sa: 'सांस्कृतिकसंवादः · चलच्चित्रप्रदर्शनम्',
    },
    title: {
      en: 'IITIVSC Movie Screening & Post-Film Reflection (OMG 2)',
      hi: 'IITIVSC चलचित्र प्रदर्शन एवं संवाद (OMG 2)',
      sa: 'IITIVSC चलच्चित्रप्रदर्शनं विमर्शश्च (OMG 2)',
    },
    timing: {
      en: 'Announced via VSC WhatsApp Community',
      hi: 'विवेकानन्द अध्ययन मण्डल व्हाट्सऐप समूह पर घोषित',
      sa: 'VSC व्हाट्सऐपसमूहे सूचितम्',
    },
    venue: {
      en: 'IIT Indore Campus Screening Hall',
      hi: 'आईआईटी इन्दौर परिसर सभागार',
      sa: 'भा.प्रौ.सं. इन्दौर-सभागारः',
    },
    description: {
      en: 'Curated cinema evenings organized by Vivekananda Youth Club & IITIVSC, pairing thought-provoking contemporary films like OMG 2 with open student discussion on Indian values, modern education, and social responsibility.',
      hi: 'विवेकानन्द युवा क्लब एवं IITIVSC द्वारा आयोजित विचारोत्तेजक चलचित्र प्रदर्शन एवं भारतीय मूल्यों, आधुनिक शिक्षा व सामाजिक उत्तरदायित्व पर छात्र संवाद।',
      sa: 'विवेकानन्दयुवामण्डलेन आयोजितं चलच्चित्रप्रदर्शनं भारतीयमूल्येषु आधुनिकशिक्षायां च छात्रसंवादश्च।',
    },
    highlights: {
      en: 'Vivekananda Youth Club · IIT Indore · Followed by guided Q&A',
      hi: 'विवेकानन्द युवा क्लब · आईआईटी इन्दौर · उपरान्त खुला प्रश्नोत्तर संवाद',
      sa: 'विवेकानन्दयुवामण्डलम् · भा.प्रौ.सं. इन्दौरम्',
    },
  },
];

export interface IitiForBharatCopy {
  backToMandir: string;
  umbrellaKicker: string;
  umbrellaTitle: string;
  umbrellaSubtitle: string;
  umbrellaMission: string;
  vscKicker: string;
  vscTitle: string;
  vscEndorsement: string;
  vscScheduleLabel: string;
  vscScheduleValue: string;
  vscVenueValue: string;
  whatsappBtn: string;
  rsvpBtn: string;
  rsvpDoneMsg: string;
  tabs: {
    purpose: string;
    newsletter: string;
    events: string;
    team: string;
  };
  purposeHeading: string;
  purposeParagraphs: string[];
  achieveHeading: string;
  discussionPhotoCaption: string;
  newsletterKicker: string;
  newsletterTitle: string;
  newsletterByline: string;
  newsletterSanskritTitle: string;
  newsletterSanskritBody: string;
  newsletterSciTitle: string;
  newsletterSciQuote: string;
  newsletterSciAttribution: string;
  newsletterFactsTitle: string;
  newsletterFactsBody: string;
  newsletterGenresTitle: string;
  eventsHeading: string;
  eventsIntro: string;
  contactLabel: string;
  valuesHeading: string;
  teamHeading: string;
  teamSubheading: string;
  vivekanandaQuote: string;
  vivekanandaQuoteAuthor: string;
}

export const IITI_FOR_BHARAT_COPY: Record<Language, IitiForBharatCopy> = {
  en: {
    backToMandir: 'Return to Mandir Portal',
    umbrellaKicker: 'CAMPUS CULTURAL & CIVILIZATIONAL INITIATIVE · IIT INDORE',
    umbrellaTitle: 'IITI for Bhārat',
    umbrellaSubtitle:
      'Rooted in Indian Knowledge Systems, National Awakening & Man-Making Education',
    umbrellaMission:
      'IITI for Bhārat brings together students, researchers, and faculty at IIT Indore to celebrate India’s timeless civilizational heritage, foster disciplined intellectual inquiry, and nurture character-driven service to society.',
    vscKicker: 'FLAGSHIP INITIATIVE UNDER IITI FOR BHĀRAT',
    vscTitle: 'Vivekananda Study Circle',
    vscEndorsement:
      'Endorsed by CISKS (Centre for Indian Scientific Knowledge Systems) & RKM Indore (Ramakrishna Mission Indore)',
    vscScheduleLabel: 'Weekly Study Circle',
    vscScheduleValue: 'Every Friday · 9:30 PM',
    vscVenueValue: 'At IIT Indore Mandir Complex',
    whatsappBtn: 'Join VSC WhatsApp Group',
    rsvpBtn: 'Join This Friday’s 9:30 PM Session at Mandir',
    rsvpDoneMsg:
      'Attendance noted for Friday 9:30 PM at the Mandir. See you at the circle!',
    tabs: {
      purpose: 'Purpose & Vision',
      newsletter: 'Newsletter',
      events: 'Events & Schedule',
      team: 'Values & Team',
    },
    purposeHeading: 'Our Purpose & Mission',
    purposeParagraphs: [
      'The IIT Indore Vivekananda Study Circle is a space for reflection, dialogue, and action inspired by the life and vision of Swami Vivekananda.',
      'We do not study Vivekananda merely as a historical figure, but as an idea—a timeless embodiment of India’s spiritual strength, intellectual depth, cultural confidence, and social responsibility.',
      'Our mission is to explore how Vivekananda’s message of man-making education, national awakening, and service to humanity can guide young minds today—especially in the context of Indian Knowledge Systems (IKS) and contemporary leadership.',
    ],
    achieveHeading: 'What We Hope to Achieve',
    discussionPhotoCaption:
      'Fig. 1 — IIT Indore Vivekananda Study Circle evening dialogue session on campus (30 Jan 2026).',
    newsletterKicker: 'IITIVSC NEWSLETTER · EDITION ARCHIVE',
    newsletterTitle: 'Sanskrit & Scientific Language',
    newsletterByline: 'Authored by Udayasri · IIT Indore Vivekananda Study Circle',
    newsletterSanskritTitle: '01 / Sanskrit: From Vedic Roots to Panini’s Grammar',
    newsletterSanskritBody:
      'The form of Sanskrit taught today is Laukik Sanskrit, which follows the monumental grammatical system of Panini. Earlier Vedic literature used distinct grammatical traditions known as Vedic Sanskrit, making Panini’s Ashtadhyayi a watershed landmark in the linguistic evolution of Sanskrit. With the earliest compilation of the RigVeda dated between 6500 B.C. and 1500 B.C., the roots and refinement of Sanskrit stretch even further back into antiquity.',
    newsletterSciTitle: '02 / What Defines a Scientific Language?',
    newsletterSciQuote:
      '“Scientific languages are either specific forms of a given language that are used in conducting science, or they are the set of distinct languages in which science is done.”',
    newsletterSciAttribution: '— Michael Gordan, Historian of Science',
    newsletterFactsTitle: 'Cognitive Neuroscience & Memory Findings',
    newsletterFactsBody:
      'Controlled neuroscience experiments conducted in Italy investigated the effects of learning and reciting Sanskrit on human cognitive processes. The published study observed increased gray matter density in key regions of the brain associated with memory formation, verbal retention, and cognitive sharpness.',
    newsletterGenresTitle:
      'Disciplines & Classical Genres Preserved in Sanskrit (Beyond the Vedas)',
    eventsHeading: 'Weekly Gatherings & Campus Events',
    eventsIntro:
      'Join our regular Friday evening circle at the campus Mandir and periodic cultural screenings across IIT Indore.',
    contactLabel: 'For Sessions & Event Inquiries',
    valuesHeading: 'Values That Unite Us',
    teamHeading: 'Who We Are',
    teamSubheading:
      'Faculty mentorship and student coordinators stewarding Vivekananda Study Circle at IIT Indore.',
    vivekanandaQuote:
      '“Arise, awake, and stop not till the goal is reached.”',
    vivekanandaQuoteAuthor: 'Swami Vivekananda · Inspired by Katha Upanishad',
  },
  hi: {
    backToMandir: 'मन्दिर पोर्टल पर लौटें',
    umbrellaKicker: 'परिसर सांस्कृतिक एवं सभ्यतागत पहल · आईआईटी इन्दौर',
    umbrellaTitle: 'IITI for Bhārat',
    umbrellaSubtitle:
      'भारतीय ज्ञान परम्परा, राष्ट्रीय पुनर्जागरण एवं मनुष्य-निर्माणकारी शिक्षा को समर्पित',
    umbrellaMission:
      'IITI for Bhārat आईआईटी इन्दौर के विद्यार्थियों, शोधकर्ताओं और संकाय सदस्यों को भारत की शाश्वत सांस्कृतिक धरोहर, बौद्धिक विमर्श तथा चरित्रनिष्ठ समाज-सेवा के लिए एक मंच पर जोड़ता है।',
    vscKicker: 'IITI FOR BHĀRAT के अन्तर्गत प्रमुख पहल',
    vscTitle: 'विवेकानन्द अध्ययन मण्डल (Vivekananda Study Circle)',
    vscEndorsement:
      'CISKS (भारतीय वैज्ञानिक ज्ञान प्रणाली केन्द्र) एवं RKM इन्दौर (रामकृष्ण मिशन इन्दौर) द्वारा समर्थित',
    vscScheduleLabel: 'साप्ताहिक अध्ययन मण्डल',
    vscScheduleValue: 'प्रत्येक शुक्रवार · रात्रि 9:30 बजे',
    vscVenueValue: 'आईआईटी इन्दौर मन्दिर प्रांगण में',
    whatsappBtn: 'VSC व्हाट्सऐप समूह से जुड़ें',
    rsvpBtn: 'इस शुक्रवार रात्रि 9:30 बजे मन्दिर सत्र में जुड़ें',
    rsvpDoneMsg:
      'शुक्रवार रात्रि 9:30 बजे मन्दिर सत्र हेतु आपकी उपस्थिति दर्ज हो गई है। मण्डल में स्वागत है!',
    tabs: {
      purpose: 'उद्देश्य एवं दृष्टि',
      newsletter: 'पत्रिका (Newsletter)',
      events: 'कार्यक्रम एवं समय',
      team: 'मूल्य एवं टीम',
    },
    purposeHeading: 'हमारा उद्देश्य एवं संकल्प',
    purposeParagraphs: [
      'आईआईटी इन्दौर विवेकानन्द अध्ययन मण्डल स्वामी विवेकानन्द के जीवन और दृष्टि से प्रेरित चिन्तन, संवाद तथा कर्म का एक पावन मंच है।',
      'हम स्वामी विवेकानन्द का अध्ययन केवल एक ऐतिहासिक व्यक्तित्व के रूप में नहीं, बल्कि एक शाश्वत विचार के रूप में करते हैं—जो भारत की आध्यात्मिक शक्ति, बौद्धिक गहराई, सांस्कृतिक आत्मविश्वास और सामाजिक उत्तरदायित्व का प्रतीक है।',
      'हमारा ध्येय यह अन्वेषण करना है कि विवेकानन्द का मनुष्य-निर्माणकारी शिक्षा, राष्ट्रीय जागरण एवं मानव सेवा का सन्देश—विशेषतः भारतीय ज्ञान परम्परा (IKS) और आधुनिक नेतृत्व के सन्दर्भ में—आज के युवाओं का मार्गदर्शन कैसे कर सकता है।',
    ],
    achieveHeading: 'हमारे प्रमुख लक्ष्य',
    discussionPhotoCaption:
      'चित्र १ — आईआईटी इन्दौर विवेकानन्द अध्ययन मण्डल का परिसर संवाद सत्र (30 जनवरी 2026)।',
    newsletterKicker: 'IITIVSC पत्रिका · विशेष आलेख',
    newsletterTitle: 'संस्कृत एवं वैज्ञानिक भाषा (Sanskrit & Scientific Language)',
    newsletterByline: 'लेखक: उदयश्री · विवेकानन्द अध्ययन मण्डल, आईआईटी इन्दौर',
    newsletterSanskritTitle: '01 / संस्कृत: वैदिक मूल से पाणिनि व्याकरण तक',
    newsletterSanskritBody:
      'आज पढ़ाई जाने वाली संस्कृत ‘लौकिक संस्कृत’ है, जो महर्षि पाणिनि के व्याकरण का अनुसरण करती है। इससे पूर्व वैदिक काल में प्रयुक्त रूपों के अपने पृथक व्याकरण थे जिन्हें ‘वैदिक संस्कृत’ कहा जाता है। पाणिनि की कृति संस्कृत के विकास में मील का पत्थर है। ऋग्वेद का प्राचीनतम संकलन 6500 ईसा पूर्व से 1500 ईसा पूर्व के बीच माना जाता है, जिससे स्पष्ट है कि संस्कृत का विकास उससे भी पूर्व हुआ था।',
    newsletterSciTitle: '02 / वैज्ञानिक भाषा (Scientific Language) की परिभाषा',
    newsletterSciQuote:
      '“वैज्ञानिक भाषाएँ या तो किसी भाषा के वे विशिष्ट रूप हैं जिनका प्रयोग विज्ञान करने में होता है, या वे विशिष्ट भाषाएँ हैं जिनमें वैज्ञानिक कार्य सम्पन्न होता है।”',
    newsletterSciAttribution: '— माइकल गॉर्डन, विज्ञान इतिहासकार',
    newsletterFactsTitle: 'मस्तिष्क विज्ञान एवं स्मृति पर शोध तथ्य',
    newsletterFactsBody:
      'इटली में हुए संज्ञानात्मक तंत्रिका-विज्ञान (Neuroscience) प्रयोगों में संस्कृत के अध्ययन एवं उच्चारण का मस्तिष्क पर सकारात्मक प्रभाव देखा गया—प्रकाशित शोध के अनुसार स्मृति को प्रखर करने वाले मस्तिष्क के महत्वपूर्ण क्षेत्रों में ग्रे मैटर (Gray Matter) में वृद्धि दर्ज की गई।',
    newsletterGenresTitle: 'वेदों के अतिरिक्त संस्कृत में उपलब्ध वैज्ञानिक एवं शास्त्रीय विधाएँ',
    eventsHeading: 'साप्ताहिक संगोष्ठी एवं परिसर कार्यक्रम',
    eventsIntro:
      'प्रत्येक शुक्रवार रात्रि 9:30 बजे मन्दिर प्रांगण में आयोजित अध्ययन मण्डल तथा विशेष सांस्कृतिक कार्यक्रमों में सहभागी बनें।',
    contactLabel: 'सत्र एवं कार्यक्रम सम्बन्धी सम्पर्क',
    valuesHeading: 'वे मूल्य जो हमें जोड़ते हैं',
    teamHeading: 'हमारा परिचय (Who We Are)',
    teamSubheading:
      'आईआईटी इन्दौर में विवेकानन्द अध्ययन मण्डल का मार्गदर्शन करने वाले आचार्य एवं छात्र समन्वयक।',
    vivekanandaQuote: '“उठो, जागो और तब तक मत रुको जब तक लक्ष्य की प्राप्ति न हो जाए।”',
    vivekanandaQuoteAuthor: 'स्वामी विवेकानन्द · कठोपनिषद् से प्रेरित',
  },
  sa: {
    backToMandir: 'मन्दिरजालस्थलं प्रति निवर्तताम्',
    umbrellaKicker: 'परिसर-सांस्कृतिकोपक्रमः · भा.प्रौ.सं. इन्दौरम्',
    umbrellaTitle: 'IITI for Bhārat',
    umbrellaSubtitle:
      'भारतीयज्ञानपरम्परायां राष्ट्रजागरणे मनुष्यनिर्माणशिक्षायां च प्रतिष्ठितः उपक्रमः',
    umbrellaMission:
      'IITI for Bhārat इति उपक्रमः भा.प्रौ.सं. इन्दौरस्य छात्रान्, शोधकर्तॄन्, आचार्यांश्च भारतस्य सनातनसभ्यतायाः गौरवबोधाय, बौद्धिकविमर्शाय, समाजसेवायै च एकत्र संयोजयति।',
    vscKicker: 'IITI FOR BHĀRAT अन्तर्गतः प्रमुखोपक्रमः',
    vscTitle: 'विवेकानन्दाध्ययनमण्डलम् (Vivekananda Study Circle)',
    vscEndorsement:
      'CISKS तथा रामकृष्णमिशन-इन्दौर (RKM Indore) द्वारा समर्थितम्',
    vscScheduleLabel: 'साप्ताहिकाध्ययनमण्डलम्',
    vscScheduleValue: 'प्रत्येकभृगुवासरे · रात्रौ ९:३० वादने',
    vscVenueValue: 'भा.प्रौ.सं. इन्दौर-मन्दिरप्राङ्गणे',
    whatsappBtn: 'VSC व्हाट्सऐपसमूहे युज्यताम्',
    rsvpBtn: 'भृगुवासरे रात्रौ ९:३० वादने मन्दिरसत्रे सहभागितां पञ्जीकुरुत',
    rsvpDoneMsg:
      'भृगुवासरे रात्रौ ९:३० वादने मन्दिरसत्राय भवतः उपस्थितिः अङ्किता। स्वागतम्!',
    tabs: {
      purpose: 'उद्देश्यं दृष्टिश्च',
      newsletter: 'पत्रिका',
      events: 'कार्यक्रमाः',
      team: 'मूल्यानि दलञ्च',
    },
    purposeHeading: 'अस्माकम् उद्देश्यं सङ्कल्पश्च',
    purposeParagraphs: [
      'भा.प्रौ.सं. इन्दौरस्य विवेकानन्दाध्ययनमण्डलं स्वामिविवेकानन्दस्य जीवनदृष्ट्या प्रेरितं चिन्तनस्य संवादस्य कर्मणश्च पावनं क्षेत्रम् अस्ति।',
      'वयं स्वामिविवेकानन्दं केवलम् ऐतिहासिकपुरुषरूपेण न, अपि तु शाश्वतविचाररूपेण अध्येमः—यः भारतस्य आध्यात्मिकशक्तेः, बौद्धिकगाम्भीर्यस्य, सांस्कृतिकगौरवस्य, सामाजिकदायित्वस्य च मूर्तरूपः अस्ति।',
      'अस्माकं लक्ष्यम् अस्ति यत् भारतीयज्ञानपरम्परायाः (IKS) आधुनिकनेतृत्वस्य च सन्दर्भे मनुष्यनिर्माणशिक्षायाः राष्ट्रजागरणस्य मानवसेवायाश्च सन्देशः कथं युवानां मार्गदर्शनं कुर्यात्।',
    ],
    achieveHeading: 'अस्माकं प्रमुखलक्ष्याणि',
    discussionPhotoCaption:
      'चित्रम् १ — भा.प्रौ.सं. इन्दौर-विवेकानन्दाध्ययनमण्डलस्य सायङ्कालीनसंवादसत्रम् (३० जनवरी २०२६)।',
    newsletterKicker: 'IITIVSC पत्रिका · शोधालेखः',
    newsletterTitle: 'संस्कृतं वैज्ञानिकभाषा च',
    newsletterByline: 'लेखकः: उदयश्री · विवेकानन्दाध्ययनमण्डलम्, भा.प्रौ.सं. इन्दौरम्',
    newsletterSanskritTitle: '०१ / संस्कृतम्: वैदिकमूलात् पाणिनिव्याकरणं यावत्',
    newsletterSanskritBody:
      'अद्य पाठ्यमानं संस्कृतं लौकिकसंस्कृतम् अस्ति यत् पाणिनेः व्याकरणम् अनुसरति। पूर्वं वैदिकसाहित्ये वैदिकसंस्कृतस्य पृथक् व्याकरणपरम्परा आसीत्। पाणिनेः अष्टाध्यायी संस्कृतविकासे ऐतिहासिकं स्तम्भमस्ति। ऋग्वेदस्य प्राचीनसङ्कलनकालः ६५०० ई.पू. तः १५०० ई.पू. मध्ये मन्यते।',
    newsletterSciTitle: '०२ / वैज्ञानिकभाषायाः लक्षणम्',
    newsletterSciQuote:
      '“वैज्ञानिकभाषाः कस्याश्चित् भाषायाः विशिष्टरूपाणि सन्ति येषु विज्ञानं क्रियते, अथवा ताः विशिष्टाः भाषाः सन्ति यासु वैज्ञानिकानुसन्धानं प्रचलति।”',
    newsletterSciAttribution: '— माइकल गॉर्डन, विज्ञान-इतिहासविद्',
    newsletterFactsTitle: 'मस्तिष्कविज्ञानं स्मृतिविकासश्च',
    newsletterFactsBody:
      'इटलीदेशे कृतेषु तंत्रिकाविज्ञानप्रयोगेषु संस्कृतपठनेन मानवमस्तिष्कस्य स्मृति-सम्बन्धिक्षेत्रेषु ‘ग्रे मैटर’ इत्यस्य वृद्धिः संज्ञानात्मकतीक्ष्णता च दृष्टा।',
    newsletterGenresTitle: 'वेदेभ्यः अतिरिक्तं संस्कृते विद्यमानाः वैज्ञानिक-शास्त्रीयविधाः',
    eventsHeading: 'साप्ताहिकसङ्गोष्ठी परिसरकार्यक्रमाश्च',
    eventsIntro:
      'प्रत्येकभृगुवासरे रात्रौ ९:३० वादने मन्दिरप्राङ्गणे अध्ययनमण्डले सांस्कृतिककार्यक्रमेषु च सहभागिनः भवन्तु।',
    contactLabel: 'सत्रसम्बन्धी सम्पर्कः',
    valuesHeading: 'अस्माकं मूलमूल्यानि',
    teamHeading: 'वयं के स्मः (Who We Are)',
    teamSubheading:
      'भा.प्रौ.सं. इन्दौरस्य विवेकानन्दाध्ययनमण्डलस्य आचार्यपरामर्शदाता छात्रसमन्वयकाश्च।',
    vivekanandaQuote: '“उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत।”',
    vivekanandaQuoteAuthor: 'कठोपनिषद् · स्वामिविवेकानन्दस्य उद्घोषः',
  },
};
