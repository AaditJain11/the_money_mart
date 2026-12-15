import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  Landmark,
  LayoutDashboard,
  Quote,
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
  TESTIMONIALS,
} from '../data/siteData';
import { calculateSIP, formatINR } from '../utils/financialMath';

const SERVICE_ICONS = {
  TrendingUp,
  ShieldCheck,
  Umbrella,
  BarChart3,
  Landmark,
  LayoutDashboard,
};

const CALCULATOR_CARDS = [
  {
    title: 'SIP Calculator',
    desc: 'Project long-term wealth created through disciplined monthly mutual fund SIPs.',
    to: '/calculators/sip',
    icon: TrendingUp,
  },
  {
    title: 'SIP Delay Calculator',
    desc: 'Quantify the real compounding cost of postponing your monthly SIP start date.',
    to: '/calculators/sip-delay',
    icon: Clock,
  },
  {
    title: 'Retirement Calculator',
    desc: 'Calculate the inflation-adjusted corpus needed to sustain your lifestyle post-retirement.',
    to: '/calculators/retirement',
    icon: Landmark,
  },
  {
    title: 'Education Calculator',
    desc: 'Plan ahead for rising college tuition fees with targeted monthly SIP projections.',
    to: '/calculators/education',
    icon: GraduationCap,
  },
];

