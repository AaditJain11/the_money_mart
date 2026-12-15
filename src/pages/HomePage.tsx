import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Check,
  ExternalLink,
  FileText,
  Landmark,
  MapPin,
  ShieldCheck,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { AnimatedCounter, Reveal } from '../components/common/Reveal';
import { CompoundingLiveGraphic } from '../components/home/BentoLiveVisuals';
import { EDUCATE_LINKS, EXPERTISE_LIST, SITE_META } from '../data/siteData';

export function HomePage() {
  return (
    <div className="bg-white">
      {/* Editorial Hero + Bento Intro */}
      <section className="border-b border-gray-200/80 bg-[#FAFAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-9 lg:py-12">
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

                <p className="text-sm sm:text-base text-[#606062] leading-relaxed max-w-lg">
                  AMFI Registered Mutual Fund &amp; SIF Distributor and APMI Registered PMS
                  Distributor in Mumbai.
                </p>
              </div>

              <div className="pt-7 mt-7 border-t border-gray-100 flex flex-wrap items-center gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#EC268F] hover:bg-[#CE1B7A] text-white font-semibold text-sm transition-colors"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4" />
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

            {/* Right Bento Stack */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-5">
              <Reveal
                delayMs={80}
                className="col-span-2 rounded-2xl border border-gray-200/90 overflow-hidden bg-white relative min-h-[250px]"
              >
                <img
                  src="/images/bento-desk.jpg"
                  alt="Private wealth advisory workspace at The Money Mart"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover animate-ken-burns"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E24]/70 via-[#1E1E24]/15 to-transparent flex items-end p-5">
                  <p className="font-serif text-lg font-bold text-white">
                    Unbiased Regular-Plan Guidance
                  </p>
                </div>
              </Reveal>

              <Reveal
                delayMs={140}
                className="bento-card bg-white rounded-2xl border border-gray-200/90 p-5 flex flex-col justify-between"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#606062]">
                  Founded
                </span>
                <p className="font-serif text-3xl font-bold text-[#1E1E24] mt-2">
                  <AnimatedCounter target={2006} />
                </p>
              </Reveal>

              <Reveal
                delayMs={200}
                className="bento-card bg-[#FDF2F8] rounded-2xl border border-[#EC268F]/20 p-5 flex flex-col justify-between"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#EC268F]">
                  Market Tenure
                </span>
                <p className="font-serif text-3xl font-bold text-[#1E1E24] mt-2">
                  <AnimatedCounter target={20} suffix="+" />{' '}
                  <span className="text-base font-normal text-[#606062]">Yrs</span>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid 1: Services Mosaic */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EC268F]">
                Advisory Architecture
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1E24] mt-1">
                Our Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E1E24] hover:text-[#EC268F] transition-colors"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Mutual Funds + Live Compounding Curve (7 cols) */}
            <Reveal className="md:col-span-7 bento-card bg-white rounded-2xl border border-gray-200/90 p-6 flex flex-col justify-between gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#EC268F]">
                    <TrendingUp className="w-4 h-4" />
                    Mutual Funds &amp; SIF
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1E1E24] mt-1">
                    Goal-Aligned SIPs &amp; Asset Allocation
                  </h3>
                </div>
                <Link
                  to="/services/mutual-funds"
                  aria-label="Mutual Funds and SIF"
                  className="p-2 rounded-lg border border-gray-200 hover:border-[#EC268F] text-[#1E1E24] hover:text-[#EC268F] transition-colors shrink-0"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <CompoundingLiveGraphic />
            </Reveal>

            {/* Family Insurance Photo Tile (5 cols) */}
            <Reveal
              delayMs={80}
              className="md:col-span-5 bento-card rounded-2xl border border-gray-200/90 overflow-hidden bg-white flex flex-col group"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src="/images/bento-family.jpg"
                  alt="Family financial protection with Life and General Insurance"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#EC268F] mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    Life &amp; General Insurance
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#1E1E24]">
                    Protecting Families &amp; Businesses
                  </h3>
                </div>
                <div className="flex items-center gap-5 text-xs font-semibold">
                  <Link to="/services/life-insurance" className="text-[#EC268F] hover:underline">
                    Life Insurance →
                  </Link>
                  <Link
                    to="/services/general-insurance"
                    className="text-[#606062] hover:text-[#1E1E24]"
                  >
                    General Insurance →
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Row 2: Direct Equity (4 cols) */}
            <Reveal
              delayMs={100}
              className="md:col-span-4 bento-card bg-[#FAFAFB] rounded-2xl border border-gray-200/90 p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#EC268F]">
                    <BarChart3 className="w-4 h-4" />
                    NSE / BSE &amp; APMI PMS
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#1E1E24] mt-1.5">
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
              <p className="text-xs text-[#606062]">
                Advisory equity, Stock SIPs, and Portfolio Management Services.
              </p>
            </Reveal>

            {/* Fixed Income (4 cols) */}
            <Reveal
              delayMs={140}
              className="md:col-span-4 bento-card bg-[#FAFAFB] rounded-2xl border border-gray-200/90 p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#606062]">
                    <Landmark className="w-4 h-4 text-[#EC268F]" />
                    Fixed Yield
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#1E1E24] mt-1.5">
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
              <p className="text-xs text-[#606062]">
                Corporate Fixed Deposits, NCDs, and Capital Gain Bonds.
              </p>
            </Reveal>

            {/* Mumbai Offices Photo Tile (4 cols) */}
            <Reveal
              delayMs={180}
              className="md:col-span-4 bento-card rounded-2xl border border-gray-200/90 overflow-hidden bg-white flex flex-col group"
            >
              <div className="h-32 overflow-hidden">
                <img
                  src="/images/bento-lounge.jpg"
                  alt="Mumbai advisory meeting lounge"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#EC268F]">
                    <MapPin className="w-3.5 h-3.5" />
                    Mumbai
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#1E1E24] mt-0.5">
                    Lower Parel &amp; Santacruz
                  </h3>
                </div>
                <Link
                  to="/contact"
                  aria-label="Contact Us"
                  className="p-2 rounded-lg bg-[#FAFAFB] border border-gray-200 text-[#1E1E24] hover:border-[#EC268F] hover:text-[#EC268F] transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bento Grid 2: Expertise & Financial Literacy */}
      <section className="py-12 sm:py-14 bg-[#F7F7F9] border-y border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Expertise (5 cols) */}
          <Reveal className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/90 overflow-hidden flex flex-col">
            <div className="h-48 overflow-hidden">
              <img
                src="/images/expertise-advisory.jpg"
                alt="Financial advisory consultation at The Money Mart"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#1E1E24] mb-4">
                  Our Expertise
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {EXPERTISE_LIST.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[#1E1E24] py-0.5"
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
                About Our Practice <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>

          {/* Educate Yourself + IAP + About Photo Bento (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5">
            <Reveal
              delayMs={60}
              className="sm:col-span-12 bg-white rounded-2xl border border-gray-200/90 p-6"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#EC268F] mb-3">
                <BookOpen className="w-4 h-4" />
                Educate Yourself
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {EDUCATE_LINKS.map((article) => (
                  <a
                    key={article.url}
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bento-card rounded-xl bg-[#FAFAFB] hover:bg-[#FDF2F8] border border-gray-200/80 p-4 flex flex-col justify-between gap-3 group"
                  >
                    <p className="text-xs font-semibold text-[#1E1E24] group-hover:text-[#EC268F] leading-snug">
                      {article.title}
                    </p>
                    <div className="flex items-center justify-between text-[11px] text-[#606062]">
                      <span>{article.source}</span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal
              delayMs={120}
              className="sm:col-span-6 bento-card rounded-2xl overflow-hidden border border-[#EC268F]/25 bg-[#FDF2F8] flex flex-col justify-between"
            >
              <div className="h-36 overflow-hidden">
                <img
                  src="/images/education-planning.jpg"
                  alt="Investor Awareness Programme sessions"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#EC268F]">
                  <AnimatedCounter target={18} suffix="+" /> Organisations Hosted
                </span>
                <h3 className="font-serif text-lg font-bold text-[#1E1E24]">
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

            <Reveal
              delayMs={160}
              className="sm:col-span-6 bento-card rounded-2xl overflow-hidden border border-gray-200/90 bg-white flex flex-col justify-between"
            >
              <div className="h-36 overflow-hidden">
                <img
                  src="/images/hero-wealth.jpg"
                  alt="Long-term family wealth planning"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#606062]">
                  Leadership &amp; Service
                </span>
                <h3 className="font-serif text-lg font-bold text-[#1E1E24]">
                  Meet Our Mumbai Team
                </h3>
                <Link
                  to="/team"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#EC268F] hover:underline"
                >
                  View Team <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bottom Portfolio Bento Banner */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="rounded-2xl border border-gray-200/90 overflow-hidden bg-[#18181B] text-white grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-4 h-48 lg:h-full">
              <img
                src="/images/retirement-freedom.jpg"
                alt="Active senior couple enjoying financial independence"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-lg">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#EC268F]">
                  <Smartphone className="w-4 h-4" />
                  Portfolio Access
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  Track Holdings, SIPs &amp; Capital Gains Anytime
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
