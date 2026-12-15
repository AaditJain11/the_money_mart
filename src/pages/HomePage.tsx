import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calculator,
  Check,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  Landmark,
  Layers,
  MapPin,
  ShieldCheck,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { AnimatedCounter, Reveal } from '../components/common/Reveal';
import {
  CompoundingLiveGraphic,
  ThreeBucketFlowGraphic,
} from '../components/home/BentoLiveVisuals';
import { EDUCATE_LINKS, EXPERTISE_LIST, SITE_META } from '../data/siteData';

const SECONDARY_CALCULATORS = [
  {
    title: 'SIP Calculator',
    desc: 'Project monthly compounding wealth.',
    to: '/calculators/sip',
    icon: TrendingUp,
  },
  {
    title: 'SIP Delay Calculator',
    desc: 'Cost of postponing your start.',
    to: '/calculators/sip-delay',
    icon: Clock,
  },
  {
    title: 'Retirement Planner',
    desc: 'Inflation-adjusted retirement target.',
    to: '/calculators/retirement',
    icon: Landmark,
  },
  {
    title: 'Education Planner',
    desc: 'Rising college cost projection.',
    to: '/calculators/education',
    icon: GraduationCap,
  },
];

export function HomePage() {
  return (
    <div className="bg-white">
      {/* Editorial Hero + Bento Intro */}
      <section className="border-b border-gray-200/80 bg-[#FAFAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Editorial Statement Tile */}
            <Reveal className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/90 p-7 sm:p-10 flex flex-col justify-between shadow-xs">
              <div className="space-y-5">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#EC268F]">
                  <span className="w-5 h-[2px] bg-[#EC268F]" />
                  Investing with a Conscience · Since 2006
                </div>

                <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.1rem] font-bold text-[#1E1E24] leading-[1.1] tracking-tight">
                  Wealth Deserves Thought.{' '}
                  <span className="text-[#EC268F]">Deep, Disciplined</span> Thought—Before
                  Deploying or Distributing It.
                </h1>

                <p className="text-sm sm:text-base text-[#606062] leading-relaxed max-w-xl">
                  The Money Mart is an AMFI Registered Mutual Fund &amp; SIF Distributor and APMI
                  Registered PMS Distributor based in Mumbai—helping families gain control over
                  their time.
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-gray-100 flex flex-wrap items-center gap-3">
                <Link
                  to="/calculators/three-bucket"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#EC268F] hover:bg-[#CE1B7A] text-white font-semibold text-sm transition-colors"
                >
                  <Layers className="w-4 h-4" />
                  Launch 3 Bucket Strategy
                </Link>
                <a
                  href={SITE_META.portfolioLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-gray-200 hover:border-[#1E1E24] text-[#1E1E24] font-semibold text-sm transition-colors"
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
            </Reveal>

            {/* Right Bento Stack: Editorial Photo + Live Metric Tiles */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-5">
              <Reveal
                delayMs={80}
                className="col-span-2 rounded-2xl border border-gray-200/90 overflow-hidden bg-white relative min-h-[250px] group"
              >
                <img
                  src="/images/bento-desk.jpg"
                  alt="Private wealth advisory desk in sunlit Mumbai office"
                  className="w-full h-full object-cover animate-ken-burns"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E24]/70 via-[#1E1E24]/15 to-transparent flex items-end p-5">
                  <div className="text-white">
                    <span className="text-[11px] uppercase tracking-widest text-white/80 block">
                      Mumbai Practice
                    </span>
                    <p className="font-serif text-lg font-bold mt-0.5">
                      Unbiased Regular-Plan Guidance
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal
                delayMs={140}
                className="bento-card bg-white rounded-2xl border border-gray-200/90 p-5 flex flex-col justify-between"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#606062]">
                  Founded
                </span>
                <div className="mt-3">
                  <p className="font-serif text-3xl font-bold text-[#1E1E24]">
                    <AnimatedCounter target={2006} />
                  </p>
                  <p className="text-xs text-[#606062] mt-1">Serving families across India</p>
                </div>
              </Reveal>

              <Reveal
                delayMs={200}
                className="bento-card bg-[#FDF2F8] rounded-2xl border border-[#EC268F]/20 p-5 flex flex-col justify-between"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#EC268F]">
                  Market Tenure
                </span>
                <div className="mt-3">
                  <p className="font-serif text-3xl font-bold text-[#1E1E24]">
                    <AnimatedCounter target={20} suffix="+" />
                  </p>
                  <p className="text-xs text-[#606062] mt-1">Years of capital markets insight</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid 1: Practice & Flagship Tools */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EC268F]">
                Advisory Architecture
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1E1E24] mt-1.5">
                Core Wealth &amp; Protection Solutions
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E1E24] hover:text-[#EC268F] transition-colors"
            >
              Explore All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          {/* 12-Col Bento Mosaic */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Mutual Funds + Live Compounding Curve (7 cols) */}
            <Reveal className="md:col-span-7 bento-card bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2 max-w-md">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#EC268F]">
                    <TrendingUp className="w-4 h-4" />
                    Mutual Funds &amp; SIF
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1E1E24]">
                    Goal-Aligned SIPs &amp; Asset Allocation
                  </h3>
                  <p className="text-sm text-[#606062] leading-relaxed">
                    Diversified equity, hybrid, debt, and Specialised Investment Funds managed with
                    disciplined periodic reviews.
                  </p>
                </div>
                <Link
                  to="/services/mutual-funds"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gray-200 hover:border-[#EC268F] text-xs font-semibold text-[#1E1E24] hover:text-[#EC268F] transition-colors shrink-0"
                >
                  Details <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <CompoundingLiveGraphic />
            </Reveal>

            {/* Flagship 3 Bucket Strategy Dark-Ink Bento (5 cols) */}
            <Reveal
              delayMs={80}
              className="md:col-span-5 bento-card bg-[#18181B] text-white rounded-2xl border border-[#18181B] p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#EC268F]">
                    Flagship Retirement Tool
                  </span>
                  <Layers className="w-4 h-4 text-[#EC268F]" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  3 Bucket Strategy Calculator
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Stress-test retirement longevity month by month across Conservative, Aggressive,
                  and Equity buckets.
                </p>
              </div>

              <ThreeBucketFlowGraphic />

              <Link
                to="/calculators/three-bucket"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-sm font-semibold transition-colors"
              >
                Open 3 Bucket Calculator
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>

            {/* Row 2: Family Insurance Photo Tile (4 cols) */}
            <Reveal
              delayMs={100}
              className="md:col-span-4 bento-card rounded-2xl border border-gray-200/90 overflow-hidden bg-white flex flex-col group"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src="/images/bento-family.jpg"
                  alt="Multi-generational Indian family protected with insurance planning"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#EC268F] mb-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    Protection Planning
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1E1E24]">
                    Life &amp; General Insurance
                  </h3>
                  <p className="text-xs text-[#606062] mt-1.5 leading-relaxed">
                    Term cover, health, motor, home, office, travel, and group protection tailored
                    to liabilities.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <Link to="/services/life-insurance" className="text-[#EC268F] hover:underline">
                    Life Cover →
                  </Link>
                  <Link
                    to="/services/general-insurance"
                    className="text-[#606062] hover:text-[#1E1E24]"
                  >
                    General Cover →
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Direct Equity & Fixed Income Stacked Bento (4 cols) */}
            <div className="md:col-span-4 grid grid-rows-2 gap-5">
              <Reveal
                delayMs={140}
                className="bento-card bg-[#FAFAFB] rounded-2xl border border-gray-200/90 p-5 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#EC268F]">
                      <BarChart3 className="w-3.5 h-3.5" />
                      Equities &amp; APMI PMS
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#1E1E24] mt-1">
                      Direct Equity &amp; PMS
                    </h3>
                  </div>
                  <Link
                    to="/services/equity"
                    aria-label="Direct Equity & PMS"
                    className="p-2 rounded-lg bg-white border border-gray-200 text-[#1E1E24] hover:border-[#EC268F] hover:text-[#EC268F] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
                <p className="text-xs text-[#606062] mt-2">
                  Primary &amp; secondary NSE/BSE advisory, Stock SIPs, Depository, and PMS.
                </p>
              </Reveal>

              <Reveal
                delayMs={180}
                className="bento-card bg-[#FAFAFB] rounded-2xl border border-gray-200/90 p-5 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#606062]">
                      <Landmark className="w-3.5 h-3.5 text-[#EC268F]" />
                      Fixed Yield
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#1E1E24] mt-1">
                      Deposits &amp; Fixed Income
                    </h3>
                  </div>
                  <Link
                    to="/services/fixed-income"
                    aria-label="Deposits and Fixed Income"
                    className="p-2 rounded-lg bg-white border border-gray-200 text-[#1E1E24] hover:border-[#EC268F] hover:text-[#EC268F] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
                <p className="text-xs text-[#606062] mt-2">
                  Corporate Fixed Deposits, NCDs, 54EC Capital Gain Bonds, and fixed income.
                </p>
              </Reveal>
            </div>

            {/* Mumbai Offices Photo Tile (4 cols) */}
            <Reveal
              delayMs={200}
              className="md:col-span-4 bento-card rounded-2xl border border-gray-200/90 overflow-hidden bg-white flex flex-col group"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src="/images/bento-lounge.jpg"
                  alt="Modern Mumbai advisory meeting lounge"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#EC268F] mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    Lower Parel &amp; Santacruz
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1E1E24]">
                    Two Mumbai Offices
                  </h3>
                  <p className="text-xs text-[#606062] mt-1.5 leading-relaxed">
                    Lodha Signet (Lower Parel) and Santacruz East—click-to-call &amp; Google Maps
                    ready.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EC268F] hover:underline"
                >
                  Meet Our Team &amp; Directions <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bento Grid 2: Expertise, Calculators & Education */}
      <section className="py-14 sm:py-16 bg-[#F7F7F9] border-y border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Expertise Photo + 11 Capabilities (5 cols) */}
          <Reveal className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/90 overflow-hidden flex flex-col">
            <div className="h-52 overflow-hidden">
              <img
                src="/images/expertise-advisory.jpg"
                alt="Client consultation session"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#EC268F]">
                  Full-Spectrum Practice
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#1E1E24] mt-1 mb-4">
                  Our Areas of Expertise
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {EXPERTISE_LIST.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[#1E1E24] py-1"
                    >
                      <Check className="w-3.5 h-3.5 text-[#EC268F] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EC268F] hover:underline pt-2 border-t border-gray-100"
              >
                Read Our Philosophy Since 2006 <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>

          {/* Right 7 Cols: 4 Calculators + Educate Yourself + IAP */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Calculators Sub-Bento */}
            <Reveal
              delayMs={60}
              className="bg-white rounded-2xl border border-gray-200/90 p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#EC268F]">
                    Interactive Calculators
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1E1E24] mt-0.5">
                    Model Every Goal Before Investing
                  </h2>
                </div>
                <Link
                  to="/calculators"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E1E24] hover:text-[#EC268F]"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  All Calculators
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SECONDARY_CALCULATORS.map((calc) => {
                  const Icon = calc.icon;
                  return (
                    <Link
                      key={calc.to}
                      to={calc.to}
                      className="bento-card rounded-xl bg-[#FAFAFB] hover:bg-white border border-gray-200/80 hover:border-[#EC268F]/40 p-4 flex items-start gap-3 group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-white border border-gray-200 text-[#EC268F] flex items-center justify-center shrink-0 group-hover:bg-[#EC268F] group-hover:text-white group-hover:border-[#EC268F] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-serif text-sm font-bold text-[#1E1E24]">
                          {calc.title}
                        </h3>
                        <p className="text-xs text-[#606062] mt-0.5">{calc.desc}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </Reveal>

            {/* Bottom Split: Educate Yourself + Investor Awareness Photo Card */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 flex-1">
              <Reveal
                delayMs={120}
                className="sm:col-span-7 bg-white rounded-2xl border border-gray-200/90 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#EC268F] mb-2">
                    <BookOpen className="w-3.5 h-3.5" />
                    Educate Yourself
                  </div>
                  <div className="divide-y divide-gray-100">
                    {EDUCATE_LINKS.map((article) => (
                      <a
                        key={article.url}
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 first:pt-1 last:pb-0 flex items-start justify-between gap-2 group"
                      >
                        <div>
                          <p className="text-xs font-semibold text-[#1E1E24] group-hover:text-[#EC268F] leading-snug">
                            {article.title}
                          </p>
                          <span className="text-[11px] text-[#606062]">{article.source}</span>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-[#606062] shrink-0 mt-0.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal
                delayMs={160}
                className="sm:col-span-5 bento-card rounded-2xl overflow-hidden border border-[#EC268F]/25 bg-[#FDF2F8] flex flex-col justify-between"
              >
                <div className="h-28 overflow-hidden">
                  <img
                    src="/images/education-planning.jpg"
                    alt="Investor Awareness Programme sessions"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#EC268F]">
                    <AnimatedCounter target={18} suffix="+" /> Organisations Hosted
                  </span>
                  <h3 className="font-serif text-base font-bold text-[#1E1E24]">
                    Investor Awareness Programme
                  </h3>
                  <Link
                    to="/investor-awareness"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#EC268F] hover:underline"
                  >
                    Explore Workshops <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Portfolio Bento Banner */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="rounded-2xl border border-gray-200/90 overflow-hidden bg-[#18181B] text-white grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-4 h-52 lg:h-full">
              <img
                src="/images/retirement-freedom.jpg"
                alt="Active senior couple enjoying financial freedom"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-lg">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#EC268F]">
                  <Smartphone className="w-4 h-4" />
                  Portfolio Access
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  Monitor Holdings, SIPs &amp; Capital Gains Anytime
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={SITE_META.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  App Store
                </a>
                <a
                  href={SITE_META.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  Google Play
                </a>
                <a
                  href={SITE_META.portfolioLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-xs font-semibold transition-colors"
                >
                  Portfolio Login <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
