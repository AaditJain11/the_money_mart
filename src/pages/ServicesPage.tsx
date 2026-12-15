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
import { Reveal } from '../components/common/Reveal';
import { ALL_SOLUTIONS, INSURANCE_PRODUCTS, SITE_META } from '../data/siteData';

const SERVICE_CARDS = [
  {
    title: 'Mutual Funds & SIF',
    desc: 'Goal-aligned equity, hybrid, debt mutual funds and Specialised Investment Funds.',
    to: '/services/mutual-funds',
    icon: TrendingUp,
    span: 'lg:col-span-6',
  },
  {
    title: 'Life Insurance',
    desc: 'Term plans, whole life, endowment, and retirement annuity coverage.',
    to: '/services/life-insurance',
    icon: ShieldCheck,
    span: 'lg:col-span-6',
  },
  {
    title: 'General Insurance',
    desc: 'Health, motor, travel, home, office, liability, and group policies.',
    to: '/services/general-insurance',
    icon: Umbrella,
    span: 'lg:col-span-4',
  },
  {
    title: 'Direct Equity & PMS',
    desc: 'Advisory equity, Stock SIPs, depository services, and APMI PMS.',
    to: '/services/equity',
    icon: BarChart3,
    span: 'lg:col-span-4',
  },
  {
    title: 'Deposits & Fixed Income',
    desc: 'Corporate Fixed Deposits, NCDs, and Capital Gain Exemption Bonds.',
    to: '/services/fixed-income',
    icon: Landmark,
    span: 'lg:col-span-4',
  },
];

export function ServicesPage() {
  return (
    <div>
      <PageHeader
        badge="Wealth & Protection"
        title="Our Services"
        subtitle="Tailored investment and protection solutions across asset classes."
        breadcrumb="Services"
      />

      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          {/* Bento Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {SERVICE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.to} delayMs={idx * 50} className={card.span}>
                  <Link
                    to={card.to}
                    className="h-full bento-card bg-[#FAFAFB] hover:bg-white rounded-2xl border border-gray-200/90 hover:border-[#EC268F]/50 p-6 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-lg bg-white border border-gray-200 text-[#EC268F] flex items-center justify-center mb-4 group-hover:bg-[#EC268F] group-hover:text-white group-hover:border-[#EC268F] transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="font-serif text-xl font-bold text-[#1E1E24] group-hover:text-[#EC268F]">
                        {card.title}
                      </h2>
                      <p className="text-sm text-[#606062] mt-2 leading-relaxed">{card.desc}</p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EC268F]">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <Reveal className="lg:col-span-5 bg-[#F7F7F9] rounded-2xl border border-gray-200/80 p-6">
              <h3 className="font-serif text-lg font-bold text-[#1E1E24] mb-4">
                Solutions We Offer
              </h3>
              <ul className="space-y-2.5">
                {ALL_SOLUTIONS.map((sol) => (
                  <li
                    key={sol}
                    className="bg-white rounded-lg border border-gray-200/70 px-4 py-2.5 flex items-center gap-2.5 text-sm font-medium text-[#1E1E24]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EC268F] shrink-0" />
                    {sol}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delayMs={80}
              className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/90 p-6 flex flex-col justify-between gap-6"
            >
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1E1E24] mb-4">
                  Insurance Products
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {INSURANCE_PRODUCTS.map((prod) => (
                    <div
                      key={prod}
                      className="rounded-lg bg-[#FDF2F8]/70 border border-[#EC268F]/15 px-3.5 py-2.5 text-sm font-medium text-[#1E1E24]"
                    >
                      {prod}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={SITE_META.eBrochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#EC268F] hover:underline"
                >
                  <FileText className="w-4 h-4" />
                  Download E-Brochure
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-sm font-semibold transition-colors"
                >
                  Talk to Our Team
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
