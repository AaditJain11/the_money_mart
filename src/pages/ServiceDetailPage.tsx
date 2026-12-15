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
  paragraphs: string[];
  sections: { heading: string; bullets: string[] }[];
  calculatorCta?: { label: string; to: string };
}

const SERVICE_CONTENT: Record<ServiceSlug, ServiceDetailConfig> = {
  'mutual-funds': {
    badge: 'AMFI Registered Distributor',
    title: 'Mutual Funds & SIF',
    subtitle:
      'Cost-effective, professionally managed, and diversified investment avenues designed to align with your financial goals.',
    paragraphs: [
      'With growing awareness towards investments, Mutual Funds have emerged as a highly popular investment option among investors in India, replicating trends witnessed across the globe. Mutual Funds score over several other asset classes given the advantages of convenience and professional management while striving toward capital appreciation, protection, and income generation.',
      'A mutual fund pools the money of investors sharing a common objective to invest across securities such as equities, bonds, money market instruments, gold, or a combination of these—providing built-in diversification managed by experienced fund managers.',
    ],
    sections: [
      {
        heading: 'Key Mutual Fund Pillars',
        bullets: [
          'Systematic Investment Plans (SIPs) for disciplined rupee-cost averaging',
          'Diversification across equity, debt, hybrid, and Specialised Investment Funds (SIF)',
          'Goal-mapped Regular Plan distribution with transparent trail commission disclosure',
          'Ongoing portfolio monitoring via web portal and iOS/Android mobile apps',
        ],
      },
    ],
    calculatorCta: { label: 'Try the SIP Calculator', to: '/calculators/sip' },
  },
  'life-insurance': {
    badge: 'Family Protection',
    title: 'Life Insurance',
    subtitle:
      'Safeguarding your family’s financial future against unforeseen events, retirement income gaps, and health uncertainties.',
    paragraphs: [
      'Life insurance is coverage that pays out a defined sum to the insured or their designated beneficiaries upon covered life events. Because protection spans multiple years or decades, premiums are structured periodically—monthly, quarterly, or annually.',
      'We evaluate your liabilities, dependents, and long-term commitments before recommending suitable life cover.',
    ],
    sections: [
      {
        heading: 'Risks Covered',
        bullets: ['Premature death', 'Income during retirement', 'Critical illness'],
      },
      {
        heading: 'Main Life Insurance Products',
        bullets: [
          'Term Insurance Plans',
          'Whole Life Plans',
          'Endowment Plans',
          'Investment-Linked Plans',
          'Life Annuity Plans',
          'Medical & Health Riders',
        ],
      },
    ],
  },
  'general-insurance': {
    badge: 'Asset & Liability Shield',
    title: 'General Insurance',
    subtitle:
      'Comprehensive non-life policies protecting your health, vehicles, property, travel, and business liabilities.',
    paragraphs: [
      'General insurance protects you against financial losses and damages beyond those covered by life insurance. Most general insurance policies cover an annual term, helping ensure you and your family or enterprise stay protected against unforeseen disruptions.',
    ],
    sections: [
      {
        heading: 'Risks Covered',
        bullets: [
          'Property loss (such as vehicle theft or fire damage to home/office)',
          'Third-party legal liability arising from accidental damage',
          'Accidental death, injury, and hospitalization expenses',
        ],
      },
      {
        heading: 'General Insurance Products',
        bullets: [
          'Medical and Health Insurance',
          'Motor Insurance',
          'Fire / Houseowners / Householders & Office Insurance',
          'Personal Accident Cover',
          'Overseas Travel Insurance',
          'Liability & All Types of Group Insurance',
        ],
      },
    ],
  },
  equity: {
    badge: 'Capital Markets & APMI PMS',
    title: 'Direct Equity & PMS',
    subtitle:
      'Disciplined, research-backed participation in Indian primary and secondary equity markets.',
    paragraphs: [
      'The Money Mart caters to both primary and secondary market segments under equity. While the primary market enables new capital issuance, the secondary market provides liquidity across thousands of listed companies on the National Stock Exchange (NSE) and Bombay Stock Exchange (BSE).',
      'Holding cash alone often fails to outpace long-term inflation. The key to successful equity investing lies in appreciating long-term compounding and maintaining discipline through day-to-day market volatility.',
    ],
    sections: [
      {
        heading: 'Services Under Equity Investment',
        bullets: [
          'Advisory-based Direct Equity Trading',
          'Depository Services',
          'Portfolio Management Services (APMI Registered PMS Distributor — APRN-04140)',
          'Stock SIP for staggered equity accumulation',
          'Online & Mobile Trading access',
        ],
      },
    ],
  },
  'fixed-income': {
    badge: 'Stability & Predictable Yield',
    title: 'Deposits & Fixed Income',
    subtitle:
      'Fixed-rate instruments designed for conservative investors seeking capital stability and predictable yields.',
    paragraphs: [
      'Fixed-interest avenues remain a core pillar for Indian savers. However, with evolving interest rate cycles and inflation, investors often look beyond traditional bank deposits toward higher-yielding, quality-rated fixed income opportunities.',
      'Corporate Fixed Deposits are placed directly with vetted companies for specified tenures and fixed rates—offering predictable income streams for low-risk allocations.',
    ],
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

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              {content.paragraphs.map((p) => (
                <p key={p} className="text-base text-[#606062] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {content.sections.map((sec) => (
                <div
                  key={sec.heading}
                  className="bg-[#FAFAFB] rounded-2xl border border-gray-200/80 p-6"
                >
                  <h2 className="text-lg font-bold text-[#1E1E24] mb-4">{sec.heading}</h2>
                  <ul className="space-y-2.5">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-[#606062]">
                        <CheckCircle2 className="w-4 h-4 text-[#EC268F] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {content.calculatorCta && (
              <div className="bg-[#FDF2F8] border border-[#EC268F]/20 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-[#1E1E24]">
                    Plan Your Mutual Fund SIP Today
                  </h3>
                  <p className="text-xs text-[#606062] mt-0.5">
                    Use our interactive calculator to visualize long-term compounding.
                  </p>
                </div>
                <Link
                  to={content.calculatorCta.to}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-sm font-semibold transition-colors shrink-0"
                >
                  <Calculator className="w-4 h-4" />
                  {content.calculatorCta.label}
                </Link>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#F7F7F9] rounded-2xl border border-gray-200/80 p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#1E1E24] mb-4">
                All Services
              </h3>
              <nav className="space-y-1.5">
                {SIDEBAR_ITEMS.map((item) => (
                  <NavLink
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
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

            <div className="bg-white rounded-2xl border border-gray-200/90 p-6 space-y-3">
              <h3 className="text-base font-bold text-[#1E1E24]">Need Personalized Guidance?</h3>
              <p className="text-xs text-[#606062] leading-relaxed">
                Connect with our Lower Parel or Santacruz team to discuss your portfolio and goals.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-[#1E1E24] hover:bg-[#EC268F] text-white text-sm font-semibold transition-colors"
              >
                Schedule a Consultation
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
