// Footer-er shal nije theke bodlabe (Bangladesh somoy)
const YEAR = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dhaka', year: 'numeric' }).format(new Date());
const YEAR_BN = YEAR.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

// 0. EN / বাংলা Translations
const I18N = {
  en: {
    htmlLang: 'en',
    brandName: 'Md. Liton Shikder (Nawvo)',
    navRoles: 'Roles',
    navAbout: 'About',
    navCv: 'Join Our Team',
    navExp: 'Experience',
    navCountries: 'Global Reach',
    expTitle: 'Experience',
    expIntl: 'International Experience',
    expBd: 'Bangladesh Experience',
    expOwn: 'Entrepreneurship & Initiatives',
    intlLabel: 'International exposure:',
    phoneLabel: 'Your Mobile Number',
    intlList: 'Bahrain • Oman • UAE • Saudi Arabia • India',
    navVentures: 'Ventures',
    navContact: 'Contact',
    socialBtn: 'Social',
    socialBtnSuffix: ' Channels',
    inquiryBtn: 'Business Inquiry',
    heroBadge: 'Multi-Venture Executive • Dhaka, Bangladesh',
    heroName: 'Md. Liton Shikder (Nawvo)',
    heroDesc: 'Bridging commercial leadership, quality management auditing, stage storytelling, and community initiatives across South Asia and the GCC.',
    ctaInquiry: 'Send Business Inquiry',
    ctaVentures: 'Explore 4 Ventures →',
    verifiedSocial: 'Social Channels',
    photoSoon: 'Photo coming soon',
    pauseBtn: 'Pause',
    resumeBtn: 'Resume',
    aboutTitle: 'About Me',
    aboutWhoTitle: 'Who I Am',
    aboutWhoText: 'I am Md. Liton Shikder (Nawvo), having over 16 years of working experience in senior roles in Bangladesh and abroad. I live in Dhaka, Bangladesh. Presently, I am working as Finance Director of DADACC in Dhaka and simultaneously engaged with my business organizations, namely Dhaka Tex Trade International, Yathiq Shop and Lilipa Interior & Maintenance.',
    aboutEduTitle: 'Education',
    aboutEduDegree: 'MSS, University of Dhaka',
    aboutCertTitle: 'Certification',
    aboutCertText: 'Certified QMS Auditor, ISO 9001 : 2015',
    aboutCertOrg: 'Bureau Veritas Tubli Bahrain',
    aboutCommTitle: 'Community',
    aboutCommText: 'I am the founder, as well as an inspirational speaker, of Manus Hou Prothome.',
    aboutGoalTitle: 'My Goal',
    aboutGoalText: 'My goal is to bring development in individuals, as well as in the country, using the experience that I have acquired in my working life.',
    aboutLeadTitle: 'Commitment & Leadership',
    aboutLeadText: 'I am committed to my responsibilities and strongly believe in working with commitment as a team member. Organizational leadership is more preferable to me compared to traditional leadership positions, and I strongly believe that true accomplishments can easily be achieved when people learn by experience, put consistent efforts, and tap their potential accordingly.',
    aboutPrinTitle: 'My Principle',
    aboutPrinText: 'I personally think the "correct use of tongue and ideas can change the world". And I always prefer to verify before believing.',
    countriesEyebrow: 'Global Presence',
    countriesTitle: 'Visited Countries & Regional Exposure',
    countriesSub: 'Trade • Auditing • Community Engagement',
    cBahrain: 'Bahrain',
    cOman: 'Oman',
    cUae: 'UAE',
    cSaudi: 'Saudi Arabia',
    cIndia: 'India',
    cSouthAsia: 'South Asia',
    venturesEyebrow: 'Ventures & Initiatives',
    venturesTitle: 'Four Pillars of Work',
    venturesSub: 'Manufacturing, retail, interior services and community work, led with commitment.',
    v1Tag: 'Trade',
    v1Title: 'Dhaka Tex Trade International',
    v1Role: 'Founder & Proprietor',
    v1Desc: 'Garments accessories supplier and manufacturer.',
    v1B1: 'Accessories Supply',
    v1B2: 'Manufacturing',
    v2Tag: 'Retail',
    v2Title: 'Yathiq Shop',
    v2Role: 'Founder & Proprietor',
    v2Desc: 'Curated everyday essentials and lifestyle merchandise built around transparent pricing and repeat customer trust.',
    v2B1: 'Everyday Essentials',
    v2B2: 'Lifestyle',
    v2B3: 'E-commerce',
    v3Tag: 'Services',
    v3Title: 'LILIPA Interior & Maintenance',
    v3Role: 'Founder & Proprietor',
    v3Desc: 'Fit-out planning, commercial and residential interiors, and preventive facility maintenance with clear milestones.',
    v3B1: 'Fit-out Planning',
    v3B2: 'Interiors',
    v3B3: 'Maintenance',
    v4Tag: 'Community',
    v4Title: 'Manus Hou Prothome',
    v4Role: 'Founder & Inspirational Speaker',
    v4Desc: 'Sessions, workshops and positive social initiatives on ethics, empathy and leadership.',
    v4B1: 'Keynotes',
    v4B2: 'Workshops',
    v4B3: 'Outreach',
    visitSite: 'Visit Website ↗',
    inquireBtn: 'Inquire →',
    estimateBtn: 'Request Estimate →',
    inviteBtn: 'Invite Speaker →',
    contactEyebrow: 'Contact',
    contactTitle: 'Get in Touch',
    contactSub: 'Send a business inquiry or reach the official business desk.',
    formHeading: 'Send a Business Inquiry',
    formSub: 'Choose a venture and tell us how we can help.',
    labelName: 'Your Name / Organization',
    phName: 'e.g., Rahman Traders',
    labelEmail: 'Your Work Email',
    phEmail: 'you@company.com',
    labelTopic: 'Venture / Purpose',
    optQms: 'QMS Audit / Advisory',
    labelMsg: 'Your Brief Message',
    phMsg: 'Share project scope, event date, or audit timeline...',
    submitBtn: 'Submit Business Inquiry',
    copyBtn: 'Copy Brief',
    deskHeading: 'Official Business Desk',
    deskOfficeLabel: 'Commercial Office',
    deskOfficeVal: '10/4, Arambagh, Motijheel, Dhaka-1000',
    deskEmailLabel: 'Business Email',
    deskSpeakLabel: 'Speaking & Events',
    deskHoursLabel: 'Hours',
    deskHoursVal: 'Sat–Thu, 09:00 AM – 08:00 PM (BST)',
    footerCopy: `© Md. Liton Shikder ${YEAR}. All rights reserved`,
    footerCredit: 'Designed and Developed by',
  },
  bn: {
    htmlLang: 'bn',
    brandName: 'মোঃ লিটন সিকদার (নভো)',
    navRoles: 'ভূমিকা',
    navAbout: 'পরিচিতি',
    navCv: 'আমাদের দলে যোগ দিন',
    navExp: 'Experience',
    navCountries: 'ভ্রমণ ও অভিজ্ঞতা',
    expTitle: 'কর্ম অভিজ্ঞতা',
    expIntl: 'আন্তর্জাতিক অভিজ্ঞতা',
    expBd: 'বাংলাদেশে অভিজ্ঞতা',
    expOwn: 'উদ্যোক্তা ও সামাজিক উদ্যোগ',
    intlLabel: 'আন্তর্জাতিক অভিজ্ঞতা:',
    phoneLabel: 'আপনার মোবাইল নম্বর',
    intlList: 'বাহরাইন • ওমান • সংযুক্ত আরব আমিরাত • সৌদি আরব • ভারত',
    navVentures: 'প্রতিষ্ঠানসমূহ',
    navContact: 'যোগাযোগ',
    socialBtn: 'সোশ্যাল',
    socialBtnSuffix: ' চ্যানেল',
    inquiryBtn: 'ব্যবসায়িক জিজ্ঞাসা',
    heroBadge: 'মাল্টি-ভেঞ্চার নির্বাহী • ঢাকা, বাংলাদেশ',
    heroName: 'মোঃ লিটন সিকদার (নভো)',
    heroDesc: 'দক্ষিণ এশিয়া ও জিসিসি জুড়ে বাণিজ্যিক নেতৃত্ব, মান ব্যবস্থাপনা অডিট, অনুপ্রেরণামূলক বক্তব্য এবং সামাজিক উদ্যোগে যুক্ত।',
    ctaInquiry: 'ব্যবসায়িক বার্তা পাঠান',
    ctaVentures: '৪টি প্রতিষ্ঠান দেখুন →',
    verifiedSocial: 'সোশ্যাল চ্যানেল',
    photoSoon: 'ছবি শীঘ্রই আসছে',
    pauseBtn: 'বিরতি',
    resumeBtn: 'চালু করুন',
    aboutTitle: 'আমার সম্পর্কে',
    aboutWhoTitle: 'আমি কে',
    aboutWhoText: 'আমি মোঃ লিটন সিকদার (নভো)। দেশে ও বিদেশে সিনিয়র পদে ১৬ বছরের বেশি কাজের অভিজ্ঞতা রয়েছে। আমি ঢাকায় থাকি। বর্তমানে ঢাকায় DADACC-এর ফাইন্যান্স ডিরেক্টর হিসেবে দায়িত্ব পালনের পাশাপাশি ঢাকা টেক্স ট্রেড ইন্টারন্যাশনাল, ইয়াতিক শপ এবং লিলিপা ইন্টেরিয়র অ্যান্ড মেইনটেন্যান্স-এর সাথে যুক্ত আছি।',
    aboutEduTitle: 'শিক্ষাগত যোগ্যতা',
    aboutEduDegree: 'এমএসএস, ঢাকা বিশ্ববিদ্যালয়',
    aboutCertTitle: 'সার্টিফিকেশন',
    aboutCertText: 'সার্টিফায়েড কিউএমএস অডিটর, ISO 9001 : 2015',
    aboutCertOrg: 'ব্যুরো ভেরিটাস টুবলি, বাহরাইন',
    aboutCommTitle: 'সামাজিক উদ্যোগ',
    aboutCommText: 'আমি মানুষ হও প্রথমে-এর প্রতিষ্ঠাতা এবং অনুপ্রেরণামূলক বক্তা।',
    aboutGoalTitle: 'আমার লক্ষ্য',
    aboutGoalText: 'কর্মজীবনে অর্জিত অভিজ্ঞতা কাজে লাগিয়ে ব্যক্তি ও দেশের উন্নয়নে ভূমিকা রাখাই আমার লক্ষ্য।',
    aboutLeadTitle: 'অঙ্গীকার ও নেতৃত্ব',
    aboutLeadText: 'আমি দায়িত্বের প্রতি অঙ্গীকারবদ্ধ এবং একটি দলের সদস্য হিসেবে নিষ্ঠার সাথে কাজ করার পক্ষে। প্রচলিত পদের চেয়ে প্রাতিষ্ঠানিক নেতৃত্ব আমার কাছে বেশি পছন্দের; অভিজ্ঞতা, ধারাবাহিক প্রচেষ্টা ও সম্ভাবনা কাজে লাগালে প্রকৃত সাফল্য সহজেই আসে।',
    aboutPrinTitle: 'আমার নীতি',
    aboutPrinText: 'আমি বিশ্বাস করি "জিহ্বা ও ধারণার সঠিক ব্যবহার পৃথিবী বদলে দিতে পারে"। আর বিশ্বাস করার আগে যাচাই করতেই আমি পছন্দ করি।',
    countriesEyebrow: 'আন্তর্জাতিক অভিজ্ঞতা',
    countriesTitle: 'ভ্রমণকৃত দেশ ও আঞ্চলিক সংযোগ',
    countriesSub: 'বাণিজ্য • অডিট • কমিউনিটি সম্পৃক্ততা',
    cBahrain: 'বাহরাইন',
    cOman: 'ওমান',
    cUae: 'সংযুক্ত আরব আমিরাত',
    cSaudi: 'সৌদি আরব',
    cIndia: 'ভারত',
    cSouthAsia: 'দক্ষিণ এশিয়া',
    venturesEyebrow: 'প্রতিষ্ঠান ও উদ্যোগ',
    venturesTitle: 'কাজের চারটি স্তম্ভ',
    venturesSub: 'ম্যানুফ্যাকচারিং, রিটেইল, ইন্টেরিয়র সেবা এবং সামাজিক কাজ—নিষ্ঠার সাথে পরিচালিত।',
    v1Tag: 'বাণিজ্য',
    v1Title: 'ঢাকা টেক্স ট্রেড ইন্টারন্যাশনাল',
    v1Role: 'প্রতিষ্ঠাতা ও স্বত্বাধিকারী',
    v1Desc: 'গার্মেন্টস অ্যাক্সেসরিজ সরবরাহকারী ও প্রস্তুতকারক।',
    v1B1: 'অ্যাক্সেসরিজ সরবরাহ',
    v1B2: 'উৎপাদন',
    v2Tag: 'রিটেইল',
    v2Title: 'ইয়াতিক শপ',
    v2Role: 'প্রতিষ্ঠাতা ও স্বত্বাধিকারী',
    v2Desc: 'স্বচ্ছ মূল্য ও গ্রাহক আস্থার ভিত্তিতে দৈনন্দিন প্রয়োজনীয় ও লাইফস্টাইল পণ্য।',
    v2B1: 'দৈনন্দিন পণ্য',
    v2B2: 'লাইফস্টাইল',
    v2B3: 'ই-কমার্স',
    v3Tag: 'সেবা',
    v3Title: 'লিলিপা ইন্টেরিয়র অ্যান্ড মেইনটেন্যান্স',
    v3Role: 'প্রতিষ্ঠাতা ও স্বত্বাধিকারী',
    v3Desc: 'ফিট-আউট পরিকল্পনা, বাণিজ্যিক ও আবাসিক ইন্টেরিয়র এবং নির্ধারিত সময়ে রক্ষণাবেক্ষণ সেবা।',
    v3B1: 'ফিট-আউট পরিকল্পনা',
    v3B2: 'ইন্টেরিয়র',
    v3B3: 'রক্ষণাবেক্ষণ',
    v4Tag: 'কমিউনিটি',
    v4Title: 'মানুষ হও প্রথমে',
    v4Role: 'প্রতিষ্ঠাতা ও অনুপ্রেরণামূলক বক্তা',
    v4Desc: 'নৈতিকতা, সহমর্মিতা ও নেতৃত্ব নিয়ে সেশন, কর্মশালা এবং ইতিবাচক সামাজিক উদ্যোগ।',
    v4B1: 'মূল বক্তব্য',
    v4B2: 'কর্মশালা',
    v4B3: 'জনসংযোগ',
    visitSite: 'ওয়েবসাইট দেখুন ↗',
    inquireBtn: 'জিজ্ঞাসা করুন →',
    estimateBtn: 'এস্টিমেট চান →',
    inviteBtn: 'বক্তা হিসেবে আমন্ত্রণ →',
    contactEyebrow: 'যোগাযোগ',
    contactTitle: 'যোগাযোগ করুন',
    contactSub: 'ব্যবসায়িক জিজ্ঞাসা পাঠান বা অফিশিয়াল ডেস্কে যোগাযোগ করুন।',
    formHeading: 'ব্যবসায়িক বার্তা পাঠান',
    formSub: 'প্রতিষ্ঠান নির্বাচন করে আপনার প্রয়োজন জানান।',
    labelName: 'আপনার নাম / প্রতিষ্ঠান',
    phName: 'যেমন: রহমান ট্রেডার্স',
    labelEmail: 'আপনার অফিশিয়াল ইমেইল',
    phEmail: 'you@company.com',
    labelTopic: 'প্রতিষ্ঠান / বিষয়',
    optQms: 'কিউএমএস অডিট / পরামর্শ',
    labelMsg: 'আপনার সংক্ষিপ্ত বার্তা',
    phMsg: 'প্রকল্পের পরিধি, অনুষ্ঠানের তারিখ বা অডিটের সময়সূচি লিখুন...',
    submitBtn: 'বার্তা পাঠান',
    copyBtn: 'ব্রিফ কপি করুন',
    deskHeading: 'অফিশিয়াল বিজনেস ডেস্ক',
    deskOfficeLabel: 'বাণিজ্যিক কার্যালয়',
    deskOfficeVal: '১০/৪, আরামবাগ, মতিঝিল, ঢাকা-১০০০',
    deskEmailLabel: 'ব্যবসায়িক ইমেইল',
    deskSpeakLabel: 'বক্তব্য ও ইভেন্ট',
    deskHoursLabel: 'সময়সূচি',
    deskHoursVal: 'শনি–বৃহস্পতি, সকাল ৯:০০ – রাত ৮:০০ (বিএসটি)',
    footerCopy: `© Md. Liton Shikder ${YEAR}. All rights reserved`,
    footerCredit: 'ডিজাইন ও ডেভেলপমেন্ট:',
  },
};

