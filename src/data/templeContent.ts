export type Language = 'en' | 'hi' | 'sa';

export interface ShrineItem {
  id: 'bal_hanuman' | 'mahadeva' | 'vilva_brksa';
  index: string;
  image: string;
  secondaryImage?: string;
  imagePosition?: string;
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  sanctumNote: Record<Language, string>;
  description: Record<Language, string>;
  puratanNutanNote?: Record<
    Language,
    {
      puratanTitle: string;
      puratanText: string;
      nutanTitle: string;
      nutanText: string;
    }
  >;
  archivalSpecs: {
    deity: Record<Language, string>;
    aartiTimes: string;
    primaryOffering: Record<Language, string>;
    sacredDay: Record<Language, string>;
  };
  mantra: {
    devanagari: string;
    transliteration: string;
    meaning: Record<Language, string>;
  };
}

export interface UtsavItem {
  id: string;
  image: string;
  imagePosition?: string;
  season: Record<Language, string>;
  title: Record<Language, string>;
  schedule: Record<Language, string>;
  description: Record<Language, string>;
  highlights: Record<Language, string>;
}

export interface InstaPostItem {
  id: string;
  image: string;
  imagePosition?: string;
  dateTag: Record<Language, string>;
  title: Record<Language, string>;
  caption: Record<Language, string>;
}

export interface DailyRitual {
  id: string;
  time24: string; // HH:MM in IST for live next-ritual comparison
  timeLabel: string;
  session: 'morning' | 'midday' | 'evening';
  sevaTierId: string;
  title: Record<Language, string>;
  location: Record<Language, string>;
  description: Record<Language, string>;
  offering: Record<Language, string>;
}

export const DAILY_PUJA_SCHEDULE: DailyRitual[] = [
  {
    id: 'mangala_aarti',
    time24: '06:00',
    timeLabel: '06:00 IST',
    session: 'morning',
    sevaTierId: 'abhisheka_nitya',
    title: {
      en: 'Pratah Mangala Aarti & Adhipati Mahadeva Jalabhisheka',
      hi: 'प्रातः मंगला आरती एवं अधिपति महादेव जलाभिषेक',
      sa: 'प्रातः मङ्गलारार्तिक्यं अधिपतिमहादेव-जलाभिषेकश्च',
    },
    location: {
      en: 'Adhipati Mahadeva Sanctum',
      hi: 'अधिपति महादेव गर्भगृह',
      sa: 'अधिपतिमहादेव-गर्भगृहम्',
    },
    description: {
      en: 'Opening of sanctum doors, conch invocation, fresh bilva patra offering, and serene morning jalabhisheka.',
      hi: 'गर्भगृह पट उद्घाटित, शंख ध्वनि, ताजे बिल्वपत्र अर्पण एवं शांत प्रातःकालीन जलाभिषेक।',
      sa: 'गर्भगृहद्वारोद्घाटनम्, शङ्खध्वनिः, त्रिदलबिल्वपत्रसमर्पणं प्रातःकालीनजलाभिषेकश्च।',
    },
    offering: {
      en: 'Jal, Bilva Patra & White Flowers',
      hi: 'शुद्ध जल, बिल्वपत्र एवं श्वेत पुष्प',
      sa: 'शुद्धजलम्, बिल्वपत्रं श्वेतपुष्पाणि च',
    },
  },
  {
    id: 'hanuman_shringar',
    time24: '06:30',
    timeLabel: '06:30 IST',
    session: 'morning',
    sevaTierId: 'sundarkand_prasad',
    title: {
      en: 'Rakshaka Bal Hanuman Shringar & Sindoor Archana',
      hi: 'रक्षक बाल हनुमान श्रृंगार एवं सिन्दूर अर्चना',
      sa: 'रक्षकबालहनुमत्-शृङ्गारः सिन्दूरार्चना च',
    },
    location: {
      en: 'Puratan & Nutan Garbhagriha',
      hi: 'पुरातन एवं नूतन गर्भगृह',
      sa: 'पुरातन-नूतन-गर्भगृहम्',
    },
    description: {
      en: 'Daily vermilion chola adornment, Ram-naam paan leaf garland, incense offering, and morning Hanuman Chalisa.',
      hi: 'नित्य सिन्दूर चोला श्रृंगार, राम-नाम पान पत्र माला, धूप-दीप एवं प्रातःकालीन हनुमान चालीसा।',
      sa: 'नित्यसिन्दूरचोलाशृङ्गारः, ताम्बूलपत्रमाला, धूपदीपः प्रातःहनुमच्चालीसापाठश्च।',
    },
    offering: {
      en: 'Sindoor, Tulsi & Marigold Garland',
      hi: 'सिन्दूर, तुलसी दल एवं गेंदा माला',
      sa: 'सिन्दूरम्, तुलसीदलं पुष्पमाला च',
    },
  },
  {
    id: 'vilva_gau_seva',
    time24: '07:15',
    timeLabel: '07:15 IST',
    session: 'morning',
    sevaTierId: 'gograsa',
    title: {
      en: 'Vilva Brksa Mata Vandana & Morning Gograsa Seva',
      hi: 'बिल्व वृक्ष माता वन्दना एवं प्रातः गोग्रास सेवा',
      sa: 'बिल्ववृक्ष-मातृवन्दना प्रातःगोग्राससेवा च',
    },
    location: {
      en: 'Vilva Brksa Vedi & Courtyard Goshala',
      hi: 'बिल्व वृक्ष वेदी एवं प्रांगण गौशाला',
      sa: 'बिल्ववृक्षवेदी प्राङ्गणगोशाला च',
    },
    description: {
      en: 'Sacred water and hibiscus offering at the Vilva Brksa followed by fresh green grass and jaggery for Gau Mata.',
      hi: 'पवित्र बिल्व वृक्ष पर जल एवं जपा पुष्प अर्पण तथा गौ माता को ताजी हरी घास एवं गुड़ का गोग्रास।',
      sa: 'बिल्ववृक्षे जल-जपापुष्पसमर्पणं ततः गोमात्रे हरिततृण-गुडगोग्राससेवा च।',
    },
    offering: {
      en: 'Green Fodder, Jaggery & Hibiscus',
      hi: 'हरी घास, गुड़ एवं लाल गुड़हल पुष्प',
      sa: 'हरिततृणम्, गुडः रक्तजपापुष्पं च',
    },
  },
  {
    id: 'mandapam_swadhyaya',
    time24: '08:30',
    timeLabel: '08:30 IST',
    session: 'morning',
    sevaTierId: 'mandapam_utsav',
    title: {
      en: 'Vedic Stotra Path & Sankalpa Archana',
      hi: 'वैदिक स्तोत्र पाठ एवं संकल्प अर्चना',
      sa: 'वैदिकस्तोत्रपाठः सङ्कल्पार्चना च',
    },
    location: {
      en: 'Vyakaran Mandapam (व्याकरण मण्डपम)',
      hi: 'व्याकरण मण्डपम्',
      sa: 'व्याकरणमण्डपम्',
    },
    description: {
      en: 'Quiet morning recitation of Rudrashtakam, Ganapati Atharvashirsha, and devotee family sankalpa prayers.',
      hi: 'प्रातःकालीन रुद्राष्टकम्, गणपति अथर्वशीर्ष पाठ एवं श्रद्धालु परिवारों के कल्याणार्थ संकल्प अर्चना।',
      sa: 'प्रातःकालीनं रुद्राष्टकं गणपत्यथर्वशीर्षपारायणं भक्तकुटुम्बकल्याणसङ्कल्पश्च।',
    },
    offering: {
      en: 'Akshata, Chandan & Seasonal Fruit',
      hi: 'अक्षत, चन्दन एवं ऋतुफल',
      sa: 'अक्षतम्, चन्दनं ऋतुफलं च',
    },
  },
  {
    id: 'rajbhog_aarti',
    time24: '11:45',
    timeLabel: '11:45 IST',
    session: 'midday',
    sevaTierId: 'abhisheka_nitya',
    title: {
      en: 'Madhyahna Bhog Arpan & Rajbhog Aarti',
      hi: 'मध्याह्न भोग अर्पण एवं राजभोग आरती',
      sa: 'मध्याह्नभोगसमर्पणं राजभोगारार्तिक्यं च',
    },
    location: {
      en: 'All Sanctums · Mandir Complex',
      hi: 'समस्त गर्भगृह · मन्दिर परिसर',
      sa: 'सर्वाणि गर्भगृहाणि · मन्दिरपरिसरः',
    },
    description: {
      en: 'Midday sattvik naivedya offered across all sanctums prior to the afternoon rest period (12:00–16:30 IST).',
      hi: 'मध्याह्न विश्राम (12:00–04:30) से पूर्व समस्त गर्भगृहों में सात्त्विक नैवेद्य भोग एवं राजभोग आरती।',
      sa: 'मध्याह्नविश्रामात् पूर्वं सर्वेषु गर्भगृहेषु सात्त्विकनैवेद्यसमर्पणं राजभोगारार्तिक्यं च।',
    },
    offering: {
      en: 'Sattvik Naivedya & Tulsi Dal',
      hi: 'सात्त्विक नैवेद्य एवं तुलसी दल',
      sa: 'सात्त्विकनैवेद्यं तुलसीदलं च',
    },
  },
  {
    id: 'sayam_gau_deep',
    time24: '17:15',
    timeLabel: '17:15 IST',
    session: 'evening',
    sevaTierId: 'gograsa',
    title: {
      en: 'Sayam Go-Arati & Courtyard Deep-Prajwalan',
      hi: 'सायं गौ-आरती एवं प्रांगण दीप-प्रज्वलन',
      sa: 'सायं गोआरार्तिक्यं प्राङ्गणदीपप्रज्वलनं च',
    },
    location: {
      en: 'Mandir Courtyard & Goshala',
      hi: 'मन्दिर प्रांगण एवं गौशाला',
      sa: 'मन्दिरप्राङ्गणं गोशाला च',
    },
    description: {
      en: 'Evening reopening of the complex with fresh fodder, gud-roti seva for Gau Mata, and lighting of brass courtyard lamps.',
      hi: 'सायंकालीन पट खुलने पर गौ माता को गुड़-रोटी सेवा तथा प्रांगण के कांस्य दीपों का प्रज्वलन।',
      sa: 'सायंकाले गोमात्रे गुडरोटिकासेवा प्राङ्गणे कांस्यदीपप्रज्वलनं च।',
    },
    offering: {
      en: 'Gud-Roti & Cow-Ghee Diyas',
      hi: 'गुड़-रोटी एवं गौ-घृत दीप',
      sa: 'गुडरोटिका गोघृतदीपाश्च',
    },
  },
  {
    id: 'vilva_sandhya',
    time24: '18:30',
    timeLabel: '18:30 IST',
    session: 'evening',
    sevaTierId: 'mandapam_utsav',
    title: {
      en: 'Vilva Brksa Sandhya Deepdan & Mata Stuti',
      hi: 'बिल्व वृक्ष संध्या दीपदान एवं माता स्तुति',
      sa: 'बिल्ववृक्ष-सन्ध्यादीपदानं मातृस्तुतिश्च',
    },
    location: {
      en: 'Sacred Vilva Brksa Vedi',
      hi: 'पवित्र बिल्व वृक्ष वेदी',
      sa: 'पवित्र-बिल्ववृक्षवेदी',
    },
    description: {
      en: 'Twilight clay-lamp offerings around the Vilva Brksa plinth accompanied by Devi Stuti and parikrama.',
      hi: 'गोधूलि वेला में बिल्व वृक्ष चबूतरे पर मृत्तिका दीपदान, देवी स्तुति एवं श्रद्धापूर्ण परिक्रमा।',
      sa: 'गोधूलिवेलायां बिल्ववृक्षवेद्यां मृत्तिकादीपदानं देवीस्तुतिः प्रदक्षिणा च।',
    },
    offering: {
      en: 'Clay Deepam, Kumkum & Pushpa',
      hi: 'मृत्तिका दीप, कुमकुम एवं पुष्प',
      sa: 'मृत्तिकादीपः, कुङ्कुमं पुष्पाणि च',
    },
  },
  {
    id: 'sandhya_maha_aarti',
    time24: '19:00',
    timeLabel: '19:00 IST',
    session: 'evening',
    sevaTierId: 'abhisheka_nitya',
    title: {
      en: 'Sandhya Maha Aarti & Hanuman Chalisa Chorus',
      hi: 'संध्या महाआरती एवं सामूहिक हनुमान चालीसा',
      sa: 'सन्ध्या-महारार्तिक्यं सामूहिक-हनुमच्चालीसा च',
    },
    location: {
      en: 'Rakshaka Bal Hanuman & Mahadeva Sanctums',
      hi: 'रक्षक बाल हनुमान एवं महादेव गर्भगृह',
      sa: 'रक्षकबालहनुमत्-महादेवगर्भगृहे',
    },
    description: {
      en: 'Main evening congregation with resonant ghanta, shankha, dhoop aarti, and collective recitation of Hanuman Chalisa.',
      hi: 'घण्टा-शंख ध्वनि, धूप आरती तथा विद्यार्थियों व परिवारों द्वारा सामूहिक हनुमान चालीसा पाठ।',
      sa: 'घण्टाशङ्खध्वनिना धूपारार्तिक्येन सह छात्राणां परिवारजनानां च सामूहिक-हनुमच्चालीसागानम्।',
    },
    offering: {
      en: 'Camphor, Dhoop & Boondi Prasad',
      hi: 'कपूर, धूप एवं बून्दी प्रसाद',
      sa: 'कर्पूरः, धूपः मोदकप्रसादश्च',
    },
  },
  {
    id: 'mandapam_satsang',
    time24: '19:30',
    timeLabel: '19:30 IST',
    session: 'evening',
    sevaTierId: 'sundarkand_prasad',
    title: {
      en: 'Evening Satsang & Friday Sundarkand Path',
      hi: 'सायंकालीन सत्संग एवं शुक्रवार सुन्दरकाण्ड पाठ',
      sa: 'सायंकालीनसत्सङ्गः भृगुवासर-सुन्दरकाण्डपाठश्च',
    },
    location: {
      en: 'Vyakaran Mandapam (व्याकरण मण्डपम)',
      hi: 'व्याकरण मण्डपम्',
      sa: 'व्याकरणमण्डपम्',
    },
    description: {
      en: 'Daily quiet Ramcharitmanas reading and devotional bhajans; expands into full musical Sundarkand Path every Friday.',
      hi: 'नित्य रामचरितमानस स्वाध्याय एवं भजन; प्रत्येक शुक्रवार को भव्य संगीतमय सुन्दरकाण्ड पाठ एवं महाप्रसाद।',
      sa: 'नित्यं रामचरितमानसस्वाध्यायः भजनं च; प्रत्येकभृगुवासरे भव्यः सङ्गीतमयः सुन्दरकाण्डपाठः महाप्रसादश्च।',
    },
    offering: {
      en: 'Pothi Seva & Maha-Prasad',
      hi: 'पोथी सेवा एवं महाप्रसाद',
      sa: 'ग्रन्थसेवा महाप्रसादश्च',
    },
  },
  {
    id: 'shayan_aarti',
    time24: '20:45',
    timeLabel: '20:45 IST',
    session: 'evening',
    sevaTierId: 'abhisheka_nitya',
    title: {
      en: 'Shayan Aarti & Sarve Bhavantu Shanti Path',
      hi: 'शयन आरती एवं सर्वे भवन्तु शान्ति पाठ',
      sa: 'शयनारार्तिक्यं सर्वे भवन्तु शान्तिपाठश्च',
    },
    location: {
      en: 'Main Sanctum & Courtyard',
      hi: 'मुख्य गर्भगृह एवं प्रांगण',
      sa: 'मुख्यगर्भगृहं प्राङ्गणं च',
    },
    description: {
      en: 'Gentle concluding lamp offering and universal peace benediction before sanctum doors close at 21:00 IST.',
      hi: 'रात्रि 09:00 बजे पट विश्राम से पूर्व शांत समापन दीप आरती एवं विश्व कल्याण शान्ति पाठ।',
      sa: 'रात्रौ २१:०० वादने गर्भगृहविश्रामात् पूर्वं शान्तदीपारार्तिक्यं विश्वकल्याणशान्तिपाठश्च।',
    },
    offering: {
      en: 'Karpoor Aarti & Pure Water',
      hi: 'कर्पूर आरती एवं शुद्ध जल',
      sa: 'कर्पूरारार्तिक्यं शुद्धजलं च',
    },
  },
];

