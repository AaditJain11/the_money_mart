import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, Calculator, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';

export type ServiceSlug =
  | 'mutual-funds'
  | 'life-insurance'
  | 'general-insurance'
  | 'equity'
  | 'fixed-income';

interface ServiceDetailConfig {
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  summary: string;
  sections: { heading: string; bullets: string[] }[];
  calculatorCta?: { label: string; to: string };
}

const SERVICE_CONTENT: Record<ServiceSlug, ServiceDetailConfig> = {
  'mutual-funds': {
    badge: 'AMFI Registered Distributor',
    title: 'Mutual Funds & SIF',
    subtitle: 'Professionally managed, diversified schemes aligned with your wealth goals.',
    image: '/images/hero-wealth.jpg',
    summary:
      'Mutual funds pool investor capital into diversified baskets of equities, bonds, or gold—combining professional fund management with liquidity and SIP discipline.',
    sections: [
      {
        heading: 'Key Highlights',
        bullets: [
          'Systematic Investment Plans (SIPs) for rupee-cost averaging',
          'Equity, debt, hybrid, and Specialised Investment Funds (SIF)',
          'Regular-Plan distribution with transparent commission disclosure',
          'Live portfolio & capital gain tracking on web and mobile apps',
        ],
      },
    ],
    calculatorCta: { label: 'Open SIP Calculator', to: '/calculators/sip' },
  },
  'life-insurance': {
    badge: 'Family Protection',
    title: 'Life Insurance',
    subtitle: 'Safeguarding your dependents against life’s uncertainties.',
    image: '/images/bento-family.jpg',
    summary:
      'Life insurance pays a defined benefit to your nominees upon covered events—protecting liabilities, income replacement, and retirement milestones.',
    sections: [
      {
        heading: 'Risks Covered',
        bullets: ['Premature death', 'Income during retirement', 'Critical illness'],
      },
      {
        heading: 'Main Products',
        bullets: [
          'Term & Whole Life Plans',
          'Endowment & Investment-Linked Plans',
          'Life Annuity Plans',
          'Medical & Health Riders',
        ],
      },
    ],
  },
  'general-insurance': {
    badge: 'Asset & Liability Shield',
    title: 'General Insurance',
    subtitle: 'Comprehensive annual protection for health, property, motor, and travel.',
    image: '/images/bento-family.jpg',
    summary:
      'General insurance shields individuals and businesses against medical expenses, property loss, accidents, and third-party liabilities.',
    sections: [
      {
        heading: 'Risks Covered',
        bullets: [
          'Property loss (vehicle theft, fire, or office damage)',
          'Third-party legal liability',
          'Accidental injury & hospitalization',
        ],
      },
      {
        heading: 'Main Products',
        bullets: [
          'Health & Personal Accident Insurance',
          'Motor & Overseas Travel Insurance',
          'Home, Fire & Office Insurance',
          'Liability & Group Insurance',
        ],
      },
    ],
  },
  equity: {
    badge: 'Capital Markets & APMI PMS',
    title: 'Direct Equity & PMS',
    subtitle: 'Research-backed participation across NSE & BSE primary and secondary markets.',
    image: '/images/bento-desk.jpg',
    summary:
      'Long-term equity participation helps outpace inflation when paired with patience and disciplined asset allocation rather than reacting to daily volatility.',
    sections: [
      {
        heading: 'Equity Offerings',
        bullets: [
          'Advisory-based Direct Equity Trading',
          'Depository Services',
          'Portfolio Management Services (APMI APRN-04140)',
          'Stock SIP & Online/Mobile Trading',
        ],
      },
    ],
  },
  'fixed-income': {
    badge: 'Predictable Yield',
    title: 'Deposits & Fixed Income',
    subtitle: 'Fixed-rate instruments for conservative capital preservation and steady income.',
    image: '/images/bento-lounge.jpg',
    summary:
      'Corporate Fixed Deposits and vetted debt instruments offer fixed tenures and competitive yields for low-risk portfolio allocations.',
    sections: [
      {
        heading: 'Fixed Income Offerings',
        bullets: [
          'Corporate Fixed Deposits',
          'Non-Convertible Debentures (NCDs)',
          'Capital Gain Exemption Bonds (54EC)',
          'Tax-Free & Fixed Income Bonds',
        ],
      },
    ],
  },
};

const SIDEBAR_ITEMS: { slug: ServiceSlug; label: string }[] = [
  { slug: 'mutual-funds', label: 'Mutual Funds & SIF' },
  { slug: 'life-insurance', label: 'Life Insurance' },
  { slug: 'general-insurance', label: 'General Insurance' },
  { slug: 'equity', label: 'Direct Equity & PMS' },
  { slug: 'fixed-income', label: 'Deposits & Fixed Income' },
];

export function ServiceDetailPage({ slug }: { slug: ServiceSlug }) {
  const content = SERVICE_CONTENT[slug];

  return (
    <div>
      <PageHeader
        badge={content.badge}
        title={content.title}
        subtitle={content.subtitle}
        breadcrumb={content.title}
      />

      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <img
              src={content.image}
              alt={content.title}
              className="w-full h-60 sm:h-72 object-cover rounded-2xl border border-gray-200/80"
            />

            <p className="text-base text-[#606062] leading-relaxed">{content.summary}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {content.sections.map((sec) => (
                <div
                  key={sec.heading}
                  className="bg-[#FAFAFB] rounded-xl border border-gray-200/80 p-5"
                >
                  <h2 className="font-serif text-base font-bold text-[#1E1E24] mb-3">{sec.heading}</h2>
                  <ul className="space-y-2">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-[#606062]">
                        <CheckCircle2 className="w-4 h-4 text-[#EC268F] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {content.calculatorCta && (
              <div className="bg-[#FDF2F8] border border-[#EC268F]/20 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-base font-bold text-[#1E1E24]">Plan Your Mutual Fund SIP</h3>
                  <p className="text-xs text-[#606062] mt-0.5">
                    Visualize compounding across your chosen horizon.
                  </p>
                </div>
                <Link
                  to={content.calculatorCta.to}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-sm font-semibold transition-colors shrink-0"
                >
                  <Calculator className="w-4 h-4" />
                  {content.calculatorCta.label}
                </Link>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-[#F7F7F9] rounded-xl border border-gray-200/80 p-5">
              <h3 className="font-serif text-sm font-bold text-[#1E1E24] mb-3">
                All Services
              </h3>
              <nav className="space-y-1.5">
                {SIDEBAR_ITEMS.map((item) => (
                  <NavLink
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EC268F] text-white font-semibold'
                          : 'bg-white text-[#606062] hover:text-[#EC268F]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="bg-white rounded-xl border border-gray-200/90 p-5 space-y-3">
              <h3 className="font-serif text-base font-bold text-[#1E1E24]">Need Guidance?</h3>
              <p className="text-xs text-[#606062]">
                Connect with our Lower Parel or Santacruz team.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-lg bg-[#1E1E24] hover:bg-[#EC268F] text-white text-sm font-semibold transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
