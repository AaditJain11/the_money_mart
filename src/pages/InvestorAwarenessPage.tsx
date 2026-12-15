import { Link } from 'react-router-dom';
import { Building2, CheckCircle2, Clock, Mail, Presentation } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { AnimatedCounter, Reveal } from '../components/common/Reveal';
import { IAP_ORGANIZATIONS, IAP_TOPICS, OFFICES, SITE_META } from '../data/siteData';

export function InvestorAwarenessPage() {
  return (
    <div>
      <PageHeader
        badge="Financial Literacy"
        title="Investor Awareness Programme"
        subtitle="Interactive workshops conducted by The Money Mart for corporates, colleges, and community associations."
        breadcrumb="Investor Awareness"
      />

      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <Reveal className="lg:col-span-7 space-y-5">
              <div className="rounded-2xl overflow-hidden border border-gray-200/80">
                <img
                  src="/images/education-planning.jpg"
                  alt="Investor Awareness Programme workshop learning"
                  className="w-full h-56 sm:h-64 object-cover animate-ken-burns"
                />
              </div>

              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                <Presentation className="w-4 h-4" />
                Programme Contents
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {IAP_TOPICS.map((topic) => (
                  <div
                    key={topic}
                    className="bento-card flex items-center gap-2.5 bg-[#FAFAFB] rounded-lg border border-gray-200/80 px-4 py-3 text-sm font-semibold text-[#1E1E24]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EC268F] shrink-0" />
                    {topic}
                  </div>
                ))}
              </div>

              <div className="bg-[#FDF2F8] rounded-xl border border-[#EC268F]/20 p-4 flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#EC268F] shrink-0" />
                <p className="text-sm text-[#606062]">
                  Customised formats from{' '}
                  <strong className="text-[#1E1E24]">2 hours to 1 full day</strong>.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-5">
              <div className="bg-[#F7F7F9] rounded-2xl border border-gray-200/80 p-6 space-y-4">
                <h2 className="font-serif text-xl font-bold text-[#1E1E24]">Arrange a Workshop</h2>
                <p className="text-sm text-[#606062]">
                  Contact our offices to host a financial literacy session at your workplace or
                  association.
                </p>
                <div className="space-y-3 text-sm">
                  {OFFICES.map((o) => (
                    <div key={o.name} className="bg-white rounded-lg border border-gray-200/70 p-3.5">
                      <p className="font-bold text-[#1E1E24]">{o.name}</p>
                      <p className="text-xs text-[#606062] mt-0.5">
                        {o.displayPhones ?? o.phones.join(' / ')}
                      </p>
                    </div>
                  ))}
                  <a
                    href={`mailto:${SITE_META.emails.services}`}
                    className="flex items-center gap-2 bg-white rounded-lg border border-gray-200/70 p-3.5 font-semibold text-[#EC268F] hover:border-[#EC268F] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {SITE_META.emails.services}
                  </a>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center w-full py-3 rounded-lg bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-sm font-semibold transition-colors"
                >
                  Request a Workshop
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal className="border-t border-gray-200 pt-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F] mb-2">
              <Building2 className="w-4 h-4" />
              <AnimatedCounter target={18} suffix="+" /> Organisations Hosted
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1E1E24] mb-5">
              Where We Have Conducted Programmes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {IAP_ORGANIZATIONS.map((org) => (
                <div
                  key={org}
                  className="bento-card rounded-lg bg-[#FAFAFB] border border-gray-200/80 px-4 py-2.5 text-sm font-medium text-[#1E1E24]"
                >
                  {org}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