export const INSTAGRAM_URL =
  'https://www.instagram.com/shreebalhanumanmandiriitindore?gwpx=dDljYno5MW42MGV6';

export const INSTAGRAM_HANDLE = '@shreebalhanumanmandiriitindore';

// 100% Real, Properly Cropped Photographs from IIT Indore Mandir Complex
export const IMAGES = {
  mandirExterior: '/assets/temple/mandir_exterior_hero.jpg',
  balHanumanGarbhagriha: '/assets/temple/bal_hanuman_garbhagriha.jpg',
  balHanumanShringar: '/assets/temple/bal_hanuman_shringar.jpg',
  balHanumanJanmotsav: '/assets/temple/bal_hanuman_janmotsav.jpg',
  adhipatiMahadeva: '/assets/temple/adhipati_mahadeva.jpg',
  tulsiCourtyard: '/assets/temple/tulsi_vivah_courtyard.jpg',
  vyakaranMandapam: '/assets/temple/vyakaran_mandapam.jpg',
  sundarkandAarti: '/assets/temple/sundarkand_aarti.jpg',
  kirtanSamagam: '/assets/temple/kirtan_samagam.jpg',
  ganeshPuja: '/assets/temple/ganesh_puja.jpg',
  ganeshYatra: '/assets/temple/ganesh_utsav_yatra.jpg',
  durgaPujo: '/assets/temple/durga_pujo.jpg',
  durgaPujoAarti: '/assets/temple/durga_pujo_aarti.jpg',
  havanYajna: '/assets/temple/havan_yajna.jpg',
  akhandRamayanPothi: '/assets/temple/akhand_ramayan_pothi.jpg',
  akhandRamayanAltar: '/assets/temple/akhand_ramayan_altar_flower.jpg',
  diwaliOmDeepotsav: '/assets/temple/diwali_om_deepotsav.jpg',
  holikaDahan: '/assets/temple/holika_dahan.jpg',
  vijayadashamiGroup: '/assets/temple/vijayadashami_group.jpg',
  vijayadashamiDahan: '/assets/temple/vijayadashami_dahan.jpg',
};

export const INSTAGRAM_GALLERY: InstaPostItem[] = [
  {
    id: 'bal_hanuman_shringar',
    image: IMAGES.balHanumanShringar,
    imagePosition: 'object-center',
    dateTag: {
      en: 'Nitya Shringar · Shree Bal Hanuman Sanctum',
      hi: 'नित्य श्रृंगार · श्री बाल हनुमान गर्भगृह',
      sa: 'नित्यशृङ्गारः · श्रीबालहनुमत्-गर्भगृहम्',
    },
    title: {
      en: 'Sindoor Chola & "श्री राम" Zari Poshak Darshan',
      hi: 'सिन्दूर चोला एवं "श्री राम" जरी पोशाक दर्शन',
      sa: 'सिन्दूरलेपनं "श्रीराम" वस्त्रालङ्कारदर्शनं च',
    },
    caption: {
      en: 'Rakshaka Bal Hanuman adorned in radiant vermilion chola, silver mukut, and twin brass gadas.',
      hi: 'तेजस्वी सिन्दूर चोला, रजत मुकुट एवं युगल कांस्य गदा से सुशोभित रक्षक बाल हनुमान।',
      sa: 'सिन्दूरलेपनेन रजतमुकुटेन युगलकांस्यगदया च अलङ्कृतः रक्षकबालहनुमान्।',
    },
  },
  {
    id: 'hanuman_janmotsav',
    image: IMAGES.balHanumanJanmotsav,
    imagePosition: 'object-[center_35%]',
    dateTag: {
      en: 'Hanuman Janmotsav · Special Aarti & Prasad',
      hi: 'श्री हनुमान जन्मोत्सव · विशेष आरती एवं प्रसाद',
      sa: 'श्रीहनुमज्जन्मोत्सवः · विशेषारार्तिक्यं प्रसादश्च',
    },
    title: {
      en: 'Shree Hanuman Janmotsav Aarti & Laddoo Bhog',
      hi: 'श्री हनुमान जन्मोत्सव आरती एवं लड्डू भोग',
      sa: 'श्रीहनुमज्जन्मोत्सव-आरार्तिक्यं मोदकभोगश्च',
    },
    caption: {
      en: 'Yellow zari vastra shringar and Maha Aarti with boondi laddoo and banana bhog offered at the sanctum.',
      hi: 'पीत जरी वस्त्र श्रृंगार एवं गर्भगृह में बून्दी लड्डू व कदली भोग के साथ महाआरती।',
      sa: 'पीतवस्त्रशृङ्गारः गर्भगृहे मोदक-कदलीभोगेन सह महारार्तिक्यं च।',
    },
  },
  {
    id: 'ram_lalla_havan',
    image: IMAGES.havanYajna,
    imagePosition: 'object-center',
    dateTag: {
      en: 'Sri Ram Lalla Pran-Pratishtha · Campus Havan',
      hi: 'श्री राम लला प्राण-प्रतिष्ठा · परिसर हवन यज्ञ',
      sa: 'श्रीरामलला-प्राणप्रतिष्ठा · परिसरहवनयज्ञः',
    },
    title: {
      en: 'Collective Vedic Havan at the Mandir Courtyard',
      hi: 'मन्दिर प्रांगण में सामूहिक वैदिक हवन यज्ञ',
      sa: 'मन्दिरप्राङ्गणे सामूहिक-वैदिकहवनयज्ञः',
    },
    caption: {
      en: 'Students, faculty, and resident families offering sacred ahuti together during campus Yajna.',
      hi: 'परिसर यज्ञ में एक साथ पावन आहुति अर्पित करते विद्यार्थी, आचार्य एवं परिवारजन।',
      sa: 'परिसरयज्ञे सहैव पावनाहुतिं समर्पयन्तः छात्राः आचार्याः कुटुम्बजनाश्च।',
    },
  },
  {
    id: 'akhand_ramayan_pothi',
    image: IMAGES.akhandRamayanPothi,
    imagePosition: 'object-center',
    dateTag: {
      en: 'Akhand Ramayan Path · Vyakaran Mandapam',
      hi: 'अखण्ड रामायण पाठ · व्याकरण मण्डपम्',
      sa: 'अखण्डरामायणपाठः · व्याकरणमण्डपम्',
    },
    title: {
      en: 'Sri Ramcharitmanas Pothi & Sita-Ram Puja Vedi',
      hi: 'श्री रामचरितमानस पोथी एवं सीताराम पूजा वेदी',
      sa: 'श्रीरामचरितमानसग्रन्थः सीतारामपूजावेदी च',
    },
    caption: {
      en: 'The consecrated Ramcharitmanas scripture, floral offerings, and brass puja thali prepared for 24-hour chanting.',
      hi: '२४ घण्टे के अखण्ड पाठ हेतु प्रतिष्ठित रामचरितमानस पोथी, पुष्प एवं कांस्य पूजा थाल।',
      sa: 'अखण्डपारायणाय प्रतिष्ठितः श्रीरामचरितमानसग्रन्थः पूजाथालं पुष्पाणि च।',
    },
  },
  {
    id: 'diwali_om_deepotsav',
    image: IMAGES.diwaliOmDeepotsav,
    imagePosition: 'object-[center_65%]',
    dateTag: {
      en: 'Shubh Deepawali · Courtyard Deepotsav',
      hi: 'शुभ दीपावली · प्रांगण दीपोत्सव',
      sa: 'शुभदीपावलिः · प्राङ्गणदीपोत्सवः',
    },
    title: {
      en: 'Sacred "ॐ" Deepam Illumination Before Vyakaran Mandapam',
      hi: 'व्याकरण मण्डपम् के समक्ष "ॐ" दीप प्रज्वलन',
      sa: 'व्याकरणमण्डपसमक्षं "ॐ" दीपप्रज्वलनम्',
    },
    caption: {
      en: 'Campus residents lighting rows of earthen clay diyas in the auspicious form of Om on Diwali night.',
      hi: 'दीपावली की संध्या पर परिसर निवासियों द्वारा ॐ के पावन आकार में प्रज्वलित मृत्तिका दीप।',
      sa: 'दीपावलिसन्ध्यायां परिसरनिवासिभिः ॐकाररूपेण प्रज्वालिताः मृत्तिकादीपाः।',
    },
  },
  {
    id: 'durga_pujo_aarti',
    image: IMAGES.durgaPujoAarti,
    imagePosition: 'object-[center_30%]',
    dateTag: {
      en: 'Sharadiya Durga Pujo · Dhunuchi & Sandhya Aarti',
      hi: 'शारदीय दुर्गा पूजो · धुनुची एवं संध्या आरती',
      sa: 'शारदीयदुर्गापूजा · धुनुची-सन्ध्यारार्तिक्यम्',
    },
    title: {
      en: 'Maa Durga Sandhya Aarti in Vyakaran Mandapam',
      hi: 'व्याकरण मण्डपम् में माँ दुर्गा की संध्या आरती',
      sa: 'व्याकरणमण्डपे भगवत्याः दुर्गायाः सन्ध्यारार्तिक्यम्',
    },
    caption: {
      en: 'Devotional evening aarti and floral offerings before Maa Durga during Sharadiya Navaratri.',
      hi: 'शारदीय नवरात्रि के पावन अवसर पर माँ दुर्गा के समक्ष भक्तिपूर्ण संध्या आरती।',
      sa: 'शारदीयनवरात्रे माँ दुर्गायाः समक्षं भक्तिपूर्णं सन्ध्यारार्तिक्यम्।',
    },
  },
  {
    id: 'ganesh_utsav_yatra',
    image: IMAGES.ganeshYatra,
    imagePosition: 'object-center',
    dateTag: {
      en: 'Ganeshotsav · Campus Shobha Yatra',
      hi: 'गणेशोत्सव · परिसर शोभायात्रा',
      sa: 'गणेशोत्सवः · परिसरशोभायात्रा',
    },
    title: {
      en: 'Joyful Student Procession on Ganesh Utsav',
      hi: 'गणेश उत्सव पर विद्यार्थियों की भव्य शोभायात्रा',
      sa: 'गणेशोत्सवे छात्राणां हर्षोल्लासपूर्णा शोभायात्रा',
    },
    caption: {
      en: 'IIT Indore students celebrating Ganeshotsav together with saffron banners, gulal, and festive music.',
      hi: 'भगवा ध्वज, गुलाल एवं उत्साहपूर्ण जयकारों के साथ गणेशोत्सव मनाते आईआईटी इन्दौर के विद्यार्थी।',
      sa: 'भगवध्वजेन गुलालेन च सह गणेशोत्सवं समाचरन्तः भा.प्रौ.सं. इन्दौरछात्राः।',
    },
  },
  {
    id: 'holika_dahan',
    image: IMAGES.holikaDahan,
    imagePosition: 'object-center',
    dateTag: {
      en: 'Phalguna Purnima · Campus Holika Dahan',
      hi: 'फाल्गुन पूर्णिमा · परिसर होलिका दहन',
      sa: 'फाल्गुनपूर्णिमा · परिसर-होलिकादहनम्',
    },
    title: {
      en: 'Sacred Holika Dahan Gathering Near the Mandir',
      hi: 'मन्दिर परिसर में पावन होलिका दहन उत्सव',
      sa: 'मन्दिरपरिसरे पावन-होलिकादहनोत्सवः',
    },
    caption: {
      en: 'Community prayers and parikrama around the sacred bonfire marking the triumph of devotion.',
      hi: 'भक्ति की विजय के प्रतीक पावन होलिका दहन में सामूहिक पूजन एवं परिक्रमा।',
      sa: 'भक्तिविजयप्रतीके पावन-होलिकादहने सामूहिकपूजनं प्रदक्षिणा च।',
    },
  },
  {
    id: 'vijayadashami',
    image: IMAGES.vijayadashamiGroup,
    imagePosition: 'object-[center_35%]',
    dateTag: {
      en: 'Vijayadashami · Campus Dussehra Utsav',
      hi: 'विजयादशमी · परिसर दशहरा महोत्सव',
      sa: 'विजयादशमी · परिसर-दशहरामहोत्सवः',
    },
    title: {
      en: 'Vijayadashami & Ravan Dahan Celebration',
      hi: 'विजयादशमी एवं रावण दहन महोत्सव',
      sa: 'विजयादशमी रावणदहनमहोत्सवश्च',
    },
    caption: {
      en: 'Campus families and children dressed as Sri Rama, Sita, Lakshmana, and Hanuman celebrating Dussehra.',
      hi: 'श्रीराम, माता सीता, लक्ष्मण एवं हनुमान की झांकी के साथ दशहरा मनाते परिसर परिवारजन।',
      sa: 'श्रीराम-सीता-लक्ष्मण-हनुमद्वेषधारिभिः बालैः सह दशहरापर्वणः उत्सवः।',
    },
  },
];

