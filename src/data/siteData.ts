export const SITE_META = {
  brandName: 'The Money Mart',
  tagline: 'An AMFI Registered Mutual Fund Distributor',
  foundedYear: 2006,
  philosophyQuote: 'Investing with a conscience',
  portfolioLoginUrl: 'https://themoneymart.investwell.app',
  portfolioLoginAppUrl: 'https://themoneymart.investwell.app/app/#/login',
  eBrochureUrl: 'https://www.themoneymart.in/TMM_Brochure_2026.pdf',
  blogUrl: 'https://themoneymanagers.blogspot.com/',
  appStoreUrl: 'https://itunes.apple.com/us/app/TheMoneyMart/id1435892806?mt=8',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.iw.themoneymanagers&hl=en',
  trailCommissionSheetUrl:
    'https://docs.google.com/spreadsheets/d/1O_OfIbUfrBbseMgR0VWU9djVucSILg5SKPa7iSNQqIc/edit?gid=1162782977#gid=1162782977',
  sebiFilingsUrl: 'https://www.sebi.gov.in/filings/mutual-funds.html',
  amfiCodeUrl: 'https://resources.investwellonline.com/due-diligence/AMFI_Code-of-Conduct.pdf',
  emails: {
    services: 'services@themoneymart.in',
    info: 'info@themoneymart.in',
    grievance: 'binoli@themoneymart.in',
  },
  socials: {
    facebook: 'https://www.facebook.com/themoneymartindia',
    instagram: 'https://www.instagram.com/the_money_mart/',
    linkedin: 'https://in.linkedin.com/company/the-money-mart',
  },
};

export const REGISTRATIONS = [
  'AMFI Registered Mutual Fund & SIF Distributor | ARN-360702 | Date of Initial Registration: 15-MAY-2026 | Current Validity: 14-MAY-2029',
  'AMFI Registered Mutual Fund & SIF Distributor | ARN-82677 | Date of Initial Registration: 01/07/2026 | Current Validity: 30/06/2029',
  'APMI Registered PMS Distributor (APRN-04140)',
];

export const RISK_DISCLOSURE =
  'Investments in Mutual Funds are subject to market risks. Read all scheme-related documents carefully before investing. Mutual Fund Schemes do not assure or guarantee any returns. Past performance of any Mutual Fund Scheme may or may not be sustained in the future. There is no guarantee that the investment objective of any suggested Scheme will be achieved. Investors are advised to evaluate the exit load, Total Expense Ratio (TER), and other applicable costs before making any investment decision. We deal only in Regular Plans of Mutual Fund Schemes and earn a trail commission on client investments. Commission earnings are disclosed to clients at the time of investment. Direct Plans are available for all Mutual Fund Schemes and offer the advantage of a lower expense ratio. As we are not entitled to earn any commission on Direct Plans, we do not deal in them.';

export const OFFICES = [
  {
    name: 'Lower Parel Office',
    address: 'B/446, 447 Lodha Signet, Senapati Bapat Marg, Lower Parel, Mumbai - 400013',
    phones: ['7208937882', '7208937881'],
  },
  {
    name: 'Santacruz Office',
    address: '6/45, Old Anand Nagar, Near Lions Medical Center, Off W. Exp. Highway, Santacruz East, Mumbai - 400055',
    phones: ['+91 22 61588921', '+91 22 61588922', '+91 22 61588923'],
    displayPhones: '+91 22 61588921 / 22 / 23',
  },
];

export const LEADERSHIP_CONTACTS = [
  { name: 'Binoli Dodhiwala Jain', phone: '+91 9820843618', email: 'binoli@themoneymart.in' },
  { name: 'Kushal Shah', phone: '+91 9819834184' },
  { name: 'Ankit Jain', phone: '+91 9773408335' },
];

