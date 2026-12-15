import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface RouteSeoMeta {
  title: string;
  description: string;
}

const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    title: 'The Money Mart | AMFI Registered Mutual Fund Distributor',
    description:
      'Investing with a conscience since 2006. AMFI Registered Mutual Fund & SIF Distributor and APMI Registered PMS Distributor in Mumbai.',
  },
  '/about': {
    title: 'About Us | The Money Mart',
    description:
      'Founded in 2006 in Mumbai, The Money Mart helps investors gain control over their time with unbiased financial guidance.',
  },
  '/team': {
    title: 'Our Team | The Money Mart',
    description:
      'Meet founders Binoli Jain, Kushal Shah, Ankit Jain, and the Relationship Managers and Operations team at The Money Mart.',
  },
  '/services': {
    title: 'Services | The Money Mart',
    description:
      'Mutual Funds, SIF, PMS, Life & General Insurance, Direct Equity, Corporate Fixed Deposits, and Fixed Income solutions.',
  },
  '/services/mutual-funds': {
    title: 'Mutual Funds & SIF | The Money Mart',
    description:
      'Goal-aligned Mutual Fund SIPs and Specialised Investment Funds from an AMFI Registered Distributor in Mumbai.',
  },
  '/services/life-insurance': {
    title: 'Life Insurance | The Money Mart',
    description:
      'Term, whole life, endowment, and annuity solutions protecting your family and retirement milestones.',
  },
  '/services/general-insurance': {
    title: 'General Insurance | The Money Mart',
    description:
      'Health, motor, home, office, travel, liability, and group insurance protection from The Money Mart.',
  },
  '/services/equity': {
    title: 'Direct Equity & PMS | The Money Mart',
    description:
      'NSE & BSE advisory equity investing, Stock SIPs, depository services, and APMI Registered PMS distribution.',
  },
  '/services/fixed-income': {
    title: 'Deposits & Fixed Income | The Money Mart',
    description:
      'Corporate Fixed Deposits, Non-Convertible Debentures, Capital Gain Bonds, and fixed income options.',
  },
  '/calculators': {
    title: 'Financial Calculators | The Money Mart',
    description:
      'Interactive 3 Bucket Strategy, SIP, SIP Delay, Retirement, and Education financial planning calculators.',
  },
  '/calculators/three-bucket': {
    title: '3 Bucket Strategy Calculator | The Money Mart',
    description:
      'Stress-test retirement longevity month by month across Conservative, Aggressive, and Equity buckets.',
  },
  '/calculators/sip': {
    title: 'SIP Calculator | The Money Mart',
    description: 'Project long-term mutual fund wealth created through disciplined monthly SIPs.',
  },
  '/calculators/sip-delay': {
    title: 'SIP Delay Calculator | The Money Mart',
    description: 'Calculate the compounding wealth impact of delaying your monthly SIP start.',
  },
  '/calculators/retirement': {
    title: 'Retirement Calculator | The Money Mart',
    description:
      'Estimate your inflation-adjusted retirement corpus target and monthly savings plan.',
  },
  '/calculators/education': {
    title: 'Education Calculator | The Money Mart',
    description:
      'Plan ahead for your child’s higher education with inflation-adjusted cost projections.',
  },
  '/investor-awareness': {
    title: 'Investor Awareness Programme | The Money Mart',
    description:
      'Financial literacy workshops conducted by The Money Mart for corporates, colleges, and associations.',
  },
  '/contact': {
    title: 'Contact Us | The Money Mart',
    description:
      'Reach our Lower Parel and Santacruz offices in Mumbai via direct call, Google Maps, or inquiry form.',
  },
  '/disclosures': {
    title: 'Disclosures | The Money Mart',
    description:
      'AMFI and APMI registrations, mutual fund risk factors, regular plan disclosures, and grievance officer details.',
  },
  '/disclaimer': {
    title: 'Disclaimer | The Money Mart',
    description: 'Website usage disclaimer for The Money Mart (www.themoneymart.in).',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | The Money Mart',
    description: 'How The Money Mart collects, protects, and handles investor information.',
  },
  '/terms': {
    title: 'Terms & Conditions | The Money Mart',
    description: 'Terms and conditions governing use of The Money Mart website and services.',
  },
};

export function RouteSeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = ROUTE_SEO[pathname] ?? ROUTE_SEO['/'];
    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    const canonicalUrl = `https://www.themoneymart.in${pathname === '/' ? '/' : pathname}`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', canonicalUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('href', canonicalUrl);
  }, [pathname]);

  return null;
}