export const SHRINES: ShrineItem[] = [
  {
    id: 'bal_hanuman',
    index: '01',
    image: IMAGES.balHanumanGarbhagriha,
    secondaryImage: IMAGES.balHanumanShringar,
    imagePosition: 'object-center',
    name: {
      en: 'Rakshaka Bal Hanuman — Puratan & Nutan Mandir',
      hi: 'रक्षक बाल हनुमान — पुरातन एवं नूतन मन्दिर',
      sa: 'रक्षक-बालहनुमत् — पुरातन-नूतन-मन्दिरम्',
    },
    subtitle: {
      en: 'Presiding Guardian Deity of the IIT Indore Campus',
      hi: 'भा.प्रौ.सं. इन्दौर परिसर के अधिष्ठाता रक्षक देवता',
      sa: 'भारतीय-प्रौद्योगिकी-संस्थानस्य अधिष्ठाता रक्षकदेवः',
    },
    sanctumNote: {
      en: 'Actual Garbhagriha Darshan · Sindoor Chola, Silver Mukut, Paan Garland & Twin Brass Gadas',
      hi: 'प्रत्यक्ष गर्भगृह दर्शन · सिन्दूर चोला, रजत मुकुट, पान पत्र माला एवं युगल कांस्य गदा',
      sa: 'प्रत्यक्षगर्भगृहदर्शनम् · सिन्दूरलेपनम्, रजतमुकुटम्, ताम्बूलपत्रमाला युगलगदा च',
    },
    description: {
      en: 'Revered as the compassionate protector (Rakshaka) of students, faculty, and residents, Shree Bal Hanuman presides in radiant vermilion sindoor chola adorned with a silver mukut, sacred Ram-naam betel leaf garlands, twin brass gadas, and flanking marble shrines for Ram Darbar and side deities. The complex preserves both the Puratan Mandir beneath the campus trees and the Nutan Mandir.',
      hi: 'विद्यार्थियों, आचार्यों एवं परिसर निवासियों के करुणामय रक्षक श्री बाल हनुमान यहाँ तेजस्वी सिन्दूर चोला, रजत मुकुट, राम-नाम अंकित पान-पत्र माला, युगल कांस्य गदा तथा दोनों ओर सुशोभित संगमरमर के देव-आलयों के मध्य विराजमान हैं। इस परिसर में पुरातन मन्दिर तथा नूतन मन्दिर दोनों ही श्रद्धापूर्वक संरक्षित हैं।',
      sa: 'छात्राणाम् आचार्याणां परिसरनिवासिनां च करुणामयरूपेण रक्षकः श्रीबालहनुमान् अत्र तेजस्विनि सिन्दूरशृङ्गारे रजतमुकुटेन, रामनामाङ्कित-ताम्बूलपत्रमालया, युगलकांस्यगदया पार्श्वस्थ-देवमण्डपैश्च सह विराजते। अस्मिन् परिसरे पुरातनमन्दिरं नूतनमन्दिरं च उभयमपि श्रद्धया संरक्षितं वर्तते।',
    },
    puratanNutanNote: {
      en: {
        puratanTitle: 'Puratan Mandir (Heritage Sanctum)',
        puratanText:
          'The original saffron-shikhara campus shrine inscribed with "प्रबिसि नगर कीजे सब काजा। हृदयँ राखि कोसलपुर राजा॥" standing peacefully beneath the trees.',
        nutanTitle: 'Nutan Mandir (Expanded Garbhagriha)',
        nutanText:
          'The expanded sanctum hosting daily sindoor-chola shringar, Ram Darbar & Ganesh darshan, twin brass gadas, and evening aarti.',
      },
      hi: {
        puratanTitle: 'पुरातन मन्दिर (मूल विरासत पीठ)',
        puratanText:
          'वृक्षों की छाया में स्थित मूल भगवा-शिखर पीठ, जिसके द्वार पर "प्रबिसि नगर कीजे सब काजा। हृदयँ राखि कोसलपुर राजा॥" अंकित है।',
        nutanTitle: 'नूतन मन्दिर (विस्तारित गर्भगृह)',
        nutanText:
          'विस्तारित भव्य गर्भगृह जहाँ नित्य सिन्दूर-चोला श्रृंगार, श्रीराम दरबार एवं गणेश दर्शन, युगल कांस्य गदा तथा संध्या आरती सम्पन्न होती है।',
      },
      sa: {
        puratanTitle: 'पुरातनमन्दिरम् (मूलविरासतपीठम्)',
        puratanText:
          'वृक्षच्छायायां स्थितं मूलशिखरपीठं यस्य द्वारे "प्रबिसि नगर कीजे सब काजा। हृदयँ राखि कोसलपुर राजा॥" इति अङ्कितम्।',
        nutanTitle: 'नूतनमन्दिरम् (विस्तारितगर्भगृहम्)',
        nutanText:
          'विस्तारितगर्भगृहं यत्र नित्यसिन्दूरशृङ्गारः, श्रीरामदरबारदर्शनं, युगलकांस्यगदा सन्ध्यारार्तिक्यं च सम्पन्नं भवति।',
      },
    },
    archivalSpecs: {
      deity: {
        en: 'Sri Bal Hanuman (Puratan & Nutan Vigraha)',
        hi: 'श्री बाल हनुमान (पुरातन एवं नूतन विग्रह)',
        sa: 'श्रीबालहनुमान् (पुरातन-नूतन-विग्रहौ)',
      },
      aartiTimes: '06:30 IST · 19:00 IST',
      primaryOffering: {
        en: 'Sindoor Chola, Ram-Naam Paan Mala, Marigold Garland & Boondi Laddoo',
        hi: 'सिन्दूर चोला, राम-नाम पान माला, गेंदा पुष्पमाला एवं बून्दी लड्डू प्रसाद',
        sa: 'सिन्दूरलेपनम्, रामनाम-ताम्बूलमाला, पुष्पमाला, मोदकप्रसादश्च',
      },
      sacredDay: {
        en: 'Tuesday, Saturday & Every Friday (Weekly Sundarkand Path at 19:30 IST)',
        hi: 'मंगलवार, शनिवार एवं शुक्रवार (साप्ताहिक सुन्दरकाण्ड पाठ सायं 07:30 बजे)',
        sa: 'भौमवासरः, शनिवासरः भृगुवासरश्च (साप्ताहिक-सुन्दरकाण्डपाठः सायं १९:३० वादने)',
      },
    },
    mantra: {
      devanagari:
        'मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम् । वातात्मजं वानरयूथमुख्यं श्रीरामदूतं शरणं प्रपद्ये ॥',
      transliteration:
        'Manojavam Marutatulyavegam Jitendriyam Buddhimatam Varishtham | Vatatmajam Vanarayuthamukhyam Sriramadutam Sharanam Prapadye ||',
      meaning: {
        en: 'I take refuge in the messenger of Sri Rama, swift as thought and the wind, master of the senses, foremost among the wise, son of Vayu and chief of the Vanara host.',
        hi: 'मन के समान तीव्र गति वाले, वायु के समान वेगवान, जितेन्द्रिय, बुद्धिमानों में श्रेष्ठ, पवनपुत्र एवं वानर सेना के प्रमुख श्रीरामदूत की मैं शरण लेता हूँ।',
        sa: 'मनस्तुल्यवेगं वायुसमानगतिं जितेन्द्रियं बुद्धिमतां श्रेष्ठं पवनसुतं श्रीरामदूतं हनुमन्तं शरणं गच्छामि।',
      },
    },
  },
  {
    id: 'mahadeva',
    index: '02',
    image: IMAGES.adhipatiMahadeva,
    imagePosition: 'object-center',
    name: {
      en: 'Adhipati Mahadeva Temple',
      hi: 'अधिपति महादेव मन्दिर',
      sa: 'अधिपति-महादेव-मन्दिरम्',
    },
    subtitle: {
      en: 'Sanctum of Cosmic Stillness, Rudrabhisheka & Supreme Knowledge',
      hi: 'परम शांति, रुद्राभिषेक एवं सर्वोच्च ज्ञान का शिव गर्भगृह',
      sa: 'परमशान्तेः रुद्राभिषेकस्य पराविद्यायाश्च शिवगर्भगृहम्',
    },
    sanctumNote: {
      en: 'Actual Sanctum Darshan · Shivalinga with Floral "ॐ" Rangoli, Marigold Torans & Trishul',
      hi: 'प्रत्यक्ष गर्भगृह दर्शन · पुष्प "ॐ" सज्जा, गेंदा तोरण एवं त्रिशूल सहित शिवलिंग',
      sa: 'प्रत्यक्षगर्भगृहदर्शनम् · पुष्प-ॐकार-अलंकरणं त्रिशूलं शिवलिङ्गं च',
    },
    description: {
      en: 'Enshrining the luminous dark Shivalinga on a golden jaladhari pedestal flanked by the sacred Trishul and framed by fresh marigold and white jasmine garlands, the Adhipati Mahadeva Temple is a serene sanctum of contemplation. On Shravan Mondays, Pradosh, and Maha Shivaratri, devotees adorn the marble floor with a fragrant floral Om (ॐ) and offer bilva patra and jalabhisheka.',
      hi: 'स्वर्णिम जलधारी पीठिका पर विराजित कृष्ण शिवलिंग, पावन त्रिशूल तथा गेंदा व श्वेत पुष्पमालाओं से सज्जित अधिपति महादेव मन्दिर गहन ध्यान एवं शांति का गर्भगृह है। श्रावण सोमवार, प्रदोष एवं महाशिवरात्रि पर श्रद्धालु संगमरमर प्रांगण में पुष्पों से पावन "ॐ" सजाते हैं तथा बिल्वपत्र व जलाभिषेक अर्पित करते हैं।',
      sa: 'सुवर्णजलधारीपीठे प्रतिष्ठितं कृष्णशिवलिङ्गं त्रिशूलं पुष्पतोरणानि च धारयत् अधिपति-महादेव-मन्दिरं ध्यानस्य परमं स्थानम् अस्ति। श्रावणसोमवासरेषु प्रदोषे महाशिवरात्रौ च भक्ताः पुष्पैः "ॐ" इति अलङ्कृत्य बिल्वपत्रं जलाभिषेकं च समर्पयन्ति।',
    },
    archivalSpecs: {
      deity: {
        en: 'Sri Adhipati Mahadeva (Shivalinga & Parivar Vigraha)',
        hi: 'श्री अधिपति महादेव (शिवलिंग एवं शिव परिवार)',
        sa: 'श्री-अधिपति-महादेवः (शिवलिङ्गं शिवपरिवारश्च)',
      },
      aartiTimes: '06:00 IST · 18:45 IST',
      primaryOffering: {
        en: 'Trifoliate Bilva Patra, Panchamrit Abhisheka, White & Marigold Garlands',
        hi: 'त्रिदल बिल्वपत्र, पंचामृत अभिषेक, श्वेत एवं गेंदा पुष्पमाला',
        sa: 'त्रिदलबिल्वपत्रम्, पञ्चामृताभिषेकः, श्वेत-गेंदापुष्पमाला च',
      },
      sacredDay: {
        en: 'Monday, Pradosh Vrat, Shravan Shiv Mahotsav & Maha Shivaratri',
        hi: 'सोमवार, प्रदोष व्रत, श्रावण शिव महोत्सव एवं महाशिवरात्रि',
        sa: 'सोमवासरः, प्रदोषव्रतम्, श्रावणशिवमहोत्सवः महाशिवरात्रिश्च',
      },
    },
    mantra: {
      devanagari:
        'ॐ नमः शम्भवाय च मयोभवाय च नमः शङ्कराय च मयस्कराय च नमः शिवाय च शिवतराय च ॥',
      transliteration:
        'Om Namah Shambhavaya Cha Mayobhavaya Cha Namah Shankaraya Cha Mayaskaraya Cha Namah Shivaya Cha Shivataraya Cha ||',
      meaning: {
        en: 'Salutations to the source of bliss and delight, to the bestower of welfare and harmony, to the auspicious Lord Shiva who is supreme goodness itself.',
        hi: 'कल्याण एवं आनन्द के मूल स्रोत शम्भु को नमस्कार, सुख और मंगल के कर्ता शंकर को नमस्कार, परम कल्याणस्वरूप शिव एवं शिवतर को नमस्कार।',
        sa: 'आनन्दस्य सुखस्य च स्रोते शम्भवे नमः, मङ्गलकर्त्रे शङ्कराय नमः, परमकल्याणस्वरूपाय शिवाय शिवतराय च नमः।',
      },
    },
  },
  {
    id: 'vilva_brksa',
    index: '03',
    image: IMAGES.tulsiCourtyard,
    secondaryImage: IMAGES.durgaPujo,
    imagePosition: 'object-center',
    name: {
      en: 'Sacred Vilva Brksa — Sthana of Mata Avahan',
      hi: 'पवित्र बिल्व वृक्ष — माता आवाहन का सिद्ध स्थान',
      sa: 'पवित्र-बिल्ववृक्षः — मातृ-आवाहनस्य सिद्धस्थानम्',
    },
    subtitle: {
      en: 'Living Botanical Altar Where the Ceremonial Avahan of Mata Takes Place',
      hi: 'जीवन्त पादप वेदी जहाँ भगवती माता का विधिवत आवाहन सम्पन्न होता है',
      sa: 'जीवन्त-वृक्षवेदी यत्र भगवत्याः मातुः विधिवत् आवाहनं क्रियते',
    },
    sanctumNote: {
      en: 'Sacred Temple Courtyard Trees · Mata Avahan Bodhan, Tulsi Vivah & Evening Deepdan',
      hi: 'पावन मन्दिर प्रांगण वृक्ष · माता आवाहन बोधन, तुलसी विवाह एवं संध्या दीपदान',
      sa: 'पावनमन्दिरप्राङ्गणवृक्षाः · मातृआवाहनबोधनम्, तुलसीविवाहः सन्ध्यादीपदानं च',
    },
    description: {
      en: 'Rooted in the shaded green courtyard right beside the temple shrines, the sacred Vilva Brksa (Bel tree) is venerated as the living abode of the Divine Mother. It is beneath these hallowed temple trees that the ceremonial Avahan (Bodhan) of Maa Durga is performed at the start of Sharadiya Durga Pujo, alongside community Tulsi Vivah and sacred evening lamp offerings.',
      hi: 'मन्दिर गर्भगृह के समीप हरित प्रांगण में स्थित पवित्र बिल्व वृक्ष को जगदम्बा माता के जीवन्त निवास के रूप में पूजा जाता है। इन्हीं पावन वृक्षों की छाया में शारदीय दुर्गा पूजो के शुभारम्भ पर माता का विधिवत आवाहन (बोधन), तुलसी विवाह तथा संध्या दीपदान सम्पन्न होते हैं।',
      sa: 'मन्दिरगर्भगृहसमीपे हरितप्राङ्गणे स्थितः पवित्रः बिल्ववृक्षः जगदम्बायाः जीवन्तनिवासत्वेन पूज्यते। अस्मिन्नेव पावनवृक्षमूले शारदीयदुर्गापूजायाः आरम्भे मातुः विधिवत् आवाहनं (बोधनम्), तुलसीविवाहः सन्ध्यादीपदानं च सम्पद्यन्ते।',
    },
    archivalSpecs: {
      deity: {
        en: 'Jagadamba Mata (Invoked at the Sacred Vilva Vriksha Vedi)',
        hi: 'जगदम्बा माता (पवित्र बिल्व वृक्ष वेदी पर आवाहित)',
        sa: 'जगदम्बा माता (पवित्र-बिल्ववृक्षवेद्याम् आवाहनाधिष्ठिता)',
      },
      aartiTimes: '06:15 IST · 18:30 IST',
      primaryOffering: {
        en: 'Crimson Hibiscus (Japa Pushpa), Kumkum, Kalava Thread & Clay Ghee Diyas',
        hi: 'लाल गुड़हल (जपा पुष्प), कुमकुम, रक्षासूत्र (कलावा) एवं घृत के मिट्टी दीप',
        sa: 'रक्तजपापुष्पम्, कुङ्कुमम्, रक्षासूत्रं, घृतपूर्ण-मृत्तिकादीपाश्च',
      },
      sacredDay: {
        en: 'Sharadiya Durga Shashthi Bodhan, Navaratri, Tulsi Vivah & Friday Sandhya',
        hi: 'शारदीय दुर्गा षष्ठी बोधन, नवरात्रि, तुलसी विवाह एवं शुक्रवार संध्या',
        sa: 'शारदीयदुर्गाषष्ठीबोधनम्, नवरात्रम्, तुलसीविवाहः भृगुवासरसन्ध्या च',
      },
    },
    mantra: {
      devanagari:
        'सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके । शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥',
      transliteration:
        'Sarvamangalamangalye Shive Sarvarthasadhike | Sharanye Tryambake Gauri Narayani Namostu Te ||',
      meaning: {
        en: 'Salutations to You, O Narayani, O Gauri, the auspiciousness of all that is auspicious, consort of Shiva, fulfiller of every noble purpose, and refuge of all beings.',
        hi: 'सब मंगलों में मंगलमयी, कल्याणस्वरूपिणी, सर्वार्थ सिद्ध करने वाली, शरणागतवत्सला त्र्यम्बके गौरी नारायणी! आपको हमारा प्रणाम है।',
        sa: 'सर्वमङ्गलानां मङ्गलस्वरूपे कल्याणमयि सर्वपुरुषार्थसाधिके शरणदात्रि त्र्यम्बके गौरि देवि नारायणि तुभ्यं नमः।',
      },
    },
  },
];

