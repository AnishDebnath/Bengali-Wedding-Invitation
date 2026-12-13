export type WeddingDayId = 'day1' | 'day2' | 'day3';

export interface CeremonyEvent {
  id: string;
  indexLabel: string;
  dayId: WeddingDayId;
  dayGroup: 'morning' | 'evening';
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  attire: string;
}

export interface WeddingDaySchedule {
  id: WeddingDayId;
  dayNumber: string;
  shortDate: string;
  bengaliDate: string;
  fullDateHeading: string;
  themeTitle: string;
  isMainWeddingDay?: boolean;
  events: CeremonyEvent[];
}

export interface BlessingEntry {
  id: string;
  name: string;
  relation: string;
  message: string;
  dateLabel: string;
  isUserSubmitted?: boolean;
}

export interface RsvpRecord {
  name: string;
  contact: string;
  attending: 'yes' | 'wishes';
  guests: number;
  mealPreference: 'traditional' | 'vegetarian';
  note: string;
  submittedAt: string;
}

import heroBgImage from '../assets/background-images/Festive_Indian_Wedding_Blessings_aa65f51c.png';
import ornateParchmentBg from '../assets/background-images/Ornate_Cream_Wedding_Invitation_Border_1e17dee4.png';
import galleryBgImage from '../assets/background-images/Golden_Jasmine_Wedding_Memories_c1738544.png';
import familyMessageBgImage from '../assets/background-images/Bengali_Wedding_Invitation_Border_19ba306b.png';
import eventsBgImage from '../assets/background-images/Elegant_Red-Gold_Wedding_Frame_330a8dfa.png';
import venueBgImage from '../assets/background-images/Bengali_Wedding_Venue_Invitation_Background_087bc139.png';
import footerBgImage from '../assets/background-images/Bengali_Wedding_with_Red_Drapery_c7d3e4e0.png';

export const HERO_BG_IMAGE_PATH = heroBgImage;

export const ORNATE_PARCHMENT_BG_PATH = ornateParchmentBg;

export const GALLERY_BG_IMAGE_PATH = galleryBgImage;

export const FAMILY_MESSAGE_BG_IMAGE_PATH = familyMessageBgImage;

export const EVENTS_BG_IMAGE_PATH = eventsBgImage;

export const VENUE_BG_IMAGE_PATH = venueBgImage;

export const FOOTER_BG_IMAGE_PATH = footerBgImage;

export const WEDDING_DATE_ISO = '2026-02-25T19:00:00+05:30';

export const VENUE_ADDRESS =
  'Radha-Krishna Bibaho Bhaban, Uttarpara, Hooghly, West Bengal — 712258';

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Radha+Krishna+Bibaho+Bhaban+Uttarpara+Hooghly+West+Bengal';

