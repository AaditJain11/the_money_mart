import { Link } from 'react-router-dom';
import { Building2, CheckCircle2, Clock, Mail, Presentation } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { IAP_ORGANIZATIONS, IAP_TOPICS, OFFICES, SITE_META } from '../data/siteData';

export function InvestorAwarenessPage() {
  return (
    <div>
      <PageHeader
        badge="Financial Literacy Initiative"
        title="Investor Awareness Programme"
        subtitle="Workshops conducted by The Money Mart's finance experts to educate teams, associations, and communities on smart, disciplined investing."
        breadcrumb="Investor Awareness"
      />

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                <Presentation className="w-4 h-4" />
                Programme Overview
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E24]">
                Empowering Individuals With Practical Financial Knowledge
              </h2>
              <p className="text-base text-[#606062] leading-relaxed">
                Investor Awareness Programmes are conducted by the finance experts of The Money Mart
                to educate participants about every pillar of personal finance, including the benefits
                of disciplined investing. If you would like to attend a workshop or arrange a session
                at your company, college, or housing society/association, please reach out to us.
              </p>

              <div className="bg-[#FAFAFB] rounded-2xl border border-gray-200/80 p-6">
                <h3 className="text-base font-bold text-[#1E1E24] mb-4">Programme Contents</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {IAP_TOPICS.map((topic) => (
                    <div
                      key={topic}
                      className="flex items-center gap-2.5 bg-white rounded-xl border border-gray-100 px-4 py-3 text-sm font-semibold text-[#1E1E24]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#EC268F] shrink-0" />
                      {topic}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FDF2F8] rounded-2xl border border-[#EC268F]/20 p-5 flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#EC268F] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#1E1E24]">Customised Duration</h3>
                  <p className="text-sm text-[#606062] mt-1">
                    Each programme can be customised according to participant requirements, ranging
                    from <strong className="text-[#1E1E24]">2 hours to 1 full day</strong>.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F7F7F9] rounded-3xl border border-gray-200/80 p-7 space-y-5">
                <h3 className="text-xl font-extrabold text-[#1E1E24]">
                  Arrange a Workshop With Us
                </h3>
                <p className="text-sm text-[#606062]">
                  Speak to our offices directly or write to us to schedule an Investor Awareness
                  session for your organization.
                </p>
                <div className="space-y-3 text-sm">
                  {OFFICES.map((o) => (
                    <div key={o.name} className="bg-white rounded-xl border border-gray-200/70 p-4">
                      <p className="font-bold text-[#1E1E24]">{o.name}</p>
                      <p className="text-xs text-[#606062] mt-1">
                        {o.displayPhones ?? o.phones.join(' / ')}
                      </p>
                    </div>
                  ))}
                  <a
                    href={`mailto:${SITE_META.emails.services}`}
                    className="flex items-center gap-2 bg-white rounded-xl border border-gray-200/70 p-4 font-semibold text-[#EC268F] hover:border-[#EC268F] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {SITE_META.emails.services}
                  </a>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center w-full py-3 rounded-xl bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-sm font-semibold transition-colors"
                >
                  Request a Workshop
                </Link>
              </div>
            </div>
          </div>

          {/* Past Host Organizations */}
          <div className="border-t border-gray-200 pt-12">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F] mb-2">
              <Building2 className="w-4 h-4" />
              Track Record
            </div>
            <h2 className="text-2xl font-extrabold text-[#1E1E24] mb-6">
              Organisations Where We Have Conducted Investor Awareness Programmes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {IAP_ORGANIZATIONS.map((org) => (
                <div
                  key={org}
                  className="rounded-xl bg-[#FAFAFB] border border-gray-200/80 px-4 py-3 text-sm font-medium text-[#1E1E24]"
                >
                  {org}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