export const MANDAPAM_EVENTS: UtsavItem[] = [
  {
    id: 'sundarkand',
    image: IMAGES.sundarkandAarti,
    imagePosition: 'object-[center_30%]',
    season: {
      en: 'Weekly Friday Adhyayan · 19:30 IST',
      hi: 'साप्ताहिक शुक्रवार पारायण · सायं 07:30 बजे',
      sa: 'साप्ताहिक-भृगुवासर-पारायणम् · सायं १९:३० वादने',
    },
    title: {
      en: 'Weekly Friday Sundarkand Path & Hanuman Aarti',
      hi: 'साप्ताहिक शुक्रवार सुन्दरकाण्ड पाठ एवं हनुमान आरती',
      sa: 'साप्ताहिक-भृगुवासर-सुन्दरकाण्डपाठः हनुमदारार्तिक्यं च',
    },
    schedule: {
      en: 'Every Friday · 19:30 to 21:15 IST · Pothis Provided at Vyakaran Mandapam',
      hi: 'प्रत्येक शुक्रवार · सायं 07:30 से 09:15 बजे · व्याकरण मण्डपम् में पोथी उपलब्ध',
      sa: 'प्रत्येकस्मिन् भृगुवासरे · १९:३० तः २१:१५ पर्यन्तम् · ग्रन्थाः लभ्यन्ते',
    },
    description: {
      en: 'Every Friday evening, students, faculty, and families gather inside the Vyakaran Mandapam before the Sri Ram Darbar banner of Shree Bal Hanuman Mandir Trust IIT Indore for musical recitation of Sundarkand, followed by Aarti and Maha-Prasad.',
      hi: 'प्रत्येक शुक्रवार की संध्या को विद्यार्थी, आचार्य एवं परिवारजन "श्री बाल हनुमान मंदिर ट्रस्ट आई.आई.टी. इन्दौर" के व्याकरण मण्डपम् में सुन्दरकाण्ड के सामूहिक संगीतमय पाठ हेतु एकत्र होते हैं, जिसके पश्चात आरती एवं महाप्रसाद वितरण होता है।',
      sa: 'प्रत्येकभृगुवासरसन्ध्यायां छात्राः आचार्याः कुटुम्बजनाश्च व्याकरणमण्डपे गोस्वामीतुलसीदासविरचितस्य सुन्दरकाण्डस्य सामूहिकसङ्गीतमयपारायणाय सम्मिलन्ति, तदनन्तरम् आरार्तिक्यं महाप्रसादवितरणं च भवतः।',
    },
    highlights: {
      en: 'Collective Doha-Chaupai Chanting · Live Keyboard & Khartal · Maha-Prasad Seva',
      hi: 'सामूहिक दोहा-चौपाई गायन · संगीत संगत · महाप्रसाद सेवा',
      sa: 'सामूहिक-दोहा-चौपाई-गानम् · वाद्यसङ्गीतसमन्वयः · महाप्रसादसेवा',
    },
  },
  {
    id: 'ganesh_puja',
    image: IMAGES.ganeshPuja,
    imagePosition: 'object-[center_20%]',
    season: {
      en: 'Bhadrapada Shukla Chaturthi · Ganeshotsav',
      hi: 'भाद्रपद शुक्ल चतुर्थी · गणेशोत्सव',
      sa: 'भाद्रपद-शुक्ल-चतुर्थी · गणेशोत्सवः',
    },
    title: {
      en: 'Sarvajanik Sri Ganesh Puja Mahotsav',
      hi: 'सार्वजनिक श्री गणेश पूजा महोत्सव',
      sa: 'सार्वजनिक-श्रीगणेशपूजा-महोत्सवः',
    },
    schedule: {
      en: 'Multi-Day Campus Festival · Morning Atharvashirsha, Evening Aarti & Shobha Yatra',
      hi: 'बहु-दिवसीय परिसर उत्सव · प्रातः अथर्वशीर्ष पाठ, संध्या आरती एवं शोभायात्रा',
      sa: 'बहुदिवसीय-परिसरोत्सवः · प्रातः गणपत्यथर्वशीर्षपाठः सन्ध्यारार्तिक्यं शोभायात्रा च',
    },
    description: {
      en: 'Celebrating the Lord of Wisdom and Auspicious Beginnings inside the Vyakaran Mandapam with grand floral shringar, daily Atharvashirsha recitation, community modak prasad, and a vibrant student Shobha Yatra across campus.',
      hi: 'व्याकरण मण्डपम् में भव्य पुष्प श्रृंगार, नित्य गणपति अथर्वशीर्ष पाठ, मोदक प्रसाद एवं परिसर में विद्यार्थियों की हर्षोल्लासपूर्ण शोभायात्रा के साथ श्री गणेश उत्सव का भव्य आयोजन।',
      sa: 'व्याकरणमण्डपे भव्यपुष्पशृङ्गारेण, नित्यगणपत्यथर्वशीर्षपारायणेन, मोदकप्रसादेन परिसरशोभायात्रया च सह श्रीगणेशमहोत्सवः समाचर्यते।',
    },
    highlights: {
      en: 'Grand Ganesh Sthapana · Ganapati Atharvashirsha · Campus Shobha Yatra',
      hi: 'भव्य गणेश स्थापना · गणपति अथर्वशीर्ष · परिसर शोभायात्रा',
      sa: 'भव्यगणेशस्थापनम् · गणपत्यथर्वशीर्षपारायणम् · परिसरशोभायात्रा',
    },
  },
  {
    id: 'durga_pujo',
    image: IMAGES.durgaPujo,
    imagePosition: 'object-center',
    season: {
      en: 'Ashwin Shukla Paksha · Sharadiya Navaratri',
      hi: 'आश्विन शुक्ल पक्ष · शारदीय नवरात्रि',
      sa: 'आश्विन-शुक्लपक्षः · शारदीय-नवरात्रम्',
    },
    title: {
      en: 'Sharadiya Durga Pujo & Vilva Brksa Mata Avahan',
      hi: 'शारदीय दुर्गा पूजो एवं बिल्व वृक्ष माता आवाहन',
      sa: 'शारदीय-दुर्गापूजा बिल्ववृक्ष-मातृआवाहनं च',
    },
    schedule: {
      en: 'Maha Shashthi Bodhan to Vijayadashami · Pushpanjali, Dhunuchi Aarti & Bhog',
      hi: 'महाषष्ठी बोधन से विजयादशमी · पुष्पांजलि, धुनुची आरती एवं महाभोग',
      sa: 'महाषष्ठीबोधनात् विजयादशमीपर्यन्तम् · पुष्पाञ्जलिः धुनुची-आरार्तिक्यं भोगश्च',
    },
    description: {
      en: 'Beginning with the ceremonial Mata Avahan beneath the sacred Vilva Brksa, the IIT Indore community celebrates Sharadiya Durga Pujo in the Vyakaran Mandapam with Maa Durga, Lakshmi, Saraswati, Kartik, and Ganesh, Pushpanjali, Dhunuchi Aarti, and community bhog.',
      hi: 'पवित्र बिल्व वृक्ष के नीचे माता के विधिवत आवाहन (बोधन) से प्रारम्भ होकर व्याकरण मण्डपम् में माँ दुर्गा, लक्ष्मी, सरस्वती, कार्तिकेय एवं गणेश की भव्य प्रतिमाओं के साथ पुष्पांजलि, धुनुची आरती एवं सामूहिक भोग सम्पन्न होते हैं।',
      sa: 'पवित्रबिल्ववृक्षमूले मातुः विधिवत् आवाहनेन प्रारभ्य व्याकरणमण्डपे माँ दुर्गा-लक्ष्मी-सरस्वती-कार्तिकेय-गणेशप्रतिमानां पूजनं, पुष्पाञ्जलिः, धुनुची-आरार्तिक्यं सामूहिकभोगश्च सम्पद्यन्ते।',
    },
    highlights: {
      en: 'Vilva Vriksha Shashthi Bodhan · Morning Pushpanjali · Evening Dhunuchi Aarti',
      hi: 'बिल्व वृक्ष षष्ठी बोधन · प्रातःकालीन पुष्पांजलि · सायं धुनुची आरती',
      sa: 'बिल्ववृक्ष-षष्ठीबोधनम् · प्रातःपुष्पाञ्जलिः · सायं धुनुची-आरार्तिक्यम्',
    },
  },
  {
    id: 'kirtan_samagam',
    image: IMAGES.kirtanSamagam,
    imagePosition: 'object-center',
    season: {
      en: 'Akhand Ramayan, Ekadashi & Festival Eves',
      hi: 'अखण्ड रामायण, एकादशी एवं पर्व संध्या',
      sa: 'अखण्डरामायणम्, एकादशी पर्वसन्ध्या च',
    },
    title: {
      en: 'Kirtan Samagam & Akhand Ramayan Path',
      hi: 'कीर्तन समागम एवं अखण्ड रामायण पाठ',
      sa: 'कीर्तनसमागमः अखण्डरामायणपाठश्च',
    },
    schedule: {
      en: 'Congregational Sankirtan · Keyboard, Khartal & Devotional Chorus',
      hi: 'सामूहिक संकीर्तन · कीबोर्ड, करताल एवं भक्तिरस गायन',
      sa: 'सामूहिकसङ्कीर्तनम् · वाद्यसङ्गीतं भक्तिगानं च',
    },
    description: {
      en: 'Soulful congregational singing and 24-hour Akhand Ramayan Path bringing together students, staff, and faculty musicians inside the Vyakaran Mandapam, filling the campus near the Sports Complex with Nama-Sankirtan.',
      hi: 'क्रीड़ा संकुल के समीप व्याकरण मण्डपम् में विद्यार्थियों, कर्मचारियों एवं आचार्यों द्वारा २४ घण्टे का अखण्ड रामायण पाठ तथा भावपूर्ण सामूहिक नाम-संकीर्तन समागम।',
      sa: 'क्रीडासङ्कुलसमीपस्थे व्याकरणमण्डपे छात्रैः कर्मचारिभिः आचार्यैश्च मिलित्वा अखण्डरामायणपारायणं भावपूर्णः सामूहिक-नामसङ्कीर्तनसमागमश्च आयोज्यते।',
    },
    highlights: {
      en: '24-Hour Akhand Ramayan · Congregational Nama-Sankirtan · Campus Devotees',
      hi: '२४ घण्टे अखण्ड रामायण · सामूहिक नाम-संकीर्तन · परिसर श्रद्धालु वृन्द',
      sa: 'अखण्डरामायणपारायणम् · सामूहिकनामसङ्कीर्तनम् · परिसरभक्तवृन्दम्',
    },
  },
];