// 1. Role rotation data (4-second cycle)
const ROLES = [
  {
    title: 'Entrepreneur',
    titleBn: 'উদ্যোক্তা',
    subtitle: 'Building trade, retail, and interior enterprises with disciplined execution and long-term partnerships.',
    subtitleBn: 'শৃঙ্খলা ও দীর্ঘমেয়াদী অংশীদারিত্বে ট্রেড, রিটেইল ও ইন্টেরিয়র প্রতিষ্ঠান গড়ে তোলা।',
    img: './Entrepreneur.png',
    tagline: 'Leadership, discipline and humanity',
    taglineBn: 'নেতৃত্ব, শৃঙ্খলা ও মানবিকতা',
  },
  {
    title: 'Inspirational Speaker',
    titleBn: 'অনুপ্রেরণামূলক বক্তা',
    subtitle: 'Delivering grounded talks on ethics, resilience, leadership, and human-first community growth.',
    subtitleBn: 'নৈতিকতা, সহনশীলতা, নেতৃত্ব ও মানবিক সমাজ গঠনে বক্তব্য ও কর্মশালা।',
    img: './Inspirational%20Speaker.png',
    tagline: 'Manus Hou Prothome • A stage for inspiration',
    taglineBn: 'মানুষ হও প্রথমে • অনুপ্রেরণার মঞ্চ',
  },
  {
    title: 'Singer',
    titleBn: 'সংগীতশিল্পী',
    subtitle: 'Expressing emotion, heritage, and reflection through soulful vocal performances.',
    subtitleBn: 'আবেগ, ঐতিহ্য ও চিন্তার প্রকাশে কণ্ঠশিল্পের পরিবেশনা।',
    img: './Singer.png',
    tagline: 'A humane message through melody and feeling',
    taglineBn: 'সুরে ও অনুভবে মানবিক বার্তা',
  },
  {
    title: 'QMS Auditor',
    titleBn: 'কিউএমএস অডিটর',
    subtitle: 'Advancing process integrity, documentation discipline, and ISO-aligned operational standards.',
    subtitleBn: 'প্রক্রিয়ার শুদ্ধতা, নথিপত্রের শৃঙ্খলা ও আইএসও মানদণ্ডে অডিট।',
    img: './QMS%20Auditor.png',
    tagline: 'Quality control and transparency',
    taglineBn: 'মাননিয়ন্ত্রণ ও স্বচ্ছতা',
  },
];