export const WEDDING_DAYS: WeddingDaySchedule[] = [
  {
    id: 'day1',
    dayNumber: 'Day 1',
    shortDate: '24 Feb',
    bengaliDate: '১১ই ফাল্গুন',
    fullDateHeading: 'Tuesday, 24th February 2026',
    themeTitle: '১১ই ফাল্গুন, ১৪৩২ · প্রাক্-বিবাহ অনুষ্ঠান',
    events: [
      {
        id: 'ashirbad-mangal',
        indexLabel: '01',
        dayId: 'day1',
        dayGroup: 'morning',
        title: 'আশীর্বাদ ও মঙ্গল আরতি',
        subtitle: 'ধান-দূর্বা ও স্নেহাশীষ',
        date: '24 Feb 2026',
        time: '11:30 AM',
        venue: 'Family Residence, Uttarpara',
        description:
          'ধান-দূর্বা, শঙ্খধ্বনি এবং গুরুজনদের প্রাণভরা আশীর্বাদের মধ্য দিয়ে দুটি পরিবারের আনুষ্ঠানিক মিলন।',
        attire: 'ঐতিহ্যবাহী সিল্ক বা তাঁত',
      },
      {
        id: 'aiburobhat',
        indexLabel: '02',
        dayId: 'day1',
        dayGroup: 'morning',
        title: 'আইবুড়োভাত',
        subtitle: 'স্নেহভরা মধ্যাহ্নভোজ',
        date: '24 Feb 2026',
        time: '1:30 PM',
        venue: 'Family Residence, Uttarpara',
        description:
          'আত্মীয়স্বজন ও প্রিয়জনদের ভালোবাসায় সাজানো পাঁচরকম ভাজা, মাছ ও পায়েসের ঐতিহ্যবাহী মধ্যাহ্নভোজ।',
        attire: 'হালকা উৎসবের পোশাক',
      },
      {
        id: 'adhibas-shankha',
        indexLabel: '03',
        dayId: 'day1',
        dayGroup: 'evening',
        title: 'অধিবাস ও শাঁখা পরানো',
        subtitle: 'সান্ধ্য মাঙ্গলিক আচার',
        date: '24 Feb 2026',
        time: '6:30 PM',
        venue: 'Family Residence, Uttarpara',
        description:
          'চন্দন, মঙ্গলসূত্র ও পবিত্র শাঁখা-পলা পরানোর মধ্য দিয়ে শুভ বিবাহের প্রাক্-আয়োজন।',
        attire: 'লাল-সাদা বা সোনালী সাজ',
      },
    ],
  },
  {
    id: 'day2',
    dayNumber: 'Day 2',
    shortDate: '25 Feb',
    bengaliDate: '১২ই ফাল্গুন',
    fullDateHeading: 'Wednesday, 25th February 2026',
    themeTitle: '১২ই ফাল্গুন, ১৪৩২ · শুভ বিবাহ',
    isMainWeddingDay: true,
    events: [
      {
        id: 'ashirbad-nandimukh',
        indexLabel: '01',
        dayId: 'day2',
        dayGroup: 'morning',
        title: 'নান্দীমুখ ও বৃদ্ধিশ্রাদ্ধ',
        subtitle: 'প্রাতঃকালীন মাঙ্গলিক অনুষ্ঠান',
        date: '25 Feb 2026',
        time: '8:30 AM',
        venue: 'Family Residence, Uttarpara',
        description:
          'পূর্বপুরুষদের স্মরণে বৈদিক মন্ত্রোচ্চারণ, মঙ্গলঘট স্থাপন এবং গুরুজনদের স্নেহাশীষ গ্রহণের মধ্য দিয়ে শুভদিনের সূচনা।',
        attire: 'হলুদ ও সাদা সুতি বা তসর',
      },
      {
        id: 'gaye-holud',
        indexLabel: '02',
        dayId: 'day2',
        dayGroup: 'morning',
        title: 'গায়ে হলুদ ও তত্ত্ব আদান-প্রদান',
        subtitle: 'শঙ্খধ্বনি ও উলুধ্বনির উৎসব',
        date: '25 Feb 2026',
        time: '10:30 AM',
        venue: 'Family Residence, Uttarpara',
        description:
          'কাঁচা হলুদ, রজনীগন্ধার মালা, শঙ্খধ্বনি আর মিষ্টিমুখের আনন্দে রঙিন হয়ে উঠবে বিবাহের সকাল।',
        attire: 'বাসন্তী হলুদ ও লাল পাড় শাড়ি বা পাঞ্জাবি',
      },
      {
        id: 'borboron-shubho-drishti',
        indexLabel: '03',
        dayId: 'day2',
        dayGroup: 'evening',
        title: 'বরবরণ, শুভ দৃষ্টি ও মালাবদল',
        subtitle: 'সন্ধ্যার মূল বিবাহ আসর',
        date: '25 Feb 2026',
        time: '7:00 PM onwards',
        venue: 'Radha-Krishna Bibaho Bhaban, Uttarpara',
        description:
          'পঞ্চপ্রদীপ ও ধান-দূর্বা দিয়ে বরবরণ, পানপাতার আড়াল সরিয়ে শুভ দৃষ্টি এবং রজনীগন্ধার মালায় চিরন্তন বন্ধনের প্রথম ধাপ।',
        attire: 'বেনারসি, সিল্ক শাড়ি ও ধুতি-পাঞ্জাবি',
      },
      {
        id: 'saat-paak-priti-bhoj',
        indexLabel: '04',
        dayId: 'day2',
        dayGroup: 'evening',
        title: 'সাত পাক, সিঁদুরদান ও প্রীতিভোজ',
        subtitle: 'শুভ পরিণয় ও সান্ধ্য ভোজ',
        date: '25 Feb 2026',
        time: '8:30 PM onwards',
        venue: 'Radha-Krishna Bibaho Bhaban, Uttarpara',
        description:
          'অগ্নিসাক্ষী করে সাত পাকে বাঁধা পড়া, সিঁদুরদান এবং ঐতিহ্যবাহী বাঙালি প্রীতিভোজ ও মিষ্টিমুখ।',
        attire: 'উৎসবের ঐতিহ্যবাহী পোশাক',
      },
    ],
  },
  {
    id: 'day3',
    dayNumber: 'Day 3',
    shortDate: '26 Feb',
    bengaliDate: '১৩ই ফাল্গুন',
    fullDateHeading: 'Thursday, 26th February 2026',
    themeTitle: '১৩ই ফাল্গুন, ১৪৩২ · বাসি বিয়ে ও বৌভাত',
    events: [
      {
        id: 'bashi-biye-bidaai',
        indexLabel: '01',
        dayId: 'day3',
        dayGroup: 'morning',
        title: 'বাসি বিয়ে ও শুভ বিদায়',
        subtitle: 'প্রাতঃকালীন আচার ও বিদায়',
        date: '26 Feb 2026',
        time: '9:30 AM',
        venue: 'Radha-Krishna Bibaho Bhaban, Uttarpara',
        description:
          'সকালের মঙ্গল আচার, সূর্যপ্রণাম এবং পরিবারের স্নেহাশীষ নিয়ে কনের নতুন সংসারে যাত্রা।',
        attire: 'হালকা সিল্ক বা তাঁতের শাড়ি',
      },
      {
        id: 'bodhuboron-bhaat-kapor',
        indexLabel: '02',
        dayId: 'day3',
        dayGroup: 'morning',
        title: 'বধূবরণ ও ভাত-কাপড়',
        subtitle: 'নববধূকে সাদর বরণ',
        date: '26 Feb 2026',
        time: '12:30 PM',
        venue: 'Ash Family Residence, Uttarpara',
        description:
          'আলতা-দুধ ও শঙ্খধ্বনিতে নববধূকে বরণ এবং চিরন্তন বাঙালি প্রথায় ভাত-কাপড়ের স্নেহময় অঙ্গীকার।',
        attire: 'ঐতিহ্যবাহী বাঙালি পোশাক',
      },
      {
        id: 'boubhat-reception',
        indexLabel: '03',
        dayId: 'day3',
        dayGroup: 'evening',
        title: 'বৌভাত ও প্রীতিসম্মেলন',
        subtitle: 'সান্ধ্য অভ্যর্থনা ও নৈশভোজ',
        date: '26 Feb 2026',
        time: '7:00 PM onwards',
        venue: 'Radha-Krishna Bibaho Bhaban, Uttarpara',
        description:
          'নবদম্পতিকে আশীর্বাদ জানাতে আত্মীয়স্বজন ও বন্ধুদের সাথে আনন্দঘন সান্ধ্য অভ্যর্থনা এবং মহাভোজ।',
        attire: 'উৎসবের সিল্ক বা জমকালো বাঙালি সাজ',
      },
    ],
  },
];