export interface SevaTier {
  id: string;
  amount: number;
  category: 'gau_seva' | 'sundarkand' | 'utsav' | 'nitya_puja';
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  impact: Record<Language, string>;
}

export const SEVA_TIERS: SevaTier[] = [
  {
    id: 'gograsa',
    amount: 501,
    category: 'gau_seva',
    title: {
      en: 'Nitya Gograsa & Green Fodder Seva',
      hi: 'नित्य गोग्रास एवं हरी घास सेवा',
      sa: 'नित्यगोग्रास-हरिततृण-सेवा',
    },
    subtitle: {
      en: 'Fresh green grass, jaggery (gud), and wholesome grain for our Gau Mata',
      hi: 'गौ माता हेतु ताजी हरी घास, गुड़ एवं पौष्टिक आहार का समर्पण',
      sa: 'गोमातुः कृते हरिततृणस्य गुडस्य पौष्टिकाहारस्य च समर्पणम्',
    },
    impact: {
      en: 'Provides 3 days of fresh organic fodder & mineral nourishment at the temple goshala',
      hi: 'मन्दिर गौशाला में ३ दिनों के ताजे हरे चारे एवं खनिज पोषण की व्यवस्था',
      sa: 'मन्दिरगोशालायां दिनत्रयस्य हरिततृणस्य पोषणस्य च व्यवस्था',
    },
  },
  {
    id: 'sundarkand_prasad',
    amount: 1100,
    category: 'sundarkand',
    title: {
      en: 'Friday Sundarkand Path & Prasad Sankalpa',
      hi: 'शुक्रवार सुन्दरकाण्ड पाठ एवं प्रसाद संकल्प',
      sa: 'भृगुवासर-सुन्दरकाण्डपाठ-प्रसादसङ्कल्पः',
    },
    subtitle: {
      en: 'Sponsor weekly Friday evening recitation diyas, floral garlands & Maha-Prasad',
      hi: 'साप्ताहिक शुक्रवार पाठ के दीप, पुष्पमाला एवं महाप्रसाद वितरण का संकल्प',
      sa: 'साप्ताहिक-भृगुवासरपाठस्य दीप-पुष्पमाला-महाप्रसादवितरणस्य सङ्कल्पः',
    },
    impact: {
      en: 'Supports floral shringar for Bal Hanuman and prasad for 80+ Friday attendees',
      hi: 'बाल हनुमान के पुष्प श्रृंगार एवं ८०+ भक्तों हेतु शुक्रवार प्रसाद की व्यवस्था',
      sa: 'बालहनुमते पुष्पशृङ्गारस्य ८०+ भक्तेभ्यः प्रसादस्य च व्यवस्था',
    },
  },
  {
    id: 'mandapam_utsav',
    amount: 2100,
    category: 'utsav',
    title: {
      en: 'Vyakaran Mandapam Utsav & Kirtan Nidhi',
      hi: 'व्याकरण मण्डपम् उत्सव एवं कीर्तन निधि',
      sa: 'व्याकरणमण्डप-उत्सव-कीर्तननिधिः',
    },
    subtitle: {
      en: 'Contribution toward Ganesh Puja, Sharadiya Durga Pujo & Kirtan Samagam',
      hi: 'गणेश पूजा, शारदीय दुर्गा पूजो एवं कीर्तन समागम आयोजन कोष में सहयोग',
      sa: 'गणेशपूजा-शारदीयदुर्गापूजा-कीर्तनसमागमायोजनकोषे योगदानम्',
    },
    impact: {
      en: 'Sustains sacred festival arrangements, Mata Avahan rituals & community bhog',
      hi: 'पर्व व्यवस्था, बिल्व वृक्ष माता आवाहन पूजन एवं सामूहिक भोग में सहयोग',
      sa: 'उत्सवव्यवस्थायां बिल्ववृक्ष-मातृआवाहनपूजने सामूहिकभोगे च सहयोगः',
    },
  },
  {
    id: 'abhisheka_nitya',
    amount: 5100,
    category: 'nitya_puja',
    title: {
      en: 'Sanctum Nitya Abhisheka & Akhanda Deepam',
      hi: 'गर्भगृह नित्य अभिषेक एवं अखण्ड दीप सेवा',
      sa: 'गर्भगृह-नित्याभिषेक-अखण्डदीपसेवा',
    },
    subtitle: {
      en: 'Supports daily Rudrabhisheka of Adhipati Mahadeva & pure cow-ghee lamps',
      hi: 'अधिपति महादेव के नित्य रुद्राभिषेक एवं शुद्ध गौ-घृत दीपों हेतु समर्पण',
      sa: 'अधिपतिमहादेवस्य नित्यरुद्राभिषेकाय शुद्धगोधृतदीपेभ्यश्च समर्पणम्',
    },
    impact: {
      en: 'Covers full-month pure ghee, sandalwood, bilva care & morning/evening aarti items',
      hi: 'पूरे मास के शुद्ध घृत, चन्दन, बिल्व वृक्ष सेवा एवं दोनों समय की आरती सामग्री',
      sa: 'सम्पूर्णमासस्य शुद्धघृत-चन्दन-बिल्ववृक्षसेवा-उभयकालारार्तिक्यसामग्रीव्यवस्था',
    },
  },
];

export const UI_COPY: Record<
  Language,
  {
    topBar: {
      brand: string;
      navShrines: string;
      navDarshan: string;
      navMandapam: string;
      navGauSeva: string;
      navVisit: string;
      ctaSeva: string;
    };
    utilityBar: {
      hoursLabel: string;
      hoursValue: string;
      fridayLabel: string;
      fridayValue: string;
      locationLabel: string;
      locationValue: string;
      welcomeNote: string;
    };
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      figureCaption: string;
      welcomeQuote: string;
      langPrompt: string;
    };
    shrinesSection: {
      kicker: string;
      title: string;
      intro: string;
      deityLabel: string;
      aartiLabel: string;
      offeringLabel: string;
      sacredDayLabel: string;
      enterDarshanBtn: string;
    };
    darshanSection: {
      kicker: string;
      title: string;
      intro: string;
      selectSanctum: string;
      actionDiya: string;
      actionDiyaActive: string;
      actionFlowers: string;
      actionBell: string;
      actionSankalpa: string;
      bellStatus: string;
      diyaCountLabel: string;
      pushpaCountLabel: string;
      sankalpaPlaceholderName: string;
      sankalpaPlaceholderGotra: string;
      sankalpaPlaceholderPrayer: string;
      sankalpaSubmit: string;
      sankalpaConfirmed: string;
    };
    mandapamSection: {
      kicker: string;
      title: string;
      intro: string;
      fridayBannerKicker: string;
      fridayBannerTitle: string;
      fridayBannerDesc: string;
      fridayJoinBtn: string;
      fridayJoinedMsg: string;
      filterAll: string;
      filterWeekly: string;
      filterFestivals: string;
      figureCaption: string;
    };
    gauSevaSection: {
      kicker: string;
      title: string;
      subtitle: string;
      description1: string;
      description2: string;
      scheduleTitle: string;
      morningGograsa: string;
      eveningGograsa: string;
      dietLabel: string;
      dietValue: string;
      bookGograsaBtn: string;
      figureCaption: string;
    };
    donationSection: {
      kicker: string;
      title: string;
      intro: string;
      selectSevaLabel: string;
      customAmountLabel: string;
      devoteeNameLabel: string;
      devoteeNamePlaceholder: string;
      gotraLabel: string;
      gotraPlaceholder: string;
      campusRoleLabel: string;
      roleStudent: string;
      roleFaculty: string;
      roleAlumni: string;
      roleVisitor: string;
      sankalpaDateLabel: string;
      prayerNoteLabel: string;
      prayerNotePlaceholder: string;
      submitBtn: string;
      receiptTitle: string;
      receiptSubtitle: string;
      receiptIdLabel: string;
      receiptNewBtn: string;
    };
    visitSection: {
      kicker: string;
      title: string;
      intro: string;
      landmarkTitle: string;
      landmarkText: string;
      hoursTitle: string;
      hoursMorning: string;
      hoursEvening: string;
      etiquetteTitle: string;
      etiquetteText: string;
      footerMantra: string;
      footerSub: string;
    };
  }
