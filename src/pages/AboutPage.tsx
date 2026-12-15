import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, HeartHandshake, Shield } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';

const PHILOSOPHY_PILLARS = [
  'Educate clients so that they can make smart financial decisions',
  'De-jargon the whole investment process by using simple, time-tested frameworks',
  'Do for clients’ portfolios what we would do for ourselves',
  'Ensure strict confidentiality of clients’ data',
  'Unbiased recommendations not based on distorted incentives',
];

const WHY_TMM = [
  'We help bring order to your financial life, assisting you in getting your financial house in order.',
  'We help you follow through on financial commitments with regular reviews to track your progress.',
  'We bring outside insight to help you avoid emotionally driven decisions in important money matters by consulting with you at key decision-making moments.',
  'We work with you to anticipate life transitions and remain financially prepared well ahead of time.',
  'We place utmost importance on educating investors through webinars, fund manager meets, investor training sessions, and regular updates.',
];

const FOUR_WAYS = [
  {
    step: '01',
    title: 'Current Position Analysis',
    desc: 'In-depth evaluation of your current financial position versus your goals, objectives, and risk tolerance.',
  },
  {
    step: '02',
    title: 'Model Portfolio Design',
    desc: 'Structured to outpace inflation and optimize taxation while maximizing your potential to achieve life goals.',
  },
  {
    step: '03',
    title: 'Rigorous Product Research',
    desc: 'Independent selection of premier investment and insurance providers in their respective categories.',
  },
  {
    step: '04',
    title: 'Seamless Implementation',
    desc: 'End-to-end execution and documentation support with ongoing portfolio tracking.',
  },
];

export function AboutPage() {
  return (
    <div>
      <PageHeader
        badge="Established 2006 · Mumbai"
        title="About The Money Mart"
        subtitle="Started in 2006 to equip investors with the tools and clarity needed to make better financial decisions."
        breadcrumb="About Us"
      />

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          {/* Founding Story */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                <HeartHandshake className="w-4 h-4" />
                Our Core Belief
              </div>
              <h2 className="text-3xl font-extrabold text-[#1E1E24]">
                "Investing with a Conscience"
              </h2>
              <p className="text-base text-[#606062] leading-relaxed">
                Started in the year 2006 to equip self-directed investors with all the tools and
                information they need to make better financial decisions, we have built a lasting
                reputation for doing just that. <strong className="text-[#1E1E24]">"Investing with a conscience"</strong>{' '}
                is our philosophy at work.
              </p>
              <p className="text-base text-[#606062] leading-relaxed">
                We truly believe that money's greatest intrinsic value is its ability to give you
                control over your time. The ability to do what you want, when you want, with whom
                you want, for as long as you want, is priceless.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#FDF2F8] rounded-3xl border border-[#EC268F]/20 p-7 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-[#EC268F] font-bold text-sm">
                <Compass className="w-5 h-5" />
                Our Philosophy
              </div>
              <ul className="space-y-3">
                {PHILOSOPHY_PILLARS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#1E1E24]">
                    <CheckCircle2 className="w-4 h-4 text-[#EC268F] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Why The Money Mart */}
          <div className="bg-[#F7F7F9] rounded-3xl border border-gray-200/80 p-7 sm:p-10">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                Client Commitment
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E24] mt-1">
                Why The Money Mart?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {WHY_TMM.map((point) => (
                <div
                  key={point}
                  className="bg-white rounded-2xl border border-gray-200/80 p-5 flex items-start gap-3"
                >
                  <Shield className="w-5 h-5 text-[#EC268F] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#606062] leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Ways Process */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                Our Methodology
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E24] mt-1">
                4-Step Portfolio &amp; Protection Process
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FOUR_WAYS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs"
                >
                  <span className="inline-block text-2xl font-extrabold text-[#EC268F] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="text-base font-bold text-[#1E1E24] mt-3">{item.title}</h3>
                  <p className="text-sm text-[#606062] mt-2 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/team"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EC268F] hover:bg-[#CE1B7A] text-white font-semibold text-sm transition-colors"
            >
              Meet Our Leadership &amp; Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
