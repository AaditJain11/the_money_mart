import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  Landmark,
  Layers,
  LayoutDashboard,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Umbrella,
} from 'lucide-react';
import {
  CORE_SERVICES,
  EDUCATE_LINKS,
  EXPERTISE_LIST,
  SITE_META,
} from '../data/siteData';

const SERVICE_ICONS = {
  TrendingUp,
  ShieldCheck,
  Umbrella,
  BarChart3,
  Landmark,
  Layers,
  LayoutDashboard,
};

const CALCULATOR_CARDS = [
  {
    title: '3 Bucket Strategy',
    desc: 'Our flagship retirement planner—allocate across Conservative, Aggressive & Equity buckets month by month.',
    to: '/calculators/three-bucket',
    icon: Layers,
    featured: true,
  },
  {
    title: 'SIP Calculator',
    desc: 'Project wealth from monthly mutual fund SIPs.',
    to: '/calculators/sip',
    icon: TrendingUp,
  },
  {
    title: 'SIP Delay Calculator',
    desc: 'See the compounding cost of postponing your SIP.',
    to: '/calculators/sip-delay',
    icon: Clock,
  },
  {
    title: 'Retirement Calculator',
    desc: 'Plan your inflation-adjusted retirement corpus.',
    to: '/calculators/retirement',
    icon: Landmark,
  },
  {
    title: 'Education Calculator',
    desc: 'Estimate future college costs and monthly SIPs.',
    to: '/calculators/education',
    icon: GraduationCap,
  },
];