export const CORE_SERVICES = [
  {
    id: 'mutual-funds',
    title: 'Mutual Funds',
    shortDesc: 'Diversified, professionally managed mutual fund schemes tailored to your long-term wealth goals.',
    path: '/services/mutual-funds',
    iconName: 'TrendingUp' as const,
  },
  {
    id: 'life-insurance',
    title: 'Life Insurance',
    shortDesc: 'Comprehensive protection against premature loss, retirement income gaps, and critical illness.',
    path: '/services/life-insurance',
    iconName: 'ShieldCheck' as const,
  },
  {
    id: 'general-insurance',
    title: 'General Insurance',
    shortDesc: 'Health, motor, home, office, travel, liability, and group insurance protection.',
    path: '/services/general-insurance',
    iconName: 'Umbrella' as const,
  },
  {
    id: 'equity',
    title: 'Direct Equity & PMS',
    shortDesc: 'Advisory-based equity investing, Stock SIPs, Depository Services, and APMI-registered PMS.',
    path: '/services/equity',
    iconName: 'BarChart3' as const,
  },
  {
    id: 'fixed-income',
    title: 'Deposits & Fixed Income',
    shortDesc: 'Corporate Fixed Deposits, Non-Convertible Debentures, Capital Gain & Tax-Free Bonds.',
    path: '/services/fixed-income',
    iconName: 'Landmark' as const,
  },
  {
    id: 'portfolio-login',
    title: 'Portfolio Login',
    shortDesc: 'Track your live holdings, SIPs, asset allocation, and capital gains reports anytime.',
    path: SITE_META.portfolioLoginAppUrl,
    external: true,
    iconName: 'LayoutDashboard' as const,
  },
];

export const ALL_SOLUTIONS = [
  'Mutual Funds',
  'Specialised Investment Funds (SIF)',
  'Portfolio Management Services (PMS)',
  'Insurance: Life, Health & General',
  'Direct Equity',
  'Fixed Income Instruments: Fixed Deposit, Bonds, P2P Investments',
  'Alternative Investments',
];

export const EXPERTISE_LIST = [
  'Direct Equity',
  'Mutual Funds',
  'Portfolio Management Services',
  'Alternate Investment Funds',
  'Corporate Fixed Deposits',
  'Fixed Income Products',
  'Sovereign Gold Bonds',
  'Life Insurance',
  'Health Insurance',
  'General Insurance',
  'Will Writing Services',
];

export const INSURANCE_PRODUCTS = [
  'Life Insurance',
  'Health Insurance',
  'Personal Accident Cover',
  'Motor Insurance',
  'Overseas Travel Insurance',
  'House Insurance & Office Insurance',
  'Liability Insurance',
  'All Types of Group Insurance',
];

export const EDUCATE_LINKS = [
  {
    title: 'Why continue investing through SIPs in a volatile market?',
    source: 'Mutual Funds Sahi Hai',
    url: 'https://www.mutualfundssahihai.com/en/why-continue-investing-through-sips-volatile-market',
  },
  {
    title: 'What Is Insurance — Meaning, Its Types & Benefits',
    source: 'ET Money',
    url: 'https://www.etmoney.com/learn/insurance/know-everything-about-insurance-and-why-you-should-have-insurance/',
  },
  {
    title: 'What Is Equity Market? — Meaning, Benefits & Types',
    source: 'Nuvama Wealth',
    url: 'https://www.nuvamawealth.com/investology/introduction-to-equity-market-2c671b/what-is-equity-market---meaning-benefits--types-f2d061',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Mr. Sanket Dange',
    role: 'General Manager Projects, WNS Global Services',
    quote:
      'I have benefited with their (The Money Mart) competency and financial wisdom that progressed dramatically in wealth collection. Hopefully will continue on same path and progress more!!! Surely recommend anyone to grow on personal financial growth!!',
  },
  {
    name: 'Mr. Nirav Nagada',
    role: 'Assistant Manager - PWC',
    quote:
      'I wanted to start investment via mutual funds but didnt had much idea about how to go about it. Than, my wife got an opportunity to interact with Binoli and we knew that we have trusted financial advisor / planner who will guide us to reach our financial goals. The journey is almost 7-8 years old now and she has not given us any chance to complaint about anything. Binoli and her team is always available to assist for any type of queries and advise. Binoli is a SME - Subject Matter Expert in her areas.',
  },
  {
    name: 'Ms. Farzeen Khan',
    role: 'Creative Producer',
    quote:
      'As someone who has always been intimidated by money, finance and all things numbers, saving anything has always been close to impossible for me. Finding Binoli was a Godsend. We had an in depth consultation initially, following which we set up regular payments in mutual funds. Barely 6 months later, for the first time in my life I have some kind of savings, which feels great. They are also very reasonably priced. Would definitely recommend.',
  },
  {
    name: 'Ms. Ishira Kumar',
    role: 'Food Stylist & Photographer',
    quote:
      'Having worked with fund managers from big banks before, I was extremely happy with Binoli and The Money Mart. Personalised attention, from a fund manager who understood exactly what I wanted. As an inexperienced investor, I am constantly amazed by the patience with which they explain (and re-explain) everything to me, going far beyond the job requirement. Advice is given readily and happily, with zero expectations and demands, and at a moments notice. Every call is answered, and every message is met with a prompt reply. Also, the excellent returns are the proof of the pudding, of a highly effective and capable team. 5 stars, A+ from me! Thank you!',
  },
  {
    name: 'Mr. Manthan Davda',
    role: 'Key Account Manager, IQVIA Consulting and Information Services India Pvt Ltd',
    quote:
      'The Money Mart name inspires trust and customer focus. Have always helped me in managing my portfolio in the best way and given me the correct guidance whenever required. Also best thing is the team is always just a call and message away and very very helpful. I was a young investor when I came to The Money Mart and they have taken excellent care of my financial requirements.',
  },
  {
    name: 'Sujata Bhide',
    role: 'Homemaker',
    quote:
      'Binoli is wonderful and is able to explain the nuances of various investing mechanisms in very simple language which is very helpful.',
  },
];