export function HomePage() {
  const [quickSip, setQuickSip] = useState(15000);
  const [quickYears, setQuickYears] = useState(15);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const quickResult = calculateSIP({
    monthlyInvestment: quickSip,
    years: quickYears,
    annualReturnRate: 12,
  });

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FDF2F8]/80 via-white to-white border-b border-gray-100">
        <div className="absolute -top-32 right-0 w-[480px] h-[480px] rounded-full bg-[#EC268F]/7 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EC268F]/25 shadow-xs text-xs font-semibold text-[#EC268F]">
                <span className="w-2 h-2 rounded-full bg-[#EC268F]" />
                Investing with a Conscience · Since 2006
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1E1E24] leading-[1.12]">
                Wealth Management Designed to Give You{' '}
                <span className="text-[#EC268F]">Control Over Your Time</span>
              </h1>

              <p className="text-base sm:text-lg text-[#606062] leading-relaxed max-w-2xl">
                An AMFI Registered Mutual Fund &amp; SIF Distributor and APMI Registered PMS
                Distributor in Mumbai. We de-jargon investing with unbiased, Regular-Plan mutual
                fund guidance, insurance protection, fixed income, and equity solutions.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/calculators"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EC268F] hover:bg-[#CE1B7A] text-white font-semibold text-sm shadow-md shadow-[#EC268F]/25 transition-all hover:-translate-y-0.5"
                >
                  <Calculator className="w-4 h-4" />
                  Explore Financial Calculators
                </Link>
                <a
                  href={SITE_META.portfolioLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-gray-200 hover:border-[#EC268F] text-[#1E1E24] hover:text-[#EC268F] font-semibold text-sm transition-colors"
                >
                  Portfolio Login
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={SITE_META.eBrochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 text-sm font-semibold text-[#606062] hover:text-[#EC268F] transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  E-Brochure
                </a>
              </div>

              {/* Trust Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gray-200/70">
                <div>
                  <p className="text-2xl font-extrabold text-[#1E1E24] tabular-nums">2006</p>
                  <p className="text-xs text-[#606062]">Founded in Mumbai</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#EC268F] tabular-nums">20+ Yrs</p>
                  <p className="text-xs text-[#606062]">Market Experience</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#1E1E24]">AMFI &amp; APMI</p>
                  <p className="text-xs text-[#606062]">Registered Distributor</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#1E1E24]">2 Offices</p>
                  <p className="text-xs text-[#606062]">Lower Parel &amp; Santacruz</p>
                </div>
              </div>
            </div>

            {/* Interactive Quick SIP Preview Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl border border-gray-200/90 shadow-xl shadow-gray-200/50 p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                      Quick SIP Preview
                    </span>
                    <h2 className="text-lg font-bold text-[#1E1E24] mt-0.5">
                      See Compounding in Action
                    </h2>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#FDF2F8] flex items-center justify-center text-[#EC268F]">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-[#606062]">Monthly SIP</span>
                      <span className="text-[#1E1E24] tabular-nums">{formatINR(quickSip)}</span>
                    </div>
                    <input
                      type="range"
                      min={1000}
                      max={100000}
                      step={1000}
                      value={quickSip}
                      onChange={(e) => setQuickSip(Number(e.target.value))}
                      className="tmm-slider"
                      style={{
                        background: `linear-gradient(to right, #EC268F 0%, #EC268F ${
                          ((quickSip - 1000) / 99000) * 100
                        }%, #E5E7EB ${((quickSip - 1000) / 99000) * 100}%, #E5E7EB 100%)`,
                      }}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-[#606062]">Duration (Assumed 12% p.a.)</span>
                      <span className="text-[#1E1E24] tabular-nums">{quickYears} Years</span>
                    </div>
                    <input
                      type="range"
                      min={3}
                      max={35}
                      step={1}
                      value={quickYears}
                      onChange={(e) => setQuickYears(Number(e.target.value))}
                      className="tmm-slider"
                      style={{
                        background: `linear-gradient(to right, #EC268F 0%, #EC268F ${
                          ((quickYears - 3) / 32) * 100
                        }%, #E5E7EB ${((quickYears - 3) / 32) * 100}%, #E5E7EB 100%)`,
                      }}
                    />
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FAFAFB] border border-gray-200/80 p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#606062]">
                    <span>Total Invested</span>
                    <span className="font-semibold text-[#1E1E24] tabular-nums">
                      {formatINR(quickResult.totalInvested)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#606062]">
                    <span>Estimated Wealth Gain</span>
                    <span className="font-semibold text-emerald-700 tabular-nums">
                      +{formatINR(quickResult.wealthGained)}
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-gray-200 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#606062]">
                      Projected Corpus
                    </span>
                    <span className="text-xl font-extrabold text-[#EC268F] tabular-nums">
                      {formatINR(quickResult.futureValue)}
                    </span>
                  </div>
                </div>

                <Link
                  to="/calculators/sip"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#1E1E24] hover:bg-[#EC268F] text-white text-sm font-semibold transition-colors"
                >
                  Open Full SIP Calculator
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                Our Services
              </span>
              <h2 className="text-3xl font-extrabold text-[#1E1E24] mt-1">
                Comprehensive Wealth &amp; Protection Solutions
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_SERVICES.map((svc) => {
              const Icon = SERVICE_ICONS[svc.iconName];
              const cardContent = (
                <div className="h-full bg-white rounded-2xl border border-gray-200/90 p-6 hover:border-[#EC268F]/50 hover:shadow-lg hover:shadow-[#EC268F]/5 transition-all group flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#FDF2F8] text-[#EC268F] flex items-center justify-center mb-4 group-hover:bg-[#EC268F] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1E1E24] group-hover:text-[#EC268F] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[#606062] mt-2 leading-relaxed">{svc.shortDesc}</p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EC268F]">
                    {svc.external ? 'Access Client Portal' : 'Learn More'}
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

      {/* Our Expertise & Educate Yourself */}
      <section className="py-16 sm:py-20 bg-[#F7F7F9] border-y border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Expertise */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200/80 p-7 sm:p-8 shadow-xs">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
              Our Expertise
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E24] mt-1 mb-6">
              Everything Under One Trusted Roof
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXPERTISE_LIST.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#FAFAFB] border border-gray-100 text-sm font-medium text-[#1E1E24]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#EC268F] shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Educate Yourself */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-white rounded-3xl border border-gray-200/80 p-7 sm:p-8 shadow-xs flex-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                <BookOpen className="w-4 h-4" />
                Educate Yourself
              </div>
              <h3 className="text-xl font-bold text-[#1E1E24] mt-1 mb-5">
                Curated Investor Reading
              </h3>
              <div className="space-y-3.5">
                {EDUCATE_LINKS.map((article) => (
                  <a
                    key={article.url}
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 rounded-xl bg-[#FAFAFB] hover:bg-[#FDF2F8] border border-gray-100 hover:border-[#EC268F]/25 transition-colors group"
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
              className="bg-gradient-to-r from-[#EC268F] to-[#CE1B7A] text-white rounded-2xl p-6 shadow-md shadow-[#EC268F]/20 hover:shadow-lg transition-all flex items-center justify-between gap-4 group"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-white/85">
                  Corporate &amp; Community Workshops
                </span>
                <p className="text-lg font-bold mt-0.5">Investor Awareness Programme</p>
              </div>
              <ArrowRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Calculators Spotlight */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
              Interactive Planning Tools
            </span>
            <h2 className="text-3xl font-extrabold text-[#1E1E24] mt-1">
              Modern Financial Calculators
            </h2>
            <p className="text-sm sm:text-base text-[#606062] mt-2">
              Explore SIP growth, cost of delay, retirement readiness, and child education goals
              with instant visual projections.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CALCULATOR_CARDS.map((c) => {
              const Icon = c.icon;
              return (
                <Link
                  key={c.to}
                  to={c.to}
                  className="bg-[#FAFAFB] hover:bg-white rounded-2xl border border-gray-200/90 hover:border-[#EC268F]/50 p-6 hover:shadow-lg transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-white border border-gray-200 text-[#EC268F] flex items-center justify-center mb-4 group-hover:bg-[#EC268F] group-hover:text-white group-hover:border-[#EC268F] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#1E1E24]">{c.title}</h3>
                    <p className="text-xs text-[#606062] mt-2 leading-relaxed">{c.desc}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#EC268F]">
                    Calculate Now <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 sm:py-20 bg-[#FDF2F8]/60 border-t border-gray-200/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
              Client Testimonials
            </span>
            <h2 className="text-3xl font-extrabold text-[#1E1E24] mt-1">
              Trusted by Investors Across Generations
            </h2>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200/90 shadow-sm p-7 sm:p-10 relative">
            <Quote className="w-10 h-10 text-[#EC268F]/20 mb-4" />
            <p className="text-base sm:text-lg text-[#1E1E24] leading-relaxed font-medium min-h-[110px]">
              "{activeTestimonial.quote}"
            </p>
            <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-base font-bold text-[#1E1E24]">{activeTestimonial.name}</p>
                <p className="text-xs text-[#606062]">{activeTestimonial.role}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  aria-label="Previous testimonial"
                  className="p-2 rounded-xl border border-gray-200 text-[#606062] hover:border-[#EC268F] hover:text-[#EC268F] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold text-[#606062] tabular-nums px-2">
                  {testimonialIdx + 1} / {TESTIMONIALS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
                  aria-label="Next testimonial"
                  className="p-2 rounded-xl border border-gray-200 text-[#606062] hover:border-[#EC268F] hover:text-[#EC268F] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App & Portfolio CTA */}
      <section className="py-14 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-[#1E1E24] text-white rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                <Smartphone className="w-4 h-4" />
                The Money Mart App &amp; Web Portal
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Monitor Your Portfolio, SIPs &amp; Capital Gains Anytime
              </h2>
              <p className="text-sm text-gray-300">
                Access real-time valuations, transaction history, and capital gain reports via our
                web portal or dedicated iOS &amp; Android apps.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={SITE_META.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
              >
                Apple App Store
              </a>
              <a
                href={SITE_META.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
              >
                Google Play
              </a>
              <a
                href={SITE_META.portfolioLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-sm font-semibold transition-colors"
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