> = {
  en: {
    topBar: {
      brand: 'IIT Indore Mandir Complex',
      navShrines: 'Sacred Shrines',
      navDarshan: 'Virtual Darshan',
      navMandapam: 'Vyakaran Mandapam',
      navGauSeva: 'Gau Seva',
      navVisit: 'Visit Grounds',
      ctaSeva: 'Offer Seva',
    },
    utilityBar: {
      hoursLabel: 'Daily Darshan',
      hoursValue: '06:00–12:00 & 16:30–21:00 IST',
      fridayLabel: 'Friday Sundarkand Path',
      fridayValue: '19:30 IST at Vyakaran Mandapam',
      locationLabel: 'Campus Location',
      locationValue: 'Near Sports Complex, IIT Indore, Simrol',
      welcomeNote: 'Open to all students, faculty, families & visitors',
    },
    hero: {
      kicker: 'IIT INDORE CAMPUS SANCTUARY · SIMROL, MADHYA PRADESH',
      title: 'A Sacred Oasis of Devotion, Contemplation, and Seva',
      subtitle:
        'Home to the Rakshaka Bal Hanuman Puratan and Nutan Mandir, Adhipati Mahadeva Temple, the sacred Vilva Brksa of Mata Avahan, the Vyakaran Mandapam, and our temple Gau Mata near the Sports Complex.',
      primaryCta: 'Enter Virtual Darshan',
      secondaryCta: 'Explore Sacred Shrines',
      figureCaption:
        'Left: Puratan Mandir exterior under the campus trees ("प्रबिसि नगर कीजे सब काजा। हृदयँ राखि कोसलपुर राजा॥") · Right: Shree Bal Hanuman Garbhagriha Darshan.',
      welcomeQuote:
        '“Everyone is welcome to visit, sit in quiet reflection, join the Friday evening Sundarkand chorus, and offer prayers at our sacred grounds.”',
      langPrompt: 'Language',
    },
    shrinesSection: {
      kicker: 'CHAPTER I · THE THREE SACRED SANCTUMS',
      title: 'Presiding Deities & Living Altars',
      intro:
        'Each sanctum within the complex embodies a distinct spiritual presence—from the protective grace of Bal Hanuman in both historic and expanded shrines, to the meditative stillness of Adhipati Mahadeva and the living botanical altar of the Vilva Brksa.',
      deityLabel: 'Presiding Presence',
      aartiLabel: 'Daily Aarti Schedule',
      offeringLabel: 'Traditional Offerings',
      sacredDayLabel: 'Auspicious Observances',
      enterDarshanBtn: 'Perform Virtual Darshan of this Sanctum',
    },
    darshanSection: {
      kicker: 'CHAPTER II · INTERACTIVE SANCTUM EXPERIENCE',
      title: 'Nitya Virtual Darshan & Digital Sankalpa',
      intro:
        'For alumni, travelling researchers, parents, and campus residents seeking a moment of quiet connection from afar—select a sanctum below to kindle a ghee lamp, offer fresh petals, ring the sanctum bell, and recite the presiding mantra.',
      selectSanctum: 'Select Sanctum for Darshan',
      actionDiya: 'Kindle Ghee Deepam',
      actionDiyaActive: 'Deepam Lit in Sanctum',
      actionFlowers: 'Offer Pushpanjali',
      actionBell: 'Ring Sanctum Ghanta',
      actionSankalpa: 'Record Prayer Sankalpa',
      bellStatus: 'Sacred resonance invoked — Om Shanti',
      diyaCountLabel: 'Lamps Offered Today',
      pushpaCountLabel: 'Floral Offerings Today',
      sankalpaPlaceholderName: 'Your Name (e.g. Aarav Sharma)',
      sankalpaPlaceholderGotra: 'Gotra or Family Lineage (Optional)',
      sankalpaPlaceholderPrayer:
        'Personal prayer or thanksgiving for the sanctum register...',
      sankalpaSubmit: 'Offer Prayer to Sanctum Register',
      sankalpaConfirmed:
        'Your prayer Sankalpa has been reverently recorded before the sanctum.',
    },
    mandapamSection: {
      kicker: 'CHAPTER III · VYAKARAN MANDAPAM & SATSANG',
      title: 'Vyakaran Mandapam — Pavilion of Puja, Path & Kirtan',
      intro:
        'Adjoining the temple courtyard stands the Vyakaran Mandapam (व्याकरण मण्डपम), our community ceremonial hall where students, faculty, and families gather for Ganesh Puja, Sharadiya Durga Pujo, Kirtan Samagam, Akhand Ramayan, and the weekly Friday Sundarkand Path.',
      fridayBannerKicker: 'WEEKLY CONGREGATION · EVERY FRIDAY AT 19:30 IST',
      fridayBannerTitle: 'Weekly Sundarkand Path at Vyakaran Mandapam',
      fridayBannerDesc:
        'Every Friday evening, Vyakaran Mandapam resonates with collective recitation of Sundarkand before Rakshaka Bal Hanuman. Pothis are provided at the hall, followed by Maha-Aarti and boondi prasad.',
      fridayJoinBtn: 'Register Attendance / Prasad Seva for This Friday',
      fridayJoinedMsg:
        'Registered for Friday Sundarkand Path (19:30 IST) · Welcome to Vyakaran Mandapam',
      filterAll: 'All Gatherings',
      filterWeekly: 'Weekly Friday Path',
      filterFestivals: 'Pujas & Kirtan Samagam',
      figureCaption:
        'Devotees gathered at Vyakaran Mandapam (व्याकरण मण्डपम) inside the IIT Indore Mandir Complex.',
    },
    gauSevaSection: {
      kicker: 'CHAPTER IV · TEMPLE GOSHALA & COMPASSION IN ACTION',
      title: 'Gau Mata Seva — Nurturing Our Sacred Cow',
      subtitle:
        'Daily Gograsa, Fresh Green Fodder & Gentle Care at the Mandir Courtyard',
      description1:
        'Our Mandir Complex is blessed with the gentle presence of Gau Mata, lovingly cared for by students, staff, and resident families. In the Indian spiritual tradition, serving Gau Mata with fresh green grass, jaggery (gud), and clean water is revered as an act of direct gratitude to nature and dharma.',
      description2:
        'Visitors heading past the Sports Complex often pause by the temple courtyard in the morning and late afternoon to offer Gograsa by hand and receive her tranquil blessings.',
      scheduleTitle: 'Daily Gau Seva & Gograsa Timings',
      morningGograsa: 'Morning Gograsa & Fresh Fodder: 07:00 – 09:30 IST',
      eveningGograsa: 'Evening Go-Arati & Gud-Roti Seva: 17:00 – 18:30 IST',
      dietLabel: 'Permitted Hand-Offerings',
      dietValue:
        'Fresh green grass, organic jaggery (gud), soaked gram, and seasonal bananas',
      bookGograsaBtn: 'Sponsor Gau Mata Fodder & Gograsa Seva (₹501)',
      figureCaption:
        'Sacred Vedic Gau Vandana — Served daily at the IIT Indore Mandir Complex near the Sports Complex.',
    },
    donationSection: {
      kicker: 'CHAPTER V · SEVA & DONATION PORTAL',
      title: 'Offer Seva & Sustain Our Sacred Grounds',
      intro:
        'Every contribution directly supports the daily upkeep of the Rakshaka Bal Hanuman Puratan & Nutan Mandir, Adhipati Mahadeva abhisheka, Vilva Brksa deepam offerings, Vyakaran Mandapam festivals, and nutritious fodder for our Gau Mata.',
      selectSevaLabel: '1. Choose a Sacred Seva Sankalpa',
      customAmountLabel: 'Or Enter Custom Dakshina Amount (₹)',
      devoteeNameLabel: '2. Devotee / Karta Full Name',
      devoteeNamePlaceholder: 'Enter full name for Sankalpa & receipt',
      gotraLabel: 'Gotra (Optional)',
      gotraPlaceholder: 'e.g. Kashyapa, Bharadwaja, Vashishtha',
      campusRoleLabel: 'Affiliation with IIT Indore',
      roleStudent: 'Student / Scholar',
      roleFaculty: 'Faculty / Staff',
      roleAlumni: 'Alumni',
      roleVisitor: 'Well-Wisher / Visitor',
      sankalpaDateLabel: 'Preferred Sankalpa Date',
      prayerNoteLabel: 'Dedication or Occasion (Optional)',
      prayerNotePlaceholder:
        'e.g. Friday Sundarkand Prasad, Birthday Gograsa, Family Well-being',
      submitBtn: 'Complete Seva Sankalpa & Generate Official Receipt',
      receiptTitle: 'Seva Sankalpa Patra — Official Acknowledgement',
      receiptSubtitle:
        'Shree Bal Hanuman Mandir Trust, IIT Indore · Near Sports Complex, Simrol',
      receiptIdLabel: 'Sankalpa Reference No.',
      receiptNewBtn: 'Make Another Seva Offering',
    },
    visitSection: {
      kicker: 'CHAPTER VI · VISITOR GUIDE & CAMPUS LOCATION',
      title: 'Everyone Is Welcome at Our Sacred Grounds',
      intro:
        'Situated in a serene green pocket adjacent to the IIT Indore Sports Complex, the Mandir Complex is open to all students, faculty, staff, parents, and guests visiting the Simrol campus.',
      landmarkTitle: 'Location & Campus Approach',
      landmarkText:
        'Adjacent to the Sports Complex, Indian Institute of Technology Indore, Khandwa Road, Simrol, Madhya Pradesh 453552. A 3-minute walk from the hostel and sports avenue.',
      hoursTitle: 'Sanctum Opening Hours',
      hoursMorning: 'Morning Session: 06:00 – 12:00 IST (Mangala Aarti at 06:15 IST)',
      hoursEvening: 'Evening Session: 16:30 – 21:00 IST (Sandhya Aarti at 19:00 IST)',
      etiquetteTitle: 'Sacred Courtyard Etiquette',
      etiquetteText:
        'Footwear racks and water taps for washing hands and feet are provided outside the main entrance. Everyone is warmly welcome to sit in silence, read sacred texts in the Vyakaran Mandapam, or feed fresh grass to Gau Mata.',
      footerMantra:
        'सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः । सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥',
      footerSub:
        'IIT Indore Mandir Complex · Rakshaka Bal Hanuman · Adhipati Mahadeva · Vilva Brksa · Vyakaran Mandapam · Gau Seva',
    },
  },
  hi: {
    topBar: {
      brand: 'भा.प्रौ.सं. इन्दौर मन्दिर परिसर',
      navShrines: 'पवित्र देवालय',
      navDarshan: 'डिजिटल दर्शन',
      navMandapam: 'व्याकरण मण्डपम्',
      navGauSeva: 'गौ माता सेवा',
      navVisit: 'दर्शन मार्गदर्शिका',
      ctaSeva: 'सेवा समर्पण',
    },
    utilityBar: {
      hoursLabel: 'नित्य दर्शन समय',
      hoursValue: 'प्रातः 06:00–12:00 एवं सायं 04:30–09:00',
      fridayLabel: 'शुक्रवार सुन्दरकाण्ड पाठ',
      fridayValue: 'सायं 07:30 बजे · व्याकरण मण्डपम्',
      locationLabel: 'परिसर स्थान',
      locationValue: 'क्रीड़ा संकुल (स्पोर्ट्स कॉम्प्लेक्स) के समीप, आईआईटी इन्दौर',
      welcomeNote: 'सभी विद्यार्थियों, आचार्यों, परिवारों एवं आगन्तुकों का हार्दिक स्वागत है',
    },
    hero: {
      kicker: 'भा.प्रौ.सं. इन्दौर आध्यात्मिक परिसर · सिमरोल, मध्य प्रदेश',
      title: 'भक्ति, आत्मचिन्तन एवं सेवा का पावन तपोवन',
      subtitle:
        'क्रीड़ा संकुल के समीप स्थित इस पावन परिसर में रक्षक बाल हनुमान पुरातन एवं नूतन मन्दिर, अधिपति महादेव मन्दिर, माता आवाहन का पवित्र बिल्व वृक्ष, भव्य व्याकरण मण्डपम् तथा हमारी पूज्या गौ माता विराजमान हैं।',
      primaryCta: 'डिजिटल दर्शन प्रारम्भ करें',
      secondaryCta: 'पावन देवालय देखें',
      figureCaption:
        'बाएँ: परिसर वृक्षों की छाया में पुरातन मन्दिर ("प्रबिसि नगर कीजे सब काजा। हृदयँ राखि कोसलपुर राजा॥") · दाएँ: श्री बाल हनुमान गर्भगृह दर्शन।',
      welcomeQuote:
        '“हमारे पावन प्रांगण में पधारने, ध्यानमग्न होने, शुक्रवार सुन्दरकाण्ड पाठ में सहभागी बनने तथा प्रार्थना अर्पित करने हेतु आप सभी का सादर स्वागत है।”',
      langPrompt: 'भाषा',
    },
    shrinesSection: {
      kicker: 'अध्याय १ · तीन प्रमुख पावन देवालय',
      title: 'अधिष्ठाता देव विग्रह एवं जीवन्त वेदियाँ',
      intro:
        'मन्दिर परिसर का प्रत्येक गर्भगृह एक विशिष्ट आध्यात्मिक ऊर्जा का केन्द्र है—पुरातन एवं नूतन मन्दिर में रक्षक बाल हनुमान की अभय कृपा, अधिपति महादेव की ध्यानमयी शांति तथा पवित्र बिल्व वृक्ष के नीचे जगदम्बा माता का जीवन्त आवाहन स्थल।',
      deityLabel: 'अधिष्ठाता देवता',
      aartiLabel: 'नित्य आरती समय',
      offeringLabel: 'पारम्परिक अर्पण सामग्री',
      sacredDayLabel: 'विशेष पर्व एवं वार',
      enterDarshanBtn: 'इस गर्भगृह का डिजिटल दर्शन एवं पूजन करें',
    },
    darshanSection: {
      kicker: 'अध्याय २ · प्रत्यक्ष डिजिटल गर्भगृह अनुभव',
      title: 'नित्य वर्चुअल दर्शन एवं डिजिटल संकल्प',
      intro:
        'दूरस्थ पूर्व-छात्रों (एलुमनाई), शोधार्थियों, अभिभावकों एवं परिसर निवासियों के लिए—नीचे किसी भी पावन गर्भगृह का चयन कर घृत दीप प्रज्वलित करें, पुष्पांजलि अर्पित करें, घण्टा नाद करें तथा मूल मन्त्र का पाठ करें।',
      selectSanctum: 'दर्शन हेतु गर्भगृह चुनें',
      actionDiya: 'घृत दीप प्रज्वलित करें',
      actionDiyaActive: 'गर्भगृह में दीप प्रज्वलित है',
      actionFlowers: 'पुष्पांजलि अर्पित करें',
      actionBell: 'मन्दिर घण्टा बजाएँ',
      actionSankalpa: 'प्रार्थना संकल्प लिखें',
      bellStatus: 'पावन घण्टा नाद गुंजित — ॐ शान्तिः',
      diyaCountLabel: 'आज प्रज्वलित दीप',
      pushpaCountLabel: 'आज अर्पित पुष्पांजलि',
      sankalpaPlaceholderName: 'आपका शुभ नाम (उदा. आरव शर्मा)',
      sankalpaPlaceholderGotra: 'गोत्र अथवा कुल (ऐच्छिक)',
      sankalpaPlaceholderPrayer:
        'गर्भगृह पंजिका हेतु अपनी प्रार्थना अथवा मनोकामना लिखें...',
      sankalpaSubmit: 'गर्भगृह पंजिका में प्रार्थना समर्पित करें',
      sankalpaConfirmed:
        'आपका प्रार्थना संकल्प श्रद्धापूर्वक गर्भगृह के समक्ष अंकित कर लिया गया है।',
    },
    mandapamSection: {
      kicker: 'अध्याय ३ · व्याकरण मण्डपम् एवं सत्संग',
      title: 'व्याकरण मण्डपम् — पूजा, पारायण एवं कीर्तन का पावन मण्डप',
      intro:
        'मुख्य प्रांगण से सटा हुआ व्याकरण मण्डपम् परिसर के सामूहिक उत्सवों का केन्द्र है—यहाँ गणेश पूजा, शारदीय दुर्गा पूजो, संगीतमय कीर्तन समागम, अखण्ड रामायण पाठ तथा प्रत्येक शुक्रवार को साप्ताहिक सुन्दरकाण्ड पाठ श्रद्धापूर्वक सम्पन्न होते हैं।',
      fridayBannerKicker: 'साप्ताहिक पारायण · प्रत्येक शुक्रवार सायं 07:30 बजे',
      fridayBannerTitle: 'व्याकरण मण्डपम् में साप्ताहिक सुन्दरकाण्ड पाठ',
      fridayBannerDesc:
        'प्रत्येक शुक्रवार की संध्या को रक्षक बाल हनुमान के समक्ष व्याकरण मण्डपम् सामूहिक सुन्दरकाण्ड पाठ से गूँज उठता है। मण्डप में पाठ हेतु पोथियाँ उपलब्ध रहती हैं तथा समापन पर महाआरती एवं बून्दी प्रसाद वितरित किया जाता है।',
      fridayJoinBtn: 'इस शुक्रवार सुन्दरकाण्ड उपस्थिति / प्रसाद सेवा दर्ज करें',
      fridayJoinedMsg:
        'शुक्रवार सुन्दरकाण्ड पाठ (सायं 07:30) हेतु पंजीकृत · व्याकरण मण्डपम् में स्वागत है',
      filterAll: 'सभी आयोजन',
      filterWeekly: 'साप्ताहिक शुक्रवार पाठ',
      filterFestivals: 'पर्व पूजा एवं कीर्तन समागम',
      figureCaption:
        'आईआईटी इन्दौर मन्दिर परिसर के व्याकरण मण्डपम् में एकत्रित श्रद्धालु वृन्द।',
    },
    gauSevaSection: {
      kicker: 'अध्याय ४ · मन्दिर गौशाला एवं जीवन्त करुणा',
      title: 'गौ माता सेवा — हमारी पूज्या गौ माता का संरक्षण',
      subtitle: 'मन्दिर प्रांगण में नित्य गोग्रास, ताजी हरी घास एवं स्नेहपूर्ण सेवा',
      description1:
        'हमारे मन्दिर परिसर में सौम्य एवं वात्सल्यमयी गौ माता विराजमान हैं, जिनकी सेवा विद्यार्थी, कर्मचारी एवं परिसर के परिवारजन बड़े स्नेह से करते हैं। भारतीय आध्यात्मिक परम्परा में गौ माता को ताजी हरी घास, गुड़ एवं स्वच्छ जल अर्पित करना धर्म और प्रकृति के प्रति प्रत्यक्ष कृतज्ञता माना गया है।',
      description2:
        'क्रीड़ा संकुल के मार्ग से गुजरने वाले श्रद्धालु प्रातः एवं सायंकाल मन्दिर प्रांगण में रुककर अपने हाथों से गोग्रास अर्पित करते हैं और गौ माता का शांत आशीर्वाद प्राप्त करते हैं।',
      scheduleTitle: 'नित्य गौ सेवा एवं गोग्रास समय',
      morningGograsa: 'प्रातःकालीन गोग्रास एवं हरी घास: प्रातः 07:00 – 09:30 बजे',
      eveningGograsa: 'सायंकालीन गौ-आरती एवं गुड़-रोटी सेवा: सायं 05:00 – 06:30 बजे',
      dietLabel: 'हस्त-अर्पण हेतु उपयुक्त आहार',
      dietValue: 'ताजी हरी घास, शुद्ध गुड़, भीगा चना एवं मौसमी केले',
      bookGograsaBtn: 'गौ माता चारा एवं गोग्रास सेवा संकल्प लें (₹501)',
      figureCaption:
        'वैदिक गौ वन्दना — क्रीड़ा संकुल के समीप आईआईटी इन्दौर मन्दिर परिसर में नित्य गौ सेवा।',
    },
    donationSection: {
      kicker: 'अध्याय ५ · सेवा एवं दान पोर्टल',
      title: 'सेवा समर्पण करें एवं पावन परिसर के सहभागी बनें',
      intro:
        'आपका प्रत्येक सहयोग रक्षक बाल हनुमान पुरातन एवं नूतन मन्दिर के नित्य श्रृंगार, अधिपति महादेव अभिषेक, बिल्व वृक्ष दीपदान, व्याकरण मण्डपम् के पर्वों तथा गौ माता के पौष्टिक चारे में प्रत्यक्ष रूप से प्रयुक्त होता है।',
      selectSevaLabel: '१. पावन सेवा संकल्प चुनें',
      customAmountLabel: 'अथवा इच्छित दक्षिणा राशि दर्ज करें (₹)',
      devoteeNameLabel: '२. श्रद्धालु / कर्ता का पूरा नाम',
      devoteeNamePlaceholder: 'संकल्प एवं रसीद हेतु पूरा नाम लिखें',
      gotraLabel: 'गोत्र (ऐच्छिक)',
      gotraPlaceholder: 'उदा. कश्यप, भारद्वाज, वशिष्ठ',
      campusRoleLabel: 'भा.प्रौ.सं. इन्दौर से सम्बन्ध',
      roleStudent: 'विद्यार्थी / शोधार्थी',
      roleFaculty: 'आचार्य / कर्मचारी',
      roleAlumni: 'पूर्व छात्र (एलुमनाई)',
      roleVisitor: 'शुभचिन्तक / आगन्तुक',
      sankalpaDateLabel: 'अभीष्ट संकल्प तिथि',
      prayerNoteLabel: 'संकल्प उद्देश्य अथवा अवसर (ऐच्छिक)',
      prayerNotePlaceholder:
        'उदा. शुक्रवार सुन्दरकाण्ड प्रसाद, जन्मदिवस गोग्रास, परिवार कल्याण',
      submitBtn: 'सेवा संकल्प पूर्ण करें एवं आधिकारिक संकल्प पत्र प्राप्त करें',
      receiptTitle: 'सेवा संकल्प पत्र — आधिकारिक पावती',
      receiptSubtitle:
        'श्री बाल हनुमान मंदिर ट्रस्ट, आईआईटी इन्दौर · क्रीड़ा संकुल के समीप, सिमरोल',
      receiptIdLabel: 'संकल्प सन्दर्भ क्रमांक',
      receiptNewBtn: 'एक अन्य सेवा समर्पण करें',
    },
    visitSection: {
      kicker: 'अध्याय ६ · आगन्तुक मार्गदर्शिका एवं परिसर स्थान',
      title: 'हमारे पावन प्रांगण में आप सभी का स्वागत है',
      intro:
        'भा.प्रौ.सं. इन्दौर के क्रीड़ा संकुल (स्पोर्ट्स कॉम्प्लेक्स) के समीप हरित वातावरण में स्थित यह मन्दिर परिसर सभी विद्यार्थियों, आचार्यों, कर्मचारियों, अभिभावकों एवं अतिथियों के लिए सदैव खुला है।',
      landmarkTitle: 'स्थान एवं परिसर मार्ग',
      landmarkText:
        'क्रीड़ा संकुल के समीप, भारतीय प्रौद्योगिकी संस्थान इन्दौर, खण्डवा रोड, सिमरोल, मध्य प्रदेश ४५३५५२। छात्रावास एवं क्रीड़ा मार्ग से मात्र ३ मिनट की पैदल दूरी पर।',
      hoursTitle: 'मन्दिर दर्शन समय',
      hoursMorning: 'प्रातः सत्र: 06:00 – 12:00 बजे (मंगला आरती प्रातः 06:15 बजे)',
      hoursEvening: 'सायं सत्र: 04:30 – 09:00 बजे (संध्या आरती सायं 07:00 बजे)',
      etiquetteTitle: 'प्रांगण मर्यादा एवं सुविधाएँ',
      etiquetteText:
        'मुख्य प्रवेश द्वार के बाहर पादुका स्टैण्ड एवं हाथ-पैर धोने हेतु स्वच्छ जल की व्यवस्था है। सभी श्रद्धालु शांत ध्यान, व्याकरण मण्डपम् में स्वाध्याय अथवा गौ माता को हरी घास खिलाने हेतु सादर आमन्त्रित हैं।',
      footerMantra:
        'सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः । सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥',
      footerSub:
        'भा.प्रौ.सं. इन्दौर मन्दिर परिसर · रक्षक बाल हनुमान · अधिपति महादेव · बिल्व वृक्ष · व्याकरण मण्डपम् · गौ सेवा',
    },
  },
  sa: {
    topBar: {
      brand: 'भा.प्रौ.सं. इन्दौर-मन्दिरपरिसरः',
      navShrines: 'पवित्रदेवालयाः',
      navDarshan: 'प्रत्यक्षदर्शनम्',
      navMandapam: 'व्याकरणमण्डपम्',
      navGauSeva: 'गोमातृसेवा',
      navVisit: 'तीर्थमार्गदर्शिका',
      ctaSeva: 'सेवासमर्पणम्',
    },
    utilityBar: {
      hoursLabel: 'नित्यदर्शनकालः',
      hoursValue: 'प्रातः ०६:००–१२:०० तथा सायं १६:३०–२१:००',
      fridayLabel: 'भृगुवासर-सुन्दरकाण्डपाठः',
      fridayValue: 'सायं १९:३० वादने · व्याकरणमण्डपे',
      locationLabel: 'परिसरस्थानम्',
      locationValue: 'क्रीडासङ्कुलसमीपे, भारतीय-प्रौद्योगिकी-संस्थानम् इन्दौरम्',
      welcomeNote: 'सर्वेषां छात्राणाम् आचार्याणां कुटुम्बजनानाम् आगन्तुकानां च स्वागतम्',
    },
    hero: {
      kicker: 'भारतीय-प्रौद्योगिकी-संस्थानम् इन्दौरम् · सिमरोल-तपोवनपरिसरः',
      title: 'भक्तेः स्वाध्यायस्य गोसेवायाश्च पावनं तपोवनम्',
      subtitle:
        'क्रीडासङ्कुलसमीपस्थे अस्मिन् पावने परिसरे रक्षक-बालहनुमत् पुरातन-नूतन-मन्दिरम्, अधिपति-महादेव-मन्दिरम्, मातृ-आवाहनस्य पवित्र-बिल्ववृक्षः, व्याकरणमण्डपं पूज्या गोमाता च विराजन्ते।',
      primaryCta: 'प्रत्यक्षदर्शनं प्रारभताम्',
      secondaryCta: 'पवित्रदेवालयान् पश्यत',
      figureCaption:
        'वामे: परिसरवृक्षच्छायायां पुरातनमन्दिरम् · दक्षिणे: श्रीबालहनुमत्-गर्भगृहदर्शनम्।',
      welcomeQuote:
        '“अस्माकं पावनप्राङ्गणे आगमनाय, ध्यानोपवेशनाय, भृगुवासर-सुन्दरकाण्डपारायणे सहभागितायै प्रार्थनासमर्पणाय च सर्वे सादरं आमन्त्रिताः सन्ति।”',
      langPrompt: 'भाषा',
    },
    shrinesSection: {
      kicker: 'प्रथमोऽध्यायः · त्रीणि पवित्रगर्भगृहाणि',
      title: 'अधिष्ठातृदेवताः जीवन्तवेद्यश्च',
      intro:
        'मन्दिरपरिसरस्य प्रत्येकं गर्भगृहं विशिष्टाम् आध्यात्मिकशक्तिं धारयति—पुरातन-नूतन-मन्दिरयोः रक्षकबालहनुमतः अभयकृपा, अधिपतिमहादेवस्य ध्यानमयी शान्तिः, पवित्रबिल्ववृक्षमूले च जगदम्बायाः मातुः जीवन्तम् आवाहनस्थानम्।',
      deityLabel: 'अधिष्ठातृदेवता',
      aartiLabel: 'नित्य-आरार्तिक्यकालः',
      offeringLabel: 'पारम्परिकपूजाद्रव्याणि',
      sacredDayLabel: 'पुण्यतिथयः वासराश्च',
      enterDarshanBtn: 'अस्य गर्भगृहस्य डिजिटल-दर्शनं पूजनं च कुरुत',
    },
    darshanSection: {
      kicker: 'द्वितीयोऽध्यायः · डिजिटल-गर्भगृह-दर्शनम्',
      title: 'नित्य-वर्चुअल-दर्शनं डिजिटल-सङ्कल्पश्च',
      intro:
        'दूरे स्थितानां पूर्वछात्राणां शोधच्छात्राणां पितृणां परिसरनिवासिनां च कृते—अधः गर्भगृहं चित्वा घृतदीपं प्रज्वालयत, पुष्पाञ्जलिं समर्पयत, घण्टानादं कुरुत मूलमन्त्रं च पठत।',
      selectSanctum: 'दर्शनाय गर्भगृहं चिनुत',
      actionDiya: 'घृतदीपं प्रज्वालयत',
      actionDiyaActive: 'गर्भगृहे दीपः प्रज्वालितः',
      actionFlowers: 'पुष्पाञ्जलिं समर्पयत',
      actionBell: 'घण्टानादं कुरुत',
      actionSankalpa: 'प्रार्थनासङ्कल्पं लिखत',
      bellStatus: 'पवित्रघण्टानादः ध्वनितः — ॐ शान्तिः',
      diyaCountLabel: 'अद्य प्रज्वालिताः दीपाः',
      pushpaCountLabel: 'अद्य समर्पिताः पुष्पाञ्जलयः',
      sankalpaPlaceholderName: 'भवतः शुभनाम (यथा आरव शर्मा)',
      sankalpaPlaceholderGotra: 'गोत्रम् अथवा कुलम् (ऐच्छिकम्)',
      sankalpaPlaceholderPrayer:
        'गर्भगृहपञ्जिकायाम् आत्मनः प्रार्थनाम् अथवा कल्याणसङ्कल्पं लिखत...',
      sankalpaSubmit: 'गर्भगृहपञ्जिकायां प्रार्थनां समर्पयत',
      sankalpaConfirmed:
        'भवतः प्रार्थनासङ्कल्पः श्रद्धया गर्भगृहसमक्षं पञ्जिकायाम् अङ्कितः।',
    },
    mandapamSection: {
      kicker: 'तृतीयोऽध्यायः · व्याकरणमण्डपं सत्सङ्गश्च',
      title: 'व्याकरणमण्डपम् — पूजायाः पारायणस्य सङ्कीर्तनस्य च सभामण्डपम्',
      intro:
        'मुख्यप्राङ्गणसमीपस्थं व्याकरणमण्डपं परिसरस्य सामूहिकोत्सवानां केन्द्रम् अस्ति—अत्र गणेशपूजा, शारदीयदुर्गापूजा, सङ्गीतमय-कीर्तनसमागमः, अखण्डरामायणपाठः तथा प्रत्येकभृगुवासरे साप्ताहिक-सुन्दरकाण्डपाठः श्रद्धया आचर्यन्ते।',
      fridayBannerKicker: 'साप्ताहिकपारायणम् · प्रत्येकभृगुवासरे सायं १९:३० वादने',
      fridayBannerTitle: 'व्याकरणमण्डपे साप्ताहिक-सुन्दरकाण्डपाठः',
      fridayBannerDesc:
        'प्रत्येकभृगुवासरसन्ध्यायां रक्षकबालहनुमतः समक्षं व्याकरणमण्डपं सामूहिक-सुन्दरकाण्डपारायणेन प्रतिध्वनति। मण्डपे पारायणार्थं ग्रन्थाः लभ्यन्ते, समाप्तौ च महारार्तिक्यं प्रसादवितरणं च भवतः।',
      fridayJoinBtn: 'अस्मिन् भृगुवासरे सुन्दरकाण्ड-उपस्थितिं प्रसादसेवां वा पञ्जीकुरुत',
      fridayJoinedMsg:
        'भृगुवासर-सुन्दरकाण्डपाठाय (सायं १९:३०) पञ्जीकृतम् · व्याकरणमण्डपे स्वागतम्',
      filterAll: 'सर्वे समारोहाः',
      filterWeekly: 'साप्ताहिक-भृगुवासरपाठः',
      filterFestivals: 'पर्वपूजा कीर्तनसमागमश्च',
      figureCaption:
        'भा.प्रौ.सं. इन्दौर-मन्दिरपरिसरस्य व्याकरणमण्डपे समुपस्थिताः भक्ताः।',
    },
    gauSevaSection: {
      kicker: 'चतुर्थोऽध्यायः · मन्दिरगोशाला जीवन्तकरुणा च',
      title: 'गोमातृसेवा — अस्माकं पूज्यायाः गोमातुः परिपालनम्',
      subtitle: 'मन्दिरप्राङ्गणे नित्यगोग्रासः हरिततृणं स्नेहपूर्णसेवा च',
      description1:
        'अस्माकं मन्दिरपरिसरः शान्तायाः वत्सलायाः गोमातुः उपस्थित्या धन्यः अस्ति, यस्याः परिचर्यां छात्राः कर्मचारिणः कुटुम्बजनाश्च स्नेहेन कुर्वन्ति। भारतीयपरम्परायां गोमात्रे हरिततृणस्य गुडस्य शुद्धजलस्य च समर्पणं धर्मस्य प्रकृतेश्च प्रत्यक्षा कृतज्ञता मन्यते।',
      description2:
        'क्रीडासङ्कुलमार्गेण गच्छन्तः भक्ताः प्रातःकाले सायंकाले च मन्दिरप्राङ्गणे स्थित्वा स्वहस्तेन गोग्रासं समर्पयन्ति गोमातुः शान्ताशीर्वादं च प्राप्नुवन्ति।',
      scheduleTitle: 'नित्यगोसेवायाः गोग्रासस्य च कालः',
      morningGograsa: 'प्रातःकालीन-गोग्रासः हरिततृणं च: प्रातः ०७:०० – ०९:३० वादने',
      eveningGograsa: 'सायंकालीन-गोआरार्तिक्यं गुडरोटिकासेवा च: सायं १७:०० – १८:३० वादने',
      dietLabel: 'हस्तसमर्पणयोग्यम् आहारद्रव्यम्',
      dietValue: 'हरिततृणम्, शुद्धगुडः, आर्द्रचणकाः, कदलीफलानि च',
      bookGograsaBtn: 'गोमातृ-तृण-गोग्राससेवासङ्कल्पं कुरुत (₹५०१)',
      figureCaption:
        'वैदिक-गोवन्दना — क्रीडासङ्कुलसमीपे भा.प्रौ.सं. इन्दौर-मन्दिरपरिसरे नित्यगोसेवा।',
    },
    donationSection: {
      kicker: 'पञ्चमोऽध्यायः · सेवा-दान-पोर्टलम्',
      title: 'सेवासमर्पणं कुरुत पावनपरिसरं च पोषयत',
      intro:
        'भवतां प्रत्येकं दानं रक्षकबालहनुमत्-पुरातन-नूतन-मन्दिरयोः नित्यशृङ्गारे, अधिपतिमहादेवाभिषेके, बिल्ववृक्षदीपदाने, व्याकरणमण्डपोत्सवेषु गोमातुः पौष्टिकाहारे च साक्षात् विनियुज्यते।',
      selectSevaLabel: '१. पावनं सेवासङ्कल्पं चिनुत',
      customAmountLabel: 'अथवा स्वेच्छया दक्षिणाराशिं लिखत (₹)',
      devoteeNameLabel: '२. भक्तस्य / कर्तुः पूर्णनाम',
      devoteeNamePlaceholder: 'सङ्कल्पपत्रार्थं पूर्णनाम लिखत',
      gotraLabel: 'गोत्रम् (ऐच्छिकम्)',
      gotraPlaceholder: 'यथा कश्यपः, भारद्वाजः, वशिष्ठः',
      campusRoleLabel: 'भा.प्रौ.सं. इन्दौर-संस्थानेन सह सम्बन्धः',
      roleStudent: 'छात्रः / शोधच्छात्रः',
      roleFaculty: 'आचार्यः / कर्मचारी',
      roleAlumni: 'पूर्वछात्रः',
      roleVisitor: 'शुभचिन्तकः / आगन्तुकः',
      sankalpaDateLabel: 'अभीष्ट-सङ्कल्पतिथिः',
      prayerNoteLabel: 'सङ्कल्पोद्देश्यम् अथवा पर्व (ऐच्छिकम्)',
      prayerNotePlaceholder:
        'यथा भृगुवासर-सुन्दरकाण्डप्रसादः, जन्मदिनगोग्रासः, कुटुम्बकल्याणम्',
      submitBtn: 'सेवासङ्कल्पं पूरयत आधिकारिकं सङ्कल्पपत्रं च प्राप्नुत',
      receiptTitle: 'सेवासङ्कल्पपत्रम् — आधिकारिकप्रमाणम्',
      receiptSubtitle:
        'श्रीबालहनुमन्मन्दिर-न्यासः, भा.प्रौ.सं. इन्दौरम् · क्रीडासङ्कुलसमीपे, सिमरोलः',
      receiptIdLabel: 'सङ्कल्पसन्दर्भसङ्ख्या',
      receiptNewBtn: 'अन्यत् सेवासमर्पणं कुरुत',
    },
    visitSection: {
      kicker: 'षष्ठोऽध्यायः · तीर्थमार्गदर्शिका परिसरस्थानं च',
      title: 'अस्माकं पावनप्राङ्गणे सर्वेषां स्वागतम् अस्ति',
      intro:
        'भा.प्रौ.सं. इन्दौरस्य क्रीडासङ्कुलसमीपे हरितशान्तवातावरणे स्थितः अयं मन्दिरपरिसरः सर्वेषां छात्राणाम् आचार्याणां कर्मचारिणां पितृणाम् अतिथीनां च कृते सर्वदा उद्घाटितः अस्ति।',
      landmarkTitle: 'स्थानं परिसरमार्गश्च',
      landmarkText:
        'क्रीडासङ्कुलसमीपे, भारतीय-प्रौद्योगिकी-संस्थानम् इन्दौरम्, खण्डवामार्गः, सिमरोलः, मध्यप्रदेशः ४५३५५२। छात्रावासात् क्रीडामार्गाच्च त्रिनिमिषपादचारेण प्राप्यते।',
      hoursTitle: 'गर्भगृह-दर्शनकालः',
      hoursMorning: 'प्रातःसत्रम्: ०६:०० – १२:०० वादने (मङ्गलारार्तिक्यं प्रातः ०६:१५ वादने)',
      hoursEvening: 'सायंसत्रम्: १६:३० – २१:०० वादने (सन्ध्यारार्तिक्यं सायं १९:०० वादने)',
      etiquetteTitle: 'प्राङ्गणमर्यादा सुविधाश्च',
      etiquetteText:
        'मुख्यद्वारस्य बहिः पादुकास्थापनं हस्तपादप्रक्षालनाय शुद्धजलव्यवस्था च विद्यते। सर्वे भक्ताः शान्तध्यानाय, व्याकरणमण्डपे स्वाध्यायाय गोमात्रे हरिततृणसमर्पणाय च सादरम् आमन्त्रिताः सन्ति।',
      footerMantra:
        'सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः । सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥',
      footerSub:
        'भा.प्रौ.सं. इन्दौर-मन्दिरपरिसरः · रक्षकबालहनुमान् · अधिपतिमहादेवः · बिल्ववृक्षः · व्याकरणमण्डपम् · गोसेवा',
    },
  },
};