export const INITIAL_BLESSINGS: BlessingEntry[] = [
  {
    id: 'b-1',
    name: 'অনির্বাণ ও সুদেষ্ণা চট্টোপাধ্যায়',
    relation: 'পিসেমশাই ও পিসিমা · Kolkata',
    message:
      'কুণাল ও তৃষিতার নতুন জীবন ভালোবাসা, শ্রদ্ধা এবং অনাবিল আনন্দে ভরে উঠুক। তোমাদের শুভ পরিণয়ে আমাদের প্রাণভরা আশীর্বাদ রইল।',
    dateLabel: 'মাঘ, ১৪৩২',
  },
  {
    id: 'b-2',
    name: 'Dr. Subhajit & Rituparna Sen',
    relation: 'Family Friends · Serampore',
    message:
      'Wishing Kunal and Trishitha a lifetime of laughter, warmth, and cherished memories together. Looking forward to celebrating with both families at Uttarpara.',
    dateLabel: 'Feb 2026',
  },
  {
    id: 'b-3',
    name: 'মৌসুমী ও প্রদীপ মুখার্জি',
    relation: 'মামা ও মামীমা · Hooghly',
    message:
      'দুটি সুন্দর মনের এই পবিত্র মিলন চিরস্থায়ী হোক। সংসারের প্রতিটি দিন যেন আলোকিত ও মঙ্গলময় হয়।',
    dateLabel: 'মাঘ, ১৪৩২',
  },
  {
    id: 'b-4',
    name: 'Ritam & Ankita Banerjee',
    relation: 'College Friends · Bengaluru',
    message:
      'From endless adda sessions to watching you two tie the knot—couldn’t be happier for you both! Save the extra rosogolla for us.',
    dateLabel: 'Feb 2026',
  },
];

