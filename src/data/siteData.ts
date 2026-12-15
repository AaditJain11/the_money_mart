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
    phones: ['+91 7208937882', '+91 7208937881'],
    displayList: ['7208937882', '7208937881'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=The+Money+Mart,+B/446,+447+Lodha+Signet,+Senapati+Bapat+Marg,+Lower+Parel,+Mumbai+400013',
  },
  {
    name: 'Santacruz Office',
    address: '6/45, Old Anand Nagar, Near Lions Medical Center, Off W. Exp. Highway, Santacruz East, Mumbai - 400055',
    phones: ['+91 22 61588921', '+91 22 61588922', '+91 22 61588923'],
    displayList: ['+91 22 61588921', '+91 22 61588922', '+91 22 61588923'],
    displayPhones: '+91 22 61588921 / 22 / 23',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=6/45,+Old+Anand+Nagar,+Near+Lions+Medical+Center,+Santacruz+East,+Mumbai+400055',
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
    shortDesc: 'Diversified, professionally managed portfolios aligned with your goals.',
    path: '/services/mutual-funds',
    iconName: 'TrendingUp' as const,
  },
  {
    id: 'life-insurance',
    title: 'Life Insurance',
    shortDesc: 'Protection for your family, retirement income, and health milestones.',
    path: '/services/life-insurance',
    iconName: 'ShieldCheck' as const,
  },
  {
    id: 'general-insurance',
    title: 'General Insurance',
    shortDesc: 'Health, motor, home, office, travel, and group protection.',
    path: '/services/general-insurance',
    iconName: 'Umbrella' as const,
  },
  {
    id: 'equity',
    title: 'Direct Equity & PMS',
    shortDesc: 'Advisory-based equity investing, Stock SIPs, and APMI-registered PMS.',
    path: '/services/equity',
    iconName: 'BarChart3' as const,
  },
  {
    id: 'fixed-income',
    title: 'Deposits & Fixed Income',
    shortDesc: 'Corporate FDs, NCDs, Capital Gain Bonds, and Tax-Free Bonds.',
    path: '/services/fixed-income',
    iconName: 'Landmark' as const,
  },
  {
    id: 'portfolio-login',
    title: 'Portfolio Login',
    shortDesc: 'Track holdings, SIPs, and capital gains reports anytime.',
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

export const TEAM_FOUNDERS = [
  {
    name: 'Binoli Jain',
    title: 'Founder · Chief Emotions Officer',
    bio: 'Over 20 years managing client portfolios in Indian capital markets, specializing in asset allocation, understanding investor psychology, and investing with a conscience.',
    linkedin: 'https://www.linkedin.com/in/binoli-dodhiwala-jain',
    photo: '/images/team/binoli.jpg',
    initials: 'BJ',
  },
  {
    name: 'Kushal Shah',
    title: 'Founder',
    bio: 'Over 16 years in financial services with expertise in insurance, finance, and wealth creation—helping individuals and businesses build disciplined portfolios.',
    linkedin: 'https://www.linkedin.com/in/kushal-shah-2b031a1a',
    photo: '/images/team/kushal.jpg',
    initials: 'KS',
  },
  {
    name: 'Ankit Jain',
    title: 'Founder',
    bio: 'Over a decade in the mutual fund industry including leadership roles at DSP and PGIM, blending strategic market insight with hands-on client execution.',
    linkedin: 'https://www.linkedin.com/in/ankit-jain-a1956437',
    photo: '/images/team/ankit.jpg',
    initials: 'AJ',
  },
];

export const RELATIONSHIP_MANAGERS = [
  { name: 'Hitesh Govale', photo: '/images/team/hitesh.jpg' },
  { name: 'Dumpy Gangar', photo: '/images/team/dumpy.jpg' },
  { name: 'Atul Gohel', photo: '/images/team/atul.jpg' },
  { name: 'Harsh Salvi', photo: '/images/team/harsh.jpg' },
  { name: 'Parin Vora', photo: '/images/team/parin.jpg' },
  { name: 'Nandini Karani', photo: '/images/team/nandini.jpg' },
  { name: 'Parth Purohit', photo: '/images/team/parth.jpg' },
  { name: 'Pooja Jakhariya', photo: '/images/team/pooja_j.jpg' },
];

export const OPERATIONS_TEAM = [
  { name: 'Pooja Girhe', photo: '/images/team/pooja.jpg' },
  { name: 'Divya Patel', photo: '/images/team/divya.jpg' },
  { name: 'Glazy Fernandes', photo: '/images/team/glazy.jpg' },
  { name: 'Surendra Kumar', photo: '/images/team/surendra.jpg' },
];

export const FOOT_SOLDIERS = [
  { name: 'Tukaram Jadhav', photo: '/images/team/tukaram.jpg' },
  { name: 'Abhishek Khapane', photo: '/images/team/abhishek.jpg' },
  { name: 'Archana Mandavkar', photo: '/images/team/archana.jpg' },
];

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