export function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FDF2F8]/70 via-white to-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-[#EC268F]/25 text-xs font-semibold text-[#EC268F]">
                <span className="w-2 h-2 rounded-xs bg-[#EC268F]" />
                Investing with a Conscience · Since 2006
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1E1E24] leading-[1.12]">
                Wealth Planning Built Around{' '}
                <span className="text-[#EC268F]">Your Life Goals</span>
              </h1>

              <p className="text-base text-[#606062] leading-relaxed max-w-xl">
                AMFI Registered Mutual Fund &amp; SIF Distributor and APMI Registered PMS
                Distributor in Mumbai—delivering unbiased guidance across Mutual Funds, Insurance,
                Equity, and Fixed Income.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/calculators"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#EC268F] hover:bg-[#CE1B7A] text-white font-semibold text-sm shadow-sm shadow-[#EC268F]/20 transition-colors"
                >
                  <Calculator className="w-4 h-4" />
                  Financial Calculators
                </Link>
                <a
                  href={SITE_META.portfolioLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-gray-200 hover:border-[#EC268F] text-[#1E1E24] hover:text-[#EC268F] font-semibold text-sm transition-colors"
                >
                  Portfolio Login
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={SITE_META.eBrochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[#606062] hover:text-[#EC268F] transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  E-Brochure
                </a>
              </div>

              {/* Compact Trust Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-gray-200/70">
                <div>
                  <p className="text-xl font-extrabold text-[#1E1E24] tabular-nums">2006</p>
                  <p className="text-xs text-[#606062]">Established</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-[#EC268F] tabular-nums">20+ Yrs</p>
                  <p className="text-xs text-[#606062]">Experience</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-[#1E1E24]">AMFI &amp; APMI</p>
                  <p className="text-xs text-[#606062]">Registered</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-[#1E1E24]">Mumbai</p>
                  <p className="text-xs text-[#606062]">Lower Parel &amp; Santacruz</p>
                </div>
              </div>
            </div>

            {/* Natural Editorial Hero Image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-gray-200/80 shadow-lg bg-white">
                <img
                  src="/images/hero-wealth.jpg"
                  alt="Couple planning their financial goals together"
                  className="w-full h-[340px] sm:h-[400px] object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Grid */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                Our Services
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E24] mt-1">
                Wealth &amp; Protection Solutions
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EC268F] hover:underline"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_SERVICES.map((svc) => {
              const Icon = SERVICE_ICONS[svc.iconName];
              const cardContent = (
                <div className="h-full bg-white rounded-xl border border-gray-200/90 p-5 hover:border-[#EC268F]/50 hover:shadow-md transition-all group flex flex-col justify-between">
                  <div>
                    <div className="w-11 h-11 rounded-lg bg-[#FDF2F8] text-[#EC268F] flex items-center justify-center mb-3.5 group-hover:bg-[#EC268F] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#1E1E24] group-hover:text-[#EC268F] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[#606062] mt-1.5 leading-relaxed">{svc.shortDesc}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EC268F]">
                    {svc.external ? 'Access Portal' : 'Explore'}
                    {svc.external ? (
                      <ExternalLink className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    )}
                  </div>
                </div>
              );

              return svc.external ? (
                <a
                  key={svc.id}
                  href={svc.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {cardContent}
                </a>
              ) : (
                <Link key={svc.id} to={svc.path} className="block">
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Expertise & Visual Split */}
      <section className="py-14 sm:py-16 bg-[#F7F7F9] border-y border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Expertise + Natural Photo */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-xs flex flex-col">
            <img
              src="/images/expertise-advisory.jpg"
              alt="Personalised financial advisory session"
              className="w-full h-56 object-cover object-center"
            />
            <div className="p-6 sm:p-7 flex-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                Our Expertise
              </span>
              <h2 className="text-2xl font-extrabold text-[#1E1E24] mt-1 mb-4">
                11 Areas of Financial Guidance
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {EXPERTISE_LIST.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#FAFAFB] border border-gray-100 text-xs sm:text-sm font-medium text-[#1E1E24]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EC268F] shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Educate Yourself + IAP */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs flex-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                <BookOpen className="w-4 h-4" />
                Educate Yourself
              </div>
              <h3 className="text-lg font-bold text-[#1E1E24] mt-1 mb-4">
                Essential Investor Reading
              </h3>
              <div className="space-y-3">
                {EDUCATE_LINKS.map((article) => (
                  <a
                    key={article.url}
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3.5 rounded-lg bg-[#FAFAFB] hover:bg-[#FDF2F8] border border-gray-100 hover:border-[#EC268F]/25 transition-colors group"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-[#1E1E24] group-hover:text-[#EC268F] leading-snug">
                        {article.title}
                      </p>
                      <ExternalLink className="w-4 h-4 text-[#606062] shrink-0 mt-0.5" />
                    </div>
                    <span className="text-xs text-[#606062] mt-1 inline-block">
                      {article.source}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <Link
              to="/investor-awareness"
              className="bg-gradient-to-r from-[#EC268F] to-[#CE1B7A] text-white rounded-xl p-5 shadow-sm shadow-[#EC268F]/20 hover:shadow-md transition-all flex items-center justify-between gap-4 group"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-white/85">
                  Corporate &amp; Community Workshops
                </span>
                <p className="text-base font-bold mt-0.5">Investor Awareness Programme</p>
              </div>
              <ArrowRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Calculators Spotlight */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                Interactive Planning Tools
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E24]">
                Plan Every Milestone With Clarity
              </h2>
              <p className="text-sm text-[#606062] leading-relaxed">
                Test scenarios for monthly SIPs, delay costs, retirement readiness, and children's
                higher education goals.
              </p>
              <Link
                to="/calculators"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E1E24] hover:bg-[#EC268F] text-white text-sm font-semibold transition-colors"
              >
                Open Calculators Hub
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CALCULATOR_CARDS.map((c) => {
                const Icon = c.icon;
                return (
                  <Link
                    key={c.to}
                    to={c.to}
                    className={`rounded-xl p-5 transition-all group flex flex-col justify-between ${
                      c.featured
                        ? 'sm:col-span-2 bg-gradient-to-r from-[#FDF2F8] to-white border-2 border-[#EC268F]/40 hover:border-[#EC268F] shadow-sm hover:shadow-md'
                        : 'bg-[#FAFAFB] hover:bg-white border border-gray-200/90 hover:border-[#EC268F]/50 hover:shadow-md'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                            c.featured
                              ? 'bg-[#EC268F] text-white'
                              : 'bg-white border border-gray-200 text-[#EC268F] group-hover:bg-[#EC268F] group-hover:text-white group-hover:border-[#EC268F]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        {c.featured && (
                          <span className="px-2.5 py-1 rounded-md bg-[#EC268F] text-white text-[11px] font-bold uppercase tracking-wider">
                            Featured
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-[#1E1E24]">{c.title}</h3>
                      <p className="text-xs text-[#606062] mt-1">{c.desc}</p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#EC268F]">
                      {c.featured ? 'Launch 3 Bucket Calculator' : 'Calculate'}{' '}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App & Portfolio CTA */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-[#1E1E24] text-white rounded-2xl p-7 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                <Smartphone className="w-4 h-4" />
                Mobile App &amp; Web Portal
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                Track Your Portfolio, SIPs &amp; Capital Gains Anytime
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={SITE_META.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
              >
                App Store
              </a>
              <a
                href={SITE_META.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
              >
                Google Play
              </a>
              <a
                href={SITE_META.portfolioLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-sm font-semibold transition-colors"
              >
                Portfolio Login <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