export const WEDDING_COPY = {
  utility: {
    saveDate: 'Add to Calendar',
  },
  hero: {
    greetingLine1: 'সম্মানিত প্রিয়জন,',
    greetingLine2: 'আমাদের পরিবার পরিজনসহ আপনাদের সাদর আমন্ত্রণ জানাই আমাদের শুভ পরিণয়ে।',
    title: 'বিয়ের নিমন্ত্রণ',
    ceremonyBadge: 'শুভ বিবাহ',
    bengaliDate: '১২ই ফাল্গুন, ১৪৩২',
    englishDate: '(25th February, 2026)',
    timeLine1: '7:00 PM',
    timeLine2: 'onwards',
    venueLine1: 'Radha-Krishna Bibaho Bhaban',
    venueLine2: 'Uttarpara, Hooghly',
    closingBlessing: 'আপনাদের আগমন ও আশীর্বাদ একান্তভাবে কাম্য।',
  },
  saveTheDate: {
    kicker: 'শুভ দিনক্ষণ · ১২ই ফাল্গুন, ১৪৩২',
    heading: 'শুভ বিবাহের দিন',
    lead: 'Wednesday, 25th February 2026 — এই বিশেষ দিনটি আপনাদের ক্যালেন্ডারে চিহ্নিত করে রাখুন।',
    monthTitle: 'February 2026',
    bengaliMonth: 'ফাল্গুন, ১৪৩২',
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    countdownHeadingUpcoming: 'শুভ লগ্নের অপেক্ষা',
    countdownHeadingPast: 'শুভ পরিণয়ের পর থেকে',
    daysLabel: 'Days',
    hoursLabel: 'Hours',
    minutesLabel: 'Mins',
    secondsLabel: 'Secs',
    addToCalendar: 'Add to Calendar',
  },
  gallery: {
    kicker: 'শুভ স্মৃতির ঝলক · কুণাল ও তৃষিতা',
    heading: 'একসাথে পথচলার ঝলক',
    lead: 'ভালোবাসা, ঐতিহ্য এবং দুটি পরিবারের আনন্দের মুহূর্তে সাজানো আমাদের শুভ পরিণয়ের গল্প।',
    slides: [
      {
        id: 'couple-card',
        title: 'কুণাল ও তৃষিতা',
        subtitle: '১২ই ফাল্গুন, ১৪৩২ · Uttarpara',
      },
      {
        id: 'gaye-holud',
        title: 'গায়ে হলুদ ও তত্ত্ব',
        subtitle: '25 Feb 2026 · 10:30 AM',
      },
      {
        id: 'shubho-drishti',
        title: 'শুভ দৃষ্টি ও মালাবদল',
        subtitle: '25 Feb 2026 · 7:00 PM',
      },
      {
        id: 'saat-paak',
        title: 'সাত পাক ও প্রীতিভোজ',
        subtitle: '25 Feb 2026 · 8:30 PM',
      },
    ],
  },
  familyMessage: {
    kicker: 'আন্তরিক আমন্ত্রণ বার্তা',
    heading: 'পরিবারের সাদর আমন্ত্রণ',
    lead: 'কুণাল ও তৃষিতার নতুন জীবনের সূচনায় আঁশ ও চৌধুরী পরিবারের পক্ষ থেকে আপনাদের প্রতি রইল আন্তরিক আমন্ত্রণ।',
    cardKicker: 'আঁশ ও চৌধুরী পরিবারের পক্ষ থেকে',
    cardTitle: 'সাদর আমন্ত্রণ ও ভালোবাসা',
    quote:
      '“সম্মানিত প্রিয়জন, আমাদের পরিবার পরিজনসহ আপনাদের সাদর আমন্ত্রণ জানাই আমাদের শুভ পরিণয়ে। এই বিশেষ দিনে আপনাদের সস্নেহ উপস্থিতি ও প্রাণভরা আশীর্বাদ আমাদের আনন্দকে আরও সম্পূর্ণ ও স্মরণীয় করে তুলবে।”',
    signature: '— আঁশ ও চৌধুরী পরিবার',
    dressCodeKicker: 'উৎসবের পোশাক',
    dressCodeHeading: 'বাঙালি ঐতিহ্যবাহী সাজ',
    dressCodeLead:
      'ঐতিহ্যবাহী বাঙালি পোশাকে—বেনারসি, তসর, সিল্ক শাড়ি অথবা ধুতি-পাঞ্জাবিতে আমাদের শুভ অনুষ্ঠানে যোগ দেওয়ার সাদর আমন্ত্রণ।',
  },
  events: {
    kicker: 'তিন দিনের মাঙ্গলিক অনুষ্ঠানমালা · ১১ই – ১৩ই ফাল্গুন, ১৪৩২',
    heading: 'শুভ অনুষ্ঠানসূচি',
    lead: 'আশীর্বাদ থেকে শুভ বিবাহ ও বৌভাত—প্রতিটি দিনের মাঙ্গলিক অনুষ্ঠানের সময়সূচি দেখে নিন।',
  },
  venue: {
    kicker: 'বিবাহ আসরের ঠিকানা · Uttarpara, Hooghly',
    heading: 'স্থান ও পথনির্দেশ',
    lead: 'গঙ্গাতীরবর্তী ঐতিহ্যবাহী উত্তরপাড়ায় সহজ যোগাযোগ ব্যবস্থা সহ আমাদের বিবাহ ভবন।',
    badgeLabel: 'বিবাহ ভবন',
    hallName: 'Radha-Krishna Bibaho Bhaban',
    addressFull: 'Uttarpara, Hooghly, West Bengal — 712258',
    landmarkText: 'Near Uttarpara Railway Station & G.T. Road (5–7 min drive)',
    timingText: '১২ই ফাল্গুন, ১৪৩২ (25th February 2026) · 7:00 PM onwards',
    openMaps: 'Open in Google Maps',
    downloadIcs: 'Add to Calendar',
    copyAddress: 'Copy Address',
    addressCopied: 'Address Copied',
  },
  rsvp: {
    kicker: 'আগমনী বার্তা ও আশীর্বাদ',
    heading: 'উপস্থিতি জানান ও আশীর্বাদ দিন',
    lead: 'আপনাদের আগমনের সংবাদ জানালে আমাদের আতিথেয়তার আয়োজন আরও সুন্দর হবে।',
    formTitle: 'উপস্থিতি নিশ্চিতকরণ',
    nameLabel: 'আপনার নাম',
    namePlaceholder: 'যেমন: সুব্রত বন্দ্যোপাধ্যায়',
    contactLabel: 'ফোন নম্বর বা ইমেইল',
    contactPlaceholder: '+91 98300 XXXXX or email@example.com',
    attendanceLabel: 'আপনি কি উপস্থিত থাকছেন?',
    attendingYes: 'Joyfully Attending',
    attendingWishes: 'Sending Warm Blessings',
    guestsLabel: 'অতিথির সংখ্যা',
    mealLabel: 'আহারের পছন্দ',
    mealTraditional: 'ঐতিহ্যবাহী বাঙালি (আমিষ ও নিরামিষ)',
    mealVeg: 'সম্পূর্ণ নিরামিষ',
    noteLabel: 'নবদম্পতির জন্য আশীর্বাদ বা বার্তা (ঐচ্ছিক)',
    notePlaceholder: 'কুণাল ও তৃষিতার জন্য আপনার শুভেচ্ছা লিখুন...',
    submitBtn: 'Send RSVP & Wishes',
    confirmedTitle: 'আপনার বার্তা সাদরে গৃহীত হয়েছে',
    confirmedSub: 'আমাদের শুভ অনুষ্ঠানে আপনার উপস্থিতি ও ভালোবাসার জন্য অশেষ ধন্যবাদ।',
    editResponse: 'Edit Response',
    validationError: 'অনুগ্রহ করে আপনার নাম এবং একটি সঠিক ফোন নম্বর বা ইমেইল লিখুন।',
    blessingsHeading: 'প্রিয়জনদের আশীর্বাদ',
    blessingsCountSuffix: 'টি শুভেচ্ছা বার্তা',
    writeWishTitle: 'শুধু শুভেচ্ছা বার্তা লিখুন',
    wishRelationPlaceholder: 'সম্পর্ক ও শহর (যেমন: বন্ধু · Kolkata)',
    wishSubmitBtn: 'Post Blessing',
    wishAddedToast: 'আশীর্বাদ যুক্ত হয়েছে',
    defaultGuestRelation: 'আমন্ত্রিত অতিথি',
    defaultWellWisherRelation: 'শুভানুধ্যায়ী',
    justNowLabel: 'এইমাত্র',
  },
  footer: {
    contactKicker: 'আঁশ ও চৌধুরী পরিবারের পক্ষ থেকে সাদর আমন্ত্রণ',
    contactOneLabel: '+91 98300 12345 (Ash Family)',
    contactOneHref: 'tel:+919830012345',
    contactTwoLabel: '+91 98311 67890 (Chowdhury Family)',
    contactTwoHref: 'tel:+919831167890',
    blessing: 'আপনাদের আগমন ও আশীর্বাদ একান্তভাবে কাম্য।',
    families: 'আঁশ ও চৌধুরী পরিবারের পক্ষ থেকে সাদর আমন্ত্রণ · Uttarpara, Hooghly',
    backToTop: 'Back to Top',
    studioCredit: 'THE PHOTOGRAPHER HOUSE',
  },
} as const;

export function downloadWeddingIcs(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kunal & Trishitha Wedding//Shubho Bibaho//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:kunal-trishitha-shubho-bibaho-2026@invitation',
    'DTSTAMP:20260115T120000Z',
    'DTSTART:20260225T133000Z',
    'DTEND:20260225T180000Z',
    'SUMMARY:Shubho Bibaho — Kunal Ash & Trishitha Chowdhury',
    'DESCRIPTION:Biye Nimontron (12th Falgun 1432 / 25th February 2026, from 7:00 PM). Together with our families, we warmly invite you to join us for our wedding ceremonies and Bengali Priti Bhoj.',
    'LOCATION:Radha-Krishna Bibaho Bhaban, Uttarpara, Hooghly, West Bengal',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Kunal-Trishitha-Shubho-Bibaho.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