// 2. Social channels
const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/nawvo',
    color: '#1877F2',
    svg: '<svg viewBox="0 0 24 24" class="h-4 w-4 fill-current" aria-hidden="true"><path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.2l.8-3H13V9.5c0-.28.22-.5.5-.5z"/></svg>',
  },
  {
    name: 'X',
    href: 'https://x.com/nawvozzt003',
    color: '#E2E8F0',
    svg: '<svg viewBox="0 0 24 24" class="h-4 w-4 fill-current" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nawvo',
    color: '#0A66C2',
    svg: '<svg viewBox="0 0 24 24" class="h-4 w-4 fill-current" aria-hidden="true"><path d="M6.94 8.5H3.56V19h3.38V8.5zM5.25 3.5a1.97 1.97 0 100 3.94 1.97 1.97 0 000-3.94zM20.44 13.02c0-2.76-1.47-4.04-3.44-4.04-1.58 0-2.29.87-2.69 1.48V8.5h-3.38c.04.96 0 10.5 0 10.5h3.38v-5.86c0-.31.02-.63.12-.85.25-.63.83-1.28 1.8-1.28 1.27 0 1.78.97 1.78 2.39V19h3.38v-5.98z"/></svg>',
  },
  {
    name: 'Hikmah',
    href: 'https://hikmah.net?referrer=nawvozzt003',
    color: '#38BDF8',
    svg: '<img src="./hikmah_logo.png" alt="Hikmah" class="h-4 w-4 rounded object-contain" data-fallback="letter" />',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/nawvo',
    color: '#E1306C',
    svg: '<svg viewBox="0 0 24 24" class="h-4 w-4 fill-none stroke-current" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/channel/UCkkicukT6wJgkq80xetFp5A',
    color: '#FF0000',
    svg: '<svg viewBox="0 0 24 24" class="h-4 w-4 fill-current" aria-hidden="true"><path d="M21.58 7.19a2.75 2.75 0 00-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 002.42 7.19 28.8 28.8 0 002 12a28.8 28.8 0 00.42 4.81 2.75 2.75 0 001.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 001.94-1.95A28.8 28.8 0 0022 12a28.8 28.8 0 00-.42-4.81zM10 15.2V8.8l5.4 3.2-5.4 3.2z"/></svg>',
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/8801407777213',
    color: '#25D366',
    svg: '<svg viewBox="0 0 24 24" class="h-4 w-4 fill-current" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 00-8.46 15.08L2.25 22l5.06-1.32A9.93 9.93 0 1012.04 2zm5.76 14.05c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.31-1.66-.61-2.92-1.26-4.83-4.2-4.98-4.4-.15-.2-1.19-1.58-1.19-3.01 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.78-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/></svg>',
  },
];