export const TEAM_FOUNDERS = [
  {
    name: 'Binoli Jain',
    title: 'Founder & Chief Emotions Officer',
    bio: 'Binoli has over 20 years of experience managing client portfolios in the Indian capital markets. She\'s the "Chief Emotions Officer", as she specializes in understanding clients\' emotions, deciphering profiles, and assisting in the selection of the right financial products. She believes in two strong principles — wise asset allocation and investing with a conscience.',
    linkedin: 'https://www.linkedin.com/in/binoli-dodhiwala-jain',
    initials: 'BJ',
  },
  {
    name: 'Kushal Shah',
    title: 'Founder',
    bio: 'Kushal has worked in the financial services industry for over 16 years. Kushal is an entrepreneur with expertise in insurance, finance, and investments, helping individuals and businesses make smarter financial decisions. With a deep understanding of wealth creation, risk management, and financial discipline, he believes in balancing strategic investments with a fulfilling lifestyle.',
    linkedin: 'https://www.linkedin.com/in/kushal-shah-2b031a1a',
    initials: 'KS',
  },
  {
    name: 'Ankit Jain',
    title: 'Founder',
    bio: 'With over a decade of experience in the mutual fund industry, Ankit brings deep market insight, strong leadership, and a people-first approach. A Bachelor of Commerce graduate, he has worked with leading asset managers like DSP and PGIM, where he led sales teams and supported business growth. Known for his hands-on style and strong distributor relationships, he blends strategic thinking with practical execution to create long-term value for clients and partners.',
    linkedin: 'https://www.linkedin.com/in/ankit-jain-a1956437',
    initials: 'AJ',
  },
];

export const RELATIONSHIP_MANAGERS = [
  'Hitesh Govale',
  'Dumpy Gangar',
  'Atul Gohel',
  'Harsh Salvi',
  'Parin Vora',
  'Nandini Karani',
  'Parth Purohit',
  'Pooja Jakhariya',
];

export const OPERATIONS_TEAM = ['Pooja Girhe', 'Divya Patel', 'Glazy Fernandes', 'Surendra Kumar'];

export const FOOT_SOLDIERS = ['Tukaram Jadhav', 'Abhishek Khapane', 'Archana Mandavkar'];

export const IAP_TOPICS = [
  'Financial Advisory',
  'Insurance Planning',
  'Investment Planning',
  'Retirement Planning',
  'Tax Planning',
  'Estate Planning',
];

export const IAP_ORGANIZATIONS = [
  'H. N. Reliance Foundation Hospital',
  'Rotary Club of Thane Lake City',
  'Crisil Ltd',
  'Bank Of America Merrill Lynch',
  'Cipla Ltd',
  'Jardine Lloyd Thompson (JLT)',
  'Blue Star India',
  'Jet Airways Ltd',
  'Piramal',
  'Harvard Business School',
  'Glenmark Ltd',
  'Khaitan & Co',
  'Vogue India',
  'Aegis Logistics Ltd',
  'Integrated Spaces Ltd',
  'Evolute Systems Ltd',
  'Dawood Baug Municipal School',
  'Ketchum Sampark',
];
