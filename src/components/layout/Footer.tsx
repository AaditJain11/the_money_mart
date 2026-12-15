import { Link } from 'react-router-dom';
import { ExternalLink, FileText, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { OFFICES, REGISTRATIONS, RISK_DISCLOSURE, SITE_META } from '../../data/siteData';

export function Footer() {
  return (
    <footer className="bg-[#F7F7F9] border-t border-gray-200 text-[#606062]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & IAP */}
          <div className="space-y-4">
            <Link to="/" className="inline-block bg-white px-3 py-2 rounded-xl border border-gray-200/80">
              <img
                src="/images/logo.png"
                alt="The Money Mart"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-[#606062]">
              Started in {SITE_META.foundedYear} with the philosophy of{' '}
              <span className="font-semibold text-[#1E1E24]">"{SITE_META.philosophyQuote}"</span> —
              helping investors make disciplined, unbiased wealth decisions.
            </p>
            <Link
              to="/investor-awareness"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FDF2F8] border border-[#EC268F]/20 text-xs font-semibold text-[#EC268F] hover:bg-[#EC268F] hover:text-white transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              Investor Awareness Programme
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#1E1E24] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-[#EC268F] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-[#EC268F] transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#EC268F] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <a
                  href={SITE_META.blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#EC268F] transition-colors"
                >
                  Blog <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#EC268F] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href={SITE_META.eBrochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#EC268F] hover:underline"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Download E-Brochure
                </a>
              </li>
            </ul>
          </div>

          {/* Calculators & Apps */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#1E1E24] mb-4">
              Financial Calculators
            </h3>
            <ul className="space-y-2.5 text-sm mb-6">
              <li>
                <Link to="/calculators/sip" className="hover:text-[#EC268F] transition-colors">
                  SIP Calculator
                </Link>
              </li>
              <li>
                <Link to="/calculators/sip-delay" className="hover:text-[#EC268F] transition-colors">
                  SIP Delay Calculator
                </Link>
              </li>
              <li>
                <Link to="/calculators/retirement" className="hover:text-[#EC268F] transition-colors">
                  Retirement Calculator
                </Link>
              </li>
              <li>
                <Link to="/calculators/education" className="hover:text-[#EC268F] transition-colors">
                  Education Calculator
                </Link>
              </li>
            </ul>
            <div className="flex flex-wrap gap-2">
              <a
                href={SITE_META.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-[#1E1E24] hover:border-[#EC268F] hover:text-[#EC268F] transition-colors"
              >
                iOS App
              </a>
              <a
                href={SITE_META.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-[#1E1E24] hover:border-[#EC268F] hover:text-[#EC268F] transition-colors"
              >
                Android App
              </a>
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#1E1E24] mb-4">
              Contact Us
            </h3>
            <div className="space-y-3 text-sm">
              {OFFICES.map((office) => (
                <div key={office.name} className="space-y-1">
                  <div className="font-semibold text-[#1E1E24] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#EC268F] shrink-0" />
                    {office.name}
                  </div>
                  <p className="text-xs leading-relaxed pl-5">{office.address}</p>
                  <p className="text-xs pl-5 flex items-center gap-1.5 text-[#1E1E24] font-medium">
                    <Phone className="w-3 h-3 text-[#EC268F]" />
                    {office.displayPhones ?? office.phones.join(' / ')}
                  </p>
                </div>
              ))}
              <a
                href={`mailto:${SITE_META.emails.services}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#EC268F] hover:underline pt-1"
              >
                <Mail className="w-4 h-4" />
                {SITE_META.emails.services}
              </a>
            </div>
          </div>
        </div>

        {/* Regulatory Registration & Risk Factors */}
        <div className="mt-12 pt-8 border-t border-gray-200 space-y-4">
          <div className="bg-white rounded-xl border border-gray-200/80 p-4 sm:p-5 space-y-2">
            {REGISTRATIONS.map((reg) => (
              <p key={reg} className="text-xs font-medium text-[#1E1E24]">
                {reg}
              </p>
            ))}
            <p className="text-xs leading-relaxed text-[#606062] pt-2 border-t border-gray-100">
              <span className="font-bold text-[#1E1E24]">Risk Factors — </span>
              {RISK_DISCLOSURE}
            </p>
          </div>

          {/* Bottom Legal & Social Strip */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs pt-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="font-semibold text-[#1E1E24]">Follow:</span>
              <a
                href={SITE_META.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EC268F] transition-colors"
              >
                Facebook
              </a>
              <span className="text-gray-300">·</span>
              <a
                href={SITE_META.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EC268F] transition-colors"
              >
                Instagram
              </a>
              <span className="text-gray-300">·</span>
              <a
                href={SITE_META.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EC268F] transition-colors"
              >
                LinkedIn
              </a>
              <span className="text-gray-300 hidden sm:inline">|</span>
              <Link to="/disclaimer" className="hover:text-[#EC268F] transition-colors">
                Disclaimer
              </Link>
              <Link to="/privacy-policy" className="hover:text-[#EC268F] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-[#EC268F] transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link to="/disclosures" className="hover:text-[#EC268F] transition-colors">
                Disclosures
              </Link>
              <a
                href={SITE_META.sebiFilingsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EC268F] transition-colors"
              >
                SID / SAI / KIM
              </a>
              <a
                href={SITE_META.amfiCodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EC268F] transition-colors"
              >
                Code of Conduct
              </a>
            </div>
            <p className="text-[#606062] shrink-0">
              &copy; {new Date().getFullYear()} The Money Mart. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