// Render social social bars
function renderSocialBar(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = SOCIAL_LINKS.map((item) => {
    const isExternal = item.href.startsWith('http');
    return `
      <a
        href="${item.href}"
        ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}
        data-tooltip="${item.name}"
        aria-label="${item.name}"
        class="social-btn"
        style="--brand-color: ${item.color};"
      >
        ${item.svg}
      </a>
    `;
  }).join('');
}

renderSocialBar('deskSocialBar');

// Role rotator logic
let activeRoleIndex = 0;
let isPlaying = true;
let rotationTimer = null;
let currentLang = 'en';
try { currentLang = localStorage.getItem('siteLang') || 'en'; } catch (e) {}

const rolePillsEl = document.getElementById('rolePills');
const roleTitleEl = document.getElementById('roleTitle');
const roleSubtitleEl = document.getElementById('roleSubtitle');
const roleHeadlineWrapEl = document.getElementById('roleHeadlineWrap');
const rolePortraitEl = document.getElementById('rolePortrait');
const rolePortraitFallbackEl = document.getElementById('rolePortraitFallback');
const roleFallbackTitleEl = document.getElementById('roleFallbackTitle');
const portraitRoleLabelEl = document.getElementById('portraitRoleLabel');
const portraitTaglineEl = document.getElementById('portraitTagline');
const roleProgressBarEl = document.getElementById('roleProgressBar');
const toggleAutoplayBtn = document.getElementById('toggleAutoplayBtn');
const langEnBtn = document.getElementById('langEnBtn');
const langBnBtn = document.getElementById('langBnBtn');

