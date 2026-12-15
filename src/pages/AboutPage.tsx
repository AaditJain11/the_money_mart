import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, HeartHandshake, Shield } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';

const PHILOSOPHY_PILLARS = [
  'Educate clients for smarter financial decisions',
  'De-jargon investing with simple frameworks',
  'Treat client portfolios like our own',
  'Strict confidentiality of client data',
  'Unbiased guidance free from distorted incentives',
];

const WHY_TMM = [
  'Bring structure and order to your financial life.',
  'Stay committed through regular portfolio progress reviews.',
  'Avoid emotional money decisions with timely consultations.',
  'Prepare financially for life transitions well in advance.',
  'Ongoing investor education via webinars and sessions.',
];

const FOUR_WAYS = [
  {
    step: '01',
    title: 'Position Analysis',
    desc: 'Assess current holdings against goals and risk tolerance.',
  },
  {
    step: '02',
    title: 'Portfolio Design',
    desc: 'Structure allocations to outpace inflation and manage tax.',
  },
  {
    step: '03',
    title: 'Product Research',
    desc: 'Select vetted investment and insurance partners.',
  },
  {
    step: '04',
    title: 'Implementation',
    desc: 'Complete documentation and ongoing portfolio tracking.',
  },
];

export function AboutPage() {
  return (
    <div>
      <PageHeader
        badge="Established 2006 · Mumbai"
        title="About The Money Mart"
        subtitle="Equipping investors with clarity and tools to make disciplined financial decisions since 2006."
        breadcrumb="About Us"
      />

      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Founding Story + Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                <HeartHandshake className="w-4 h-4" />
                Our Core Belief
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E24]">
                "Investing with a Conscience"
              </h2>
              <p className="text-sm sm:text-base text-[#606062] leading-relaxed">
                Founded in 2006, The Money Mart believes money's greatest value is giving you
                control over your time—the freedom to do what you want, when you want, with whom
                you want.
              </p>

              <div className="bg-[#FDF2F8] rounded-xl border border-[#EC268F]/20 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-[#EC268F] font-bold text-xs uppercase tracking-wider">
                  <Compass className="w-4 h-4" />
                  Our Philosophy
                </div>
                <ul className="space-y-2">
                  {PHILOSOPHY_PILLARS.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#1E1E24]">
                      <CheckCircle2 className="w-4 h-4 text-[#EC268F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6">
              <img
                src="/images/expertise-advisory.jpg"
                alt="Client consultation at The Money Mart"
                className="w-full h-[360px] object-cover rounded-2xl border border-gray-200/80 shadow-md"
              />
            </div>
          </div>

          {/* Why The Money Mart */}
          <div className="bg-[#F7F7F9] rounded-2xl border border-gray-200/80 p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E1E24] mb-5">
              Why The Money Mart?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {WHY_TMM.map((point) => (
                <div
                  key={point}
                  className="bg-white rounded-xl border border-gray-200/80 p-4 flex items-start gap-2.5"
                >
                  <Shield className="w-4 h-4 text-[#EC268F] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#606062] leading-snug">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Ways Process */}
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E1E24] mb-5">
              Our 4-Step Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {FOUR_WAYS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white rounded-xl border border-gray-200/90 p-5 shadow-xs"
                >
                  <span className="text-xl font-extrabold text-[#EC268F] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="text-sm font-bold text-[#1E1E24] mt-2">{item.title}</h3>
                  <p className="text-xs text-[#606062] mt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Link
              to="/team"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#EC268F] hover:bg-[#CE1B7A] text-white font-semibold text-sm transition-colors"
            >
              Meet Our Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
