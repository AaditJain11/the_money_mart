import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileText,
  Landmark,
  ShieldCheck,
  TrendingUp,
  Umbrella,
} from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ALL_SOLUTIONS, INSURANCE_PRODUCTS, SITE_META } from '../data/siteData';

const SERVICE_CARDS = [
  {
    title: 'Mutual Funds & SIF',
    desc: 'Goal-aligned equity, hybrid, debt mutual fund portfolios and Specialised Investment Funds (SIF) built via disciplined SIPs and asset allocation.',
    to: '/services/mutual-funds',
    icon: TrendingUp,
  },
  {
    title: 'Life Insurance',
    desc: 'Term plans, whole life, endowment, annuity, and family income protection tailored to cover life milestones.',
    to: '/services/life-insurance',
    icon: ShieldCheck,
  },
  {
    title: 'General Insurance',
    desc: 'Comprehensive health, motor, travel, home, office, liability, and group coverage to shield your assets.',
    to: '/services/general-insurance',
    icon: Umbrella,
  },
  {
    title: 'Direct Equity & PMS',
    desc: 'Primary & secondary market advisory, Stock SIPs, depository services, and APMI-registered Portfolio Management Services.',
    to: '/services/equity',
    icon: BarChart3,
  },
  {
    title: 'Deposits & Fixed Income',
    desc: 'Corporate Fixed Deposits, Non-Convertible Debentures, Capital Gain Exemption Bonds, and fixed-income instruments.',
    to: '/services/fixed-income',
    icon: Landmark,
  },
];

export function ServicesPage() {
  return (
    <div>
      <PageHeader
        badge="Wealth & Protection Suite"
        title="Our Services"
        subtitle="We provide a wide range of investment and protection solutions tailored to your goals, risk profile, and time horizon."
        breadcrumb="Services"
      />

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          {/* Core Service Detail Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="bg-white rounded-2xl border border-gray-200/90 p-6 hover:border-[#EC268F]/50 hover:shadow-lg transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#FDF2F8] text-[#EC268F] flex items-center justify-center mb-4 group-hover:bg-[#EC268F] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h2 className="text-lg font-bold text-[#1E1E24] group-hover:text-[#EC268F]">
                      {card.title}
                    </h2>
                    <p className="text-sm text-[#606062] mt-2 leading-relaxed">{card.desc}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EC268F]">
                    Explore Details <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Complete Offerings & Insurance Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#F7F7F9] rounded-3xl border border-gray-200/80 p-7 sm:p-8">
              <h3 className="text-xl font-extrabold text-[#1E1E24] mb-5">
                Solutions Provided by The Money Mart
              </h3>
              <ul className="space-y-3">
                {ALL_SOLUTIONS.map((sol) => (
                  <li
                    key={sol}
                    className="bg-white rounded-xl border border-gray-200/70 px-4 py-3 flex items-center gap-3 text-sm font-semibold text-[#1E1E24]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EC268F] shrink-0" />
                    {sol}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-3xl border border-gray-200/90 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-[#1E1E24] mb-5">
                  Insurance Products We Deal In
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {INSURANCE_PRODUCTS.map((prod) => (
                    <div
                      key={prod}
                      className="rounded-xl bg-[#FDF2F8]/70 border border-[#EC268F]/15 px-4 py-3 text-sm font-medium text-[#1E1E24]"
                    >
                      {prod}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={SITE_META.eBrochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#EC268F] hover:underline"
                >
                  <FileText className="w-4 h-4" />
                  Download E-Brochure (PDF)
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-sm font-semibold transition-colors"
                >
                  Talk to Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