// Hardcoded lekha gulor [English, Bangla] jora
const PAIRS = [
 ["“Correct use of tongue and ideas can change the world.”", "“জিহ্বা ও ধারণার সঠিক ব্যবহার পৃথিবী বদলে দিতে পারে।”"],
 ["— Md. Liton Shikder (Nawvo)", "— মোঃ লিটন সিকদার (নভো)"],
 ["Al Khuwair, Oman", "আল খুওয়াইর, ওমান"],
 ["My Mentor", "আমার মেন্টর"],
 ["Abhijeet Chakraborty (Respected Sir)", "অভিজিৎ চক্রবর্তী (শ্রদ্ধেয় স্যার)"],
 ["General Manager, Fleet Operations, STS Group", "জেনারেল ম্যানেজার, ফ্লিট অপারেশনস, এসটিএস গ্রুপ"],
 ["He is a mechanical engineer and a multi-talented person.", "তিনি একজন মেকানিক্যাল ইঞ্জিনিয়ার এবং বহুগুণে গুণান্বিত মানুষ।"],
 ["I learned a lot from working with him. Empathy was one of the key skills I picked up.", "তাঁর সাথে কাজ করে আমি অনেক কিছু শিখেছি। সহমর্মিতা ছিল আমার অর্জিত অন্যতম প্রধান গুণ।"],
 ["Manus Hou Prothome Session • Brahmanbaria", "মানুষ হও প্রথমে-এর সেশন • ব্রাহ্মণবাড়িয়া"],
 ["With a well-wisher • Agargaon, Dhaka", "একজন শুভানুধ্যায়ীর সাথে • আগারগাঁও, ঢাকা"],
 ["Moments from our sessions and meetings with people.", "আমাদের সেশন আর মানুষের সাথে কাটানো কিছু মুহূর্ত।"],
 [
  "Established: 01 July 2018",
  "প্রতিষ্ঠাকাল: ০১ জুলাই ২০১৮"
 ],
 [
  "Established: 10 June 2024",
  "প্রতিষ্ঠাকাল: ১০ জুন ২০২৪"
 ],
 [
  "Established: 01 December 2026",
  "প্রতিষ্ঠাকাল: ০১ ডিসেম্বর ২০২৬"
 ],
 [
  "Established: 01 February 2016",
  "প্রতিষ্ঠাকাল: ০১ ফেব্রুয়ারি ২০১৬"
 ],
 [
  "Mar 2016 – Mar 2018",
  "মার্চ ২০১৬ – মার্চ ২০১৮"
 ],
 [
  "Sep 2011 – Feb 2016",
  "সেপ্টেম্বর ২০১১ – ফেব্রুয়ারি ২০১৬"
 ],
 [
  "Sep 2012 – Feb 2016",
  "সেপ্টেম্বর ২০১২ – ফেব্রুয়ারি ২০১৬"
 ],
 [
  "Jul 2018 – Present",
  "জুলাই ২০১৮ – বর্তমান"
 ],
 [
  "Jun 2024 – Present",
  "জুন ২০২৪ – বর্তমান"
 ],
 [
  "Dec 2026 – Present",
  "ডিসেম্বর ২০২৬ – বর্তমান"
 ],
 [
  "Feb 2016 – Present",
  "ফেব্রুয়ারি ২০১৬ – বর্তমান"
 ],
 [
  "Portfolio",
  "পোর্টফোলিও"
 ],
 [
  "Experience",
  "কর্ম অভিজ্ঞতা"
 ],
 [
  "International Experience",
  "আন্তর্জাতিক অভিজ্ঞতা"
 ],
 [
  "Bangladesh Experience",
  "বাংলাদেশে অভিজ্ঞতা"
 ],
 [
  "Mar 2017 – Oct 2017",
  "মার্চ ২০১৭ – অক্টোবর ২০১৭"
 ],
 [
  "Sep 2011 – Feb 2017",
  "সেপ্টেম্বর ২০১১ – ফেব্রুয়ারি ২০১৭"
 ],
 [
  "Sep 2014 – Feb 2017",
  "সেপ্টেম্বর ২০১৪ – ফেব্রুয়ারি ২০১৭"
 ],
 [
  "Sep 2011 – Sep 2014",
  "সেপ্টেম্বর ২০১১ – সেপ্টেম্বর ২০১৪"
 ],
 [
  "Jul 2011 – Sep 2011",
  "জুলাই ২০১১ – সেপ্টেম্বর ২০১১"
 ],
 [
  "May 2024 – Present",
  "মে ২০২৪ – বর্তমান"
 ],
 [
  "2017 – Present",
  "২০১৭ – বর্তমান"
 ],
 [
  "2016 – Present",
  "২০১৬ – বর্তমান"
 ],
 [
  "Jan 2010 – Jul 2010",
  "জানুয়ারি ২০১০ – জুলাই ২০১০"
 ],
 [
  "STS Group, Oman",
  "এসটিএস গ্রুপ, ওমান"
 ],
 [
  "STS Group, Bahrain",
  "এসটিএস গ্রুপ, বাহরাইন"
 ],
 [
  "Western Union, Bahrain",
  "ওয়েস্টার্ন ইউনিয়ন, বাহরাইন"
 ],
 [
  "Standard Chartered Bank, Bangladesh",
  "স্ট্যান্ডার্ড চার্টার্ড ব্যাংক, বাংলাদেশ"
 ],
 [
  "DADACC",
  "ডিএডিএসিসি"
 ],
 [
  "Dhaka Tex Trade International",
  "ঢাকা টেক্স ট্রেড ইন্টারন্যাশনাল"
 ],
 [
  "Yathiq Shop",
  "ইয়াতিক শপ"
 ],
 [
  "LILIPA Interior & Maintenance",
  "লিলিপা ইন্টেরিয়র অ্যান্ড মেইনটেন্যান্স"
 ],
 [
  "Manus Hou Prothome",
  "মানুষ হও প্রথমে"
 ],
 [
  "Senior Material Coordinator cum Inspector",
  "সিনিয়র ম্যাটেরিয়াল কো-অর্ডিনেটর ও ইন্সপেক্টর"
 ],
 [
  "Internal Auditor",
  "ইন্টারনাল অডিটর"
 ],
 [
  "Plant and Equipment Officer",
  "প্ল্যান্ট অ্যান্ড ইকুইপমেন্ট অফিসার"
 ],
 [
  "Bangladeshi Promoter",
  "বাংলাদেশি প্রোমোটার"
 ],
 [
  "Through Right Track Advertising",
  "রাইট ট্র্যাক অ্যাডভার্টাইজিং-এর মাধ্যমে"
 ],
 [
  "Finance Director",
  "ফাইন্যান্স ডিরেক্টর"
 ],
 [
  "Founder & Proprietor",
  "প্রতিষ্ঠাতা ও স্বত্বাধিকারী"
 ],
 [
  "Founder & Inspirational Speaker",
  "প্রতিষ্ঠাতা ও অনুপ্রেরণামূলক বক্তা"
 ],
 [
  "Senior Executive",
  "সিনিয়র এক্সিকিউটিভ"
 ],
 [
  "Gallery",
  "গ্যালারি"
 ],
 [
  "What People Say",
  "মানুষ যা বলেন"
 ],
 [
  "Would you share your experience of our work or sessions in 2–3 lines? With your permission, I would like to publish it on my website with your name and designation.",
  "আমাদের কাজ বা সেশন নিয়ে আপনার অভিজ্ঞতা ২-৩ লাইনে লিখে দেবেন? অনুমতি থাকলে আপনার নাম ও পদবিসহ আমার ওয়েবসাইটে দিতে চাই।"
 ],
 [
  "Share Feedback →",
  "মতামত লিখুন →"
 ],
 [
  "Feedback",
  "মতামত"
 ],
 [
  "Join Our Team",
  "আমাদের সাথে কাজ করুন"
 ],
 [
  "We welcome honest, dedicated people who are eager to learn. If you would like to build your career with us, please send us your CV. We will contact you when a suitable opportunity arises.",
  "আমরা সৎ, নিষ্ঠাবান ও শিখতে আগ্রহী মানুষদের স্বাগত জানাই। আমাদের প্রতিষ্ঠানে ক্যারিয়ার গড়তে চাইলে আপনার সিভি পাঠান। উপযুক্ত সুযোগ তৈরি হলে আমরা আপনার সাথে যোগাযোগ করব।"
 ],
 [
  "Send Your CV (PDF)",
  "আপনার সিভি পাঠান (PDF)"
 ],
 [
  "Md. Liton Shikder (Nawvo)",
  "মোঃ লিটন সিকদার (নভো)"
 ],
 [
  "“The correct use of tongue and ideas can change the World.”",
  "“জিহ্বা ও ধারণার সঠিক ব্যবহার পৃথিবী বদলে দিতে পারে।”"
 ],
 [
  "Leadership, discipline and humanity",
  "নেতৃত্ব, শৃঙ্খলা ও মানবিকতা"
 ],
 [
  "Manus Hou Prothome • A stage for inspiration",
  "মানুষ হও প্রথমে • অনুপ্রেরণার মঞ্চ"
 ],
 [
  "A humane message through melody and feeling",
  "সুরে ও অনুভবে মানবিক বার্তা"
 ],
 [
  "Quality control and transparency",
  "মাননিয়ন্ত্রণ ও স্বচ্ছতা"
 ],
 [
  "Dhaka Tex Trade International • Yathiq Shop • LILIPA •",
  "ঢাকা টেক্স ট্রেড ইন্টারন্যাশনাল • ইয়াতিক শপ • লিলিপা •"
 ],
 [
  `© Md. Liton Shikder ${YEAR}. All rights reserved`,
  `© মোঃ লিটন সিকদার ${YEAR_BN}। সর্বস্বত্ব সংরক্ষিত`
 ]
];

function translateStatic() {
  const to = currentLang === 'bn' ? 1 : 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest('script, style, blockquote:not(.my-quote), figcaption')) continue;
    const text = node.textContent.trim();
    const pair = PAIRS.find((p) => p[0] === text || p[1] === text);
    if (pair) node.textContent = node.textContent.replace(text, () => pair[to]);
  }
}

function getRoleLabel(role) {
  return currentLang === 'bn' ? role.titleBn : role.title;
}

function getRoleSubtitle(role) {
  return currentLang === 'bn' ? role.subtitleBn : role.subtitle;
}

