import { NavLink } from 'react-router-dom';
import { ExternalLink, FileSpreadsheet, ShieldAlert } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { REGISTRATIONS, RISK_DISCLOSURE, SITE_META } from '../data/siteData';

export type LegalDocKind = 'disclosures' | 'disclaimer' | 'privacy' | 'terms';

const NAV_LINKS: { kind: LegalDocKind; label: string; to: string }[] = [
  { kind: 'disclosures', label: 'Disclosures', to: '/disclosures' },
  { kind: 'disclaimer', label: 'Disclaimer', to: '/disclaimer' },
  { kind: 'privacy', label: 'Privacy Policy', to: '/privacy-policy' },
  { kind: 'terms', label: 'Terms & Conditions', to: '/terms' },
];

export function LegalPage({ kind }: { kind: LegalDocKind }) {
  const titleMap: Record<LegalDocKind, string> = {
    disclosures: 'Regulatory Disclosures',
    disclaimer: 'Website Disclaimer',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
  };

  return (
    <div>
      <PageHeader
        badge="Compliance & Governance"
        title={titleMap[kind]}
        subtitle="Regulatory registrations, investor risk factors, privacy commitments, and usage terms for The Money Mart."
        breadcrumb={titleMap[kind]}
      />

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6 text-sm text-[#606062] leading-relaxed">
            {kind === 'disclosures' && (
              <>
                <div className="bg-[#FDF2F8] border border-[#EC268F]/20 rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2 font-bold text-[#1E1E24]">
                    <ShieldAlert className="w-5 h-5 text-[#EC268F]" />
                    Risk Factors &amp; Regular Plan Disclosure
                  </div>
                  <p>{RISK_DISCLOSURE}</p>
                </div>

                <div className="bg-[#FAFAFB] border border-gray-200/80 rounded-2xl p-6 space-y-2">
                  <h2 className="font-serif text-base font-bold text-[#1E1E24]">Registrations</h2>
                  {REGISTRATIONS.map((r) => (
                    <p key={r} className="font-medium text-[#1E1E24]">
                      {r}
                    </p>
                  ))}
                </div>

                <div className="bg-white border border-gray-200/90 rounded-2xl p-6 space-y-3">
                  <h2 className="font-serif text-base font-bold text-[#1E1E24]">
                    Grievance &amp; Compliance Officer
                  </h2>
                  <p>
                    <strong className="text-[#1E1E24]">Name:</strong> Binoli Ankit Jain
                    <br />
                    <strong className="text-[#1E1E24]">Email:</strong>{' '}
                    <a
                      href={`mailto:${SITE_META.emails.grievance}`}
                      className="text-[#EC268F] hover:underline"
                    >
                      {SITE_META.emails.grievance}
                    </a>
                    <br />
                    <strong className="text-[#1E1E24]">Telephone:</strong> 022-61588923
                  </p>
                </div>

                <div className="bg-white border border-gray-200/90 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-base font-bold text-[#1E1E24]">
                      Scheme Wise Trail Commission
                    </h2>
                    <p className="text-xs text-[#606062] mt-1">
                      View general rates of trail commission across mutual fund categories.
                    </p>
                  </div>
                  <a
                    href={SITE_META.trailCommissionSheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-xs font-semibold shrink-0 transition-colors"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    View Commission Sheet
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </>
            )}

            {kind === 'disclaimer' && (
              <div className="space-y-4">
                <p>
                  These are the terms and conditions for usage of the website{' '}
                  <strong className="text-[#1E1E24]">www.themoneymart.in</strong> and related
                  services offered by The Money Mart (covering Stock Market Trading, Mutual Funds,
                  ULIPs, and investment information shared via email, messaging, telephone, or other
                  media).
                </p>
                <p>
                  The Money Mart owns www.themoneymart.in and all its contents and related services.
                  By accessing this site, you consent to these terms and acknowledge that The Money
                  Mart may modify or update website contents and terms without prior liability.
                </p>
                <p>
                  Contents of this site are intended for informational purposes only. Users are
                  advised to rely on their own judgment and evaluate suitability before making any
                  investment or trading decisions. Investments discussed may not be suitable for
                  all investors.
                </p>
                <p>
                  The Money Mart does not warrant the timeliness or completeness of third-party
                  electronic data and accepts no responsibility for profit or loss arising from
                  decisions made solely on published commentary. Content may not be copied,
                  reproduced, republished, or distributed for non-personal use without prior
                  permission. External links are provided for convenience only and The Money Mart is
                  not responsible for third-party content.
                </p>
              </div>
            )}

            {kind === 'privacy' && (
              <div className="space-y-5">
                <p>
                  This privacy policy sets out how The Money Mart uses and protects information you
                  share when using this website (effective June 1, 2018). Our client relationships
                  are built on trust and confidentiality, and reasonable physical, electronic, and
                  managerial safeguards are maintained to protect personal data, subject to statutory
                  disclosures required by government, judicial, or regulatory bodies.
                </p>
                <div>
                  <h2 className="font-serif text-base font-bold text-[#1E1E24] mb-2">What We Collect</h2>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Name and contact details</li>
                    <li>
                      Personal information including date of birth, Aadhaar Number, and Permanent
                      Account Number (PAN) for regulatory KYC
                    </li>
                    <li>Demographic information such as gender and income</li>
                    <li>Information relevant to improving investor service delivery</li>
                  </ul>
                </div>
                <div>
                  <h2 className="font-serif text-base font-bold text-[#1E1E24] mb-2">
                    How We Use Information
                  </h2>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>To complete Know-Your-Customer (KYC) registration required by SEBI/AMFI</li>
                    <li>To perform compliance checks and maintain statutory records</li>
                    <li>To communicate portfolio updates and improve products and services</li>
                  </ul>
                  <p className="mt-2">
                    We do not sell, distribute, or lease personal information to third parties
                    unless required to fulfill a requested transaction or required by law.
                  </p>
                </div>
                <div>
                  <h2 className="font-serif text-base font-bold text-[#1E1E24] mb-2">Data Security</h2>
                  <p>
                    Passwords are one-way encrypted, communications with mutual fund companies and
                    service providers use 256-bit encryption, and records are backed up to preserve
                    continuity of operations. For corrections to your records, contact{' '}
                    <a
                      href={`mailto:${SITE_META.emails.services}`}
                      className="text-[#EC268F] hover:underline"
                    >
                      {SITE_META.emails.services}
                    </a>
                    .
                  </p>
                </div>
              </div>
            )}

            {kind === 'terms' && (
              <div className="space-y-4">
                <p>
                  By continuing to browse and use this website (themoneymart.in), you agree to
                  comply with and be bound by the following terms and conditions of use, which
                  together with our Privacy Policy govern The Money Mart's relationship with you.
                </p>
                <p>
                  All content, graphics, text, and materials on this site are protected by
                  applicable copyright and intellectual property laws in favor of The Money Mart. You
                  agree not to reproduce, modify, reverse engineer, or exploit any website software
                  or content for commercial purposes.
                </p>
                <p>
                  Product and service eligibility may vary by geography and investor KYC status. The
                  Money Mart is not liable for delays or non-completion caused by Force Majeure
                  events beyond reasonable control, including telecommunication, power, or system
                  outages.
                </p>
                <p>
                  The Money Mart reserves the right to amend these terms with 30 days prior notice
                  published on the website. All disputes are governed by the laws of India, with
                  exclusive jurisdiction of the Courts in Mumbai.
                </p>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="bg-[#F7F7F9] rounded-2xl border border-gray-200/80 p-6">
              <h3 className="font-serif text-sm font-bold text-[#1E1E24] mb-4">
                Compliance Pages
              </h3>
              <nav className="space-y-1.5">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.kind}
                    to={item.to}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EC268F] text-white font-semibold'
                          : 'bg-white text-[#606062] hover:text-[#EC268F]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