function applyLanguage(lang, syncRole = true) {
  currentLang = lang === 'bn' ? 'bn' : 'en';
  try { localStorage.setItem('siteLang', currentLang); } catch (e) {}
  const dict = I18N[currentLang];
  document.documentElement.lang = dict.htmlLang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  const nameInput = document.getElementById('inqName');
  const emailInput = document.getElementById('inqEmail');
  const msgInput = document.getElementById('inqMessage');
  if (nameInput) nameInput.placeholder = dict.phName;
  if (emailInput) emailInput.placeholder = dict.phEmail;
  if (msgInput) msgInput.placeholder = dict.phMsg;

  const active = currentLang === 'bn';
  langBnBtn.className = active
    ? 'font-bn rounded-[9px] bg-sky-400 px-2.5 py-1.5 text-slate-950 transition'
    : 'font-bn rounded-[9px] px-2.5 py-1.5 text-slate-300 transition hover:text-white';
  langEnBtn.className = !active
    ? 'rounded-[9px] bg-sky-400 px-2.5 py-1.5 text-slate-950 transition'
    : 'rounded-[9px] px-2.5 py-1.5 text-slate-300 transition hover:text-white';

  if (toggleAutoplayBtn) {
    toggleAutoplayBtn.textContent = isPlaying ? dict.pauseBtn : dict.resumeBtn;
  }

  if (syncRole) {
    const cur = ROLES[activeRoleIndex];
    roleTitleEl.textContent = getRoleLabel(cur);
    roleSubtitleEl.textContent = getRoleSubtitle(cur);
    portraitRoleLabelEl.textContent = getRoleLabel(cur);
    roleFallbackTitleEl.textContent = getRoleLabel(cur);
    renderRolePills();
    portraitTaglineEl.textContent = currentLang === 'bn' ? cur.taglineBn : cur.tagline;
  }
  translateStatic();
}

langEnBtn.addEventListener('click', () => applyLanguage('en', true));
langBnBtn.addEventListener('click', () => applyLanguage('bn', true));

function restartProgressBar() {
  if (!roleProgressBarEl) return;
  roleProgressBarEl.classList.remove('cycle-bar');
  void roleProgressBarEl.offsetWidth;
  roleProgressBarEl.style.animationPlayState = isPlaying ? 'running' : 'paused';
  roleProgressBarEl.classList.add('cycle-bar');
}

function renderRolePills() {
  if (!rolePillsEl) return;
  rolePillsEl.innerHTML = ROLES.map((role, idx) => {
    const active = idx === activeRoleIndex;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${active}"
        data-role-index="${idx}"
        class="rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
          active
            ? 'border-sky-400 bg-sky-400/15 text-sky-200'
            : 'border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
        }"
      >
        ${getRoleLabel(role)}
      </button>
    `;
  }).join('');

  rolePillsEl.querySelectorAll('[data-role-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextIdx = Number(btn.getAttribute('data-role-index'));
      setRole(nextIdx, true);
    });
  });
}

function setRole(index, resetTimer = false) {
  activeRoleIndex = (index + ROLES.length) % ROLES.length;
  const current = ROLES[activeRoleIndex];

  roleTitleEl.textContent = getRoleLabel(current);
  roleSubtitleEl.textContent = getRoleSubtitle(current);
  portraitRoleLabelEl.textContent = getRoleLabel(current);
  portraitTaglineEl.textContent = currentLang === 'bn' ? current.taglineBn : current.tagline;
  speakRole();
  roleFallbackTitleEl.textContent = getRoleLabel(current);

  // Trigger smooth enter animation
  [roleHeadlineWrapEl, rolePortraitEl].forEach((el) => {
    if (!el) return;
    el.classList.remove('role-animate');
    void el.offsetWidth;
    el.classList.add('role-animate');
  });

  // Reset fallback before attempting load
  rolePortraitFallbackEl.classList.add('hidden');
  rolePortraitFallbackEl.classList.remove('flex');
  rolePortraitEl.classList.remove('hidden');
  rolePortraitEl.alt = `Md. Liton Shikder (Nawvo) — ${current.title}`;
  rolePortraitEl.src = current.img;

  renderRolePills();
  restartProgressBar();

  if (resetTimer) {
    startRotationTimer();
  }
}

rolePortraitEl.addEventListener('error', () => {
  rolePortraitEl.classList.add('hidden');
  rolePortraitFallbackEl.classList.remove('hidden');
  rolePortraitFallbackEl.classList.add('flex');
});

function startRotationTimer() {
  if (rotationTimer) clearInterval(rotationTimer);
  if (!isPlaying) return;
  rotationTimer = setInterval(() => {
    setRole(activeRoleIndex + 1, false);
  }, 4000);
}

toggleAutoplayBtn.addEventListener('click', () => {
  isPlaying = !isPlaying;
  const dict = I18N[currentLang];
  toggleAutoplayBtn.textContent = isPlaying ? dict.pauseBtn : dict.resumeBtn;
  if (roleProgressBarEl) {
    roleProgressBarEl.style.animationPlayState = isPlaying ? 'running' : 'paused';
  }
  startRotationTimer();
});

// Venture -> Inquiry topic routing
const topicSelect = document.getElementById('inqTopic');
document.querySelectorAll('.select-venture-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const topic = btn.getAttribute('data-topic');
    if (topicSelect && topic) {
      topicSelect.value = topic;
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  });
});

// Safe Inquiry Form validation & demo confirmation (no alert/confirm)
const inquiryForm = document.getElementById('safeInquiryForm');
const feedbackEl = document.getElementById('formFeedback');
const copyBriefBtn = document.getElementById('copyBriefBtn');

function showFeedback(type, message) {
  feedbackEl.classList.remove('hidden', 'border-emerald-400/40', 'bg-emerald-400/10', 'text-emerald-200', 'border-rose-400/40', 'bg-rose-400/10', 'text-rose-200');
  if (type === 'success') {
    feedbackEl.classList.add('border-emerald-400/40', 'bg-emerald-400/10', 'text-emerald-200');
  } else {
    feedbackEl.classList.add('border-rose-400/40', 'bg-rose-400/10', 'text-rose-200');
  }
  feedbackEl.textContent = message;
}

function buildBriefText() {
  const name = document.getElementById('inqName').value.trim() || '[Name / Organization]';
  const email = document.getElementById('inqEmail').value.trim() || '[Work Email]';
  const topic = document.getElementById('inqTopic').value;
  const message = document.getElementById('inqMessage').value.trim() || '[Brief Message]';
  const phone = document.getElementById('inqPhone').value.trim() || '-';
  return `Venture/Topic: ${topic}\nFrom: ${name} (${email})\nMobile: ${phone}\nBrief: ${message}`;
}

// Formspree form URL ekhane boshan, e.g. 'https://formspree.io/f/xxxxxxx'
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/moewpabn';

let sending = false;
let lastSentAt = 0;

inquiryForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const honeypot = document.getElementById('honeypotField').value.trim();
  if (honeypot) {
    return; // Silently drop bot submissions
  }

  const name = document.getElementById('inqName').value.trim();
  const email = document.getElementById('inqEmail').value.trim();
  const message = document.getElementById('inqMessage').value.trim();

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !message) {
    showFeedback('error', currentLang === 'bn' ? 'অনুগ্রহ করে নাম, সঠিক ইমেইল এবং সংক্ষিপ্ত বার্তা লিখুন।' : 'Please enter your name, a valid work email, and a brief inquiry message.');
    return;
  }

  if (!FORMSPREE_ENDPOINT) {
    showFeedback('error', currentLang === 'bn' ? 'অনলাইন সাবমিশন এখনও চালু হয়নি। অনুগ্রহ করে "ব্রিফ কপি করুন" চাপুন এবং ফেসবুক পেজে পাঠান।' : 'Online submission is not active yet. Please use "Copy Brief" and send it to us through our Facebook page.');
    return;
  }

  // Double submit and rapid repeat guard (60 seconds)
  if (sending || Date.now() - lastSentAt < 60000) {
    showFeedback('error', currentLang === 'bn' ? 'অনুগ্রহ করে এক মিনিট পরে আবার চেষ্টা করুন।' : 'Please wait a minute before sending again.');
    return;
  }
  sending = true;

  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(inquiryForm),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error('send failed');
    lastSentAt = Date.now();
    inquiryForm.reset();
    showFeedback('success', currentLang === 'bn' ? 'ধন্যবাদ। আপনার বার্তা পাঠানো হয়েছে।' : 'Thank you. Your inquiry has been sent.');
  } catch (err) {
    showFeedback('error', currentLang === 'bn' ? 'বার্তা পাঠানো যায়নি। আবার চেষ্টা করুন বা "ব্রিফ কপি করুন" ব্যবহার করুন।' : 'Could not send your inquiry. Please try again or use "Copy Brief".');
  } finally {
    sending = false;
  }
});

copyBriefBtn.addEventListener('click', () => {
  const brief = buildBriefText();
  try {
    const temp = document.createElement('textarea');
    temp.value = brief;
    temp.setAttribute('readonly', '');
    temp.style.position = 'absolute';
    temp.style.left = '-9999px';
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    showFeedback('success', currentLang === 'bn' ? 'ইনকোয়ারি ব্রিফ ক্লিপবোর্ডে কপি হয়েছে।' : 'Inquiry brief copied to clipboard.');
  } catch (err) {
    showFeedback('error', currentLang === 'bn' ? 'স্বয়ংক্রিয় কপি করা যায়নি। অনুগ্রহ করে নিজে কপি করুন।' : 'Could not copy automatically. Please select and copy your brief manually.');
  }
});

// Media protection (anti-drag & context menu guard on protected media)
document.querySelectorAll('[data-protect="true"], .protected-media').forEach((el) => {
  el.addEventListener('contextmenu', (e) => e.preventDefault());
  el.addEventListener('dragstart', (e) => e.preventDefault());
});

// Right-click, copy, drag guard
['contextmenu', 'copy', 'cut', 'dragstart'].forEach((evt) => {
  document.addEventListener(evt, (e) => {
    if (!e.target.closest || !e.target.closest('input, textarea')) e.preventDefault();
  });
});

// Initialize
applyLanguage(currentLang, true);
startRotationTimer();

// Gallery: repo-te gallery-1.jpg theke gallery-12.jpg upload korlei dekhabe
const galleryGrid = document.getElementById('galleryGrid');
// Chobir porichoy: notun chobi dile ekhane ekta entry jog korun. Protiti lekha [English, Bangla]
const FAN = ['A fan of Manus Hou Prothome', 'মানুষ হও প্রথমে-এর একজন ভক্ত'];
const GALLERY_CAPTIONS = {
  1: {
    tag: ['Session', 'সেশন'],
    title: ['Manus Hou Prothome Session', 'মানুষ হও প্রথমে-এর সেশন'],
    lines: [['Brahmanbaria', 'ব্রাহ্মণবাড়িয়া']],
  },
  2: {
    tag: ['Well-wisher', 'শুভানুধ্যায়ী'],
    title: ['With a Well-wisher', 'একজন শুভানুধ্যায়ীর সাথে'],
    lines: [['Agargaon, Dhaka', 'আগারগাঁও, ঢাকা']],
  },
  3: {
    tag: FAN,
    title: ['Md. Abu Tayeb (Rashed Bhai)', 'মোঃ আবু তৈয়ব (রাশেদ ভাই)'],
    lines: [
      ['Marketing Director, Istanbul Resort', 'মার্কেটিং ডিরেক্টর, ইস্তাম্বুল রিসোর্ট'],
      ['Former student, Dhaka University', 'সাবেক শিক্ষার্থী, ঢাকা বিশ্ববিদ্যালয়'],
      ['Citizen of Egypt', 'মিশরের নাগরিক'],
    ],
  },
  4: {
    tag: FAN,
    title: ['Bibhuti Nath (Dada)', 'বিভূতি নাথ (দাদা)'],
    lines: [
      ['My colleague at Standard Chartered Bank', 'স্ট্যান্ডার্ড চার্টার্ড ব্যাংকে আমার সহকর্মী'],
      ['District: Chittagong', 'জেলা: চট্টগ্রাম'],
    ],
  },
  5: {
    tag: ['Well-wishers', 'শুভানুধ্যায়ী'],
    title: ['With Some Well-wishers', 'কয়েকজন শুভানুধ্যায়ীর সাথে'],
    lines: [['From right', 'ডান থেকে']],
    people: [
      [['Engineer Mohammed Jahangir Tarafder', 'ইঞ্জিনিয়ার মোহাম্মদ জাহাঙ্গীর তরফদার'],
        ['Project Manager, MTA (Metropolitan Transportation Authority) C&D, New York, USA', 'প্রজেক্ট ম্যানেজার, এমটিএ (মেট্রোপলিটন ট্রান্সপোর্টেশন অথরিটি) সিঅ্যান্ডডি, নিউ ইয়র্ক, যুক্তরাষ্ট্র']],
      [['Mohammad Giasuddin', 'মোহাম্মদ গিয়াসউদ্দিন'],
        ['Head of ADC, National Bank of Kuwait, International Turnkey Systems (ITS)', 'হেড অব এডিসি, ন্যাশনাল ব্যাংক অব কুয়েত, ইন্টারন্যাশনাল টার্নকি সিস্টেমস (আইটিএস)']],
      [['Md. Liton Shikder (Nawvo)', 'মোঃ লিটন সিকদার (নভো)']],
      [['Fuad Tahir Shunthono', 'ফুয়াদ তাহির শান্তনু'],
        ['Journalist, The Gulf Daily News, Al Hilal Group, Bahrain', 'সাংবাদিক, দ্য গালফ ডেইলি নিউজ, আল হিলাল গ্রুপ, বাহরাইন']],
      [['Mama', 'মামা'], ['Loved by all of us', 'আমাদের সবার আদরের']],
    ],
  },
};

function addText(parent, tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  parent.appendChild(el);
  return el;
}

function fillCaption(box, data) {
  const n = document.documentElement.lang === 'bn' ? 1 : 0;
  box.textContent = '';
  addText(box, 'span', 'g-tag', data.tag[n]);
  addText(box, 'strong', 'g-title', data.title[n]);
  data.lines.forEach((line) => addText(box, 'span', 'g-line', line[n]));
  if (!data.people) return;
  const list = addText(box, 'ol', 'g-people', '');
  data.people.forEach(([name, role]) => {
    const item = addText(list, 'li', '', '');
    addText(item, 'b', '', name[n]);
    if (role) addText(item, 'span', '', role[n]);
  });
}

for (let i = 1; i <= 12; i++) {
  const img = new Image();
  const data = GALLERY_CAPTIONS[i];
  img.alt = data ? data.title[0] : `Session, audit and event photo ${i}`;
  img.className = 'g-photo';
  img.onload = () => {
    const figure = document.createElement('figure');
    figure.className = data && data.people ? 'g-card g-wide' : 'g-card';
    figure.style.order = i;
    figure.appendChild(img);
    if (data) {
      const box = addText(figure, 'figcaption', 'g-caption', '');
      box.dataset.cap = i;
      fillCaption(box, data);
    }
    galleryGrid.appendChild(figure);
    document.getElementById('gallery').classList.remove('hidden');
  };
  img.src = `./gallery-${i}.jpg`;
}

// Bhasha bodlale chobir porichoy-o bodlabe
new MutationObserver(() => {
  galleryGrid.querySelectorAll('figcaption').forEach((el) => fillCaption(el, GALLERY_CAPTIONS[el.dataset.cap]));
}).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

// Motamot: shudhu asol motamot, onumoti niye. Udahoron:
// { text: 'tar nijer kotha', name: 'Naam', role: 'Podobi, Protishthan' },
const TESTIMONIALS = [];
TESTIMONIALS.forEach((t) => {
  const card = document.createElement('figure');
  card.className = 'glass-card rounded-2xl p-6';
  const quote = document.createElement('blockquote');
  quote.className = 'text-sm leading-relaxed text-slate-300';
  quote.textContent = t.text;
  const who = document.createElement('figcaption');
  who.className = 'mt-4 text-sm font-bold text-white';
  who.textContent = `${t.name}, ${t.role}`;
  card.append(quote, who);
  document.getElementById('testimonialGrid').appendChild(card);
  document.getElementById('testimonials').classList.remove('hidden');
});

// Mobile 3 dot menu
const siteHeader = document.querySelector('header');
const menuBtn = document.getElementById('menuBtn');
function setMenu(open) {
  siteHeader.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', () => setMenu(!siteHeader.classList.contains('menu-open')));
siteHeader.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', (e) => { if (!siteHeader.contains(e.target)) setMenu(false); });

// Tarikh o digital ghori (Dhaka somoy)
const DAY_MS = 86400000;
const bnNum = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

// Bangladesh-er Bangla ponjika: 1 Boishakh = 14 April
function banglaDate(y, m, d) {
  const today = Date.UTC(y, m - 1, d);
  const startYear = today >= Date.UTC(y, 3, 14) ? y : y - 1;
  const leap = new Date(Date.UTC(startYear + 1, 1, 29)).getUTCMonth() === 1;
  const lengths = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap ? 30 : 29, 30];
  const names = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
  let day = Math.round((today - Date.UTC(startYear, 3, 14)) / DAY_MS);
  let month = 0;
  while (day >= lengths[month]) day -= lengths[month++];
  return `${bnNum(day + 1)} ${names[month]} ${bnNum(startYear - 593)} বঙ্গাব্দ`;
}

function hijriDate(date, zone) {
  const names = ['মহররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি', 'জমাদিউল আউয়াল', 'জমাদিউস সানি', 'রজব', 'শাবান', 'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ'];
  const parts = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', { timeZone: zone, day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(date);
  const get = (type) => parseInt(parts.find((p) => p.type === type).value, 10);
  return `${bnNum(get('day'))} ${names[get('month') - 1]} ${bnNum(get('year'))} হিজরি`;
}

function updateDateTime() {
  const zone = 'Asia/Dhaka';
  const now = new Date();
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(now).split('-').map(Number);
  const set = (id, text) => {
    const el = document.getElementById(id);
    if (el.textContent !== text) el.textContent = text;
  };
  set('dateBn', banglaDate(y, m, d));
  set('dateEn', new Intl.DateTimeFormat('en-GB', { timeZone: zone, weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).format(now));
  // Bangladesh-e chand dekha sadharonoto Saudi-r ek din pore
  set('dateAr', hijriDate(new Date(now.getTime() - DAY_MS), zone));
  set('liveClock', new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(now));
}
updateDateTime();
setInterval(updateDateTime, 1000);

// Chobi bodlale porichoy shonano
let soundOn = true;
let portraitVisible = true;
const soundBtn = document.getElementById('soundBtn');

// Browser-er meyeli assistant kontho
function stopVoice() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function speakRole() {
  const synth = window.speechSynthesis;
  if (!synth || !soundOn || !portraitVisible || document.hidden) return;
  const female = /female|samantha|zira|aria|jenny|karen|susan|victoria|tessa|moira|google us english/i;
  const voices = synth.getVoices();
  const pick = (lang) => {
    const list = voices.filter((v) => v.lang.toLowerCase().startsWith(lang));
    // Apple device-e Samantha (Siri-r kachakachi) age
    return list.find((v) => /samantha/i.test(v.name)) || list.find((v) => female.test(v.name)) || list[0];
  };
  const bnVoice = currentLang === 'bn' && pick('bn');
  const voice = bnVoice || pick('en');
  const role = ROLES[activeRoleIndex];
  const u = new SpeechSynthesisUtterance(bnVoice ? role.titleBn : role.title);
  if (voice) u.voice = voice;
  u.lang = voice ? voice.lang : 'en-US';
  u.pitch = 1.1;
  u.rate = 0.95;
  synth.cancel();
  synth.speak(u);
}

if (window.speechSynthesis) window.speechSynthesis.getVoices();

if (soundBtn) {
  {
    const showState = () => {
      soundBtn.textContent = soundOn ? '🔊 Sound' : '🔇 Sound';
      soundBtn.setAttribute('aria-pressed', String(soundOn));
    };
    showState();
    soundBtn.addEventListener('click', () => {
      soundOn = !soundOn;
      showState();
      if (soundOn) speakRole();
      else stopVoice();
    });
    // Browser prothom click/touch-er age shobdo bajate dey na
    const unlock = (e) => {
      document.removeEventListener('click', unlock);
      document.removeEventListener('keydown', unlock);
      if (e.target !== soundBtn) speakRole();
    };
    document.addEventListener('click', unlock);
    document.addEventListener('keydown', unlock);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopVoice();
    });
    window.addEventListener('pagehide', () => stopVoice());
    // Chobi screen-er baire gele sathe sathe thambe, fire ele abar bolbe
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        const visible = entries[entries.length - 1].intersectionRatio >= 0.4;
        if (visible === portraitVisible) return;
        portraitVisible = visible;
        if (visible) speakRole();
        else stopVoice();
      }, { threshold: [0, 0.4] }).observe(document.getElementById('rolePortrait'));
    }
  }
}
