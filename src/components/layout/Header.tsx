import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ExternalLink,
  Mail,
  Menu,
  Phone,
  Smartphone,
  X,
} from 'lucide-react';
import { SITE_META } from '../../data/siteData';

const SERVICE_LINKS = [
  { label: 'All Services', to: '/services' },
  { label: 'Mutual Funds & SIF', to: '/services/mutual-funds' },
  { label: 'Life Insurance', to: '/services/life-insurance' },
  { label: 'General Insurance', to: '/services/general-insurance' },
  { label: 'Direct Equity & PMS', to: '/services/equity' },
  { label: 'Deposits & Fixed Income', to: '/services/fixed-income' },
];

const CALCULATOR_LINKS = [
  { label: 'All Calculators', to: '/calculators' },
  { label: 'SIP Calculator', to: '/calculators/sip' },
  { label: 'SIP Delay Calculator', to: '/calculators/sip-delay' },
  { label: 'Retirement Calculator', to: '/calculators/retirement' },
  { label: 'Education Calculator', to: '/calculators/education' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<'services' | 'calculators' | null>(null);
  const location = useLocation();

  const isServicesActive = location.pathname.startsWith('/services');
  const isCalcsActive = location.pathname.startsWith('/calculators');

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors px-3 py-2 rounded-lg ${
      isActive
        ? 'text-[#EC268F] bg-[#FDF2F8]'
        : 'text-[#606062] hover:text-[#1E1E24] hover:bg-gray-50'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-[0_1px_12px_rgba(0,0,0,0.03)]">
      {/* Top Utility Bar */}
      <div className="hidden lg:block bg-[#F7F7F9] border-b border-gray-200/70 text-xs text-[#606062]">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#1E1E24]">
              <span className="w-2 h-2 rounded-full bg-[#EC268F]" />
              AMFI Registered Mutual Fund &amp; SIF Distributor
            </span>
            <a
              href={`mailto:${SITE_META.emails.services}`}
              className="inline-flex items-center gap-1.5 hover:text-[#EC268F] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#EC268F]" />
              {SITE_META.emails.services}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#EC268F]" />
              Lower Parel: 7208937882 | Santacruz: +91 22 61588921
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Smartphone className="w-3.5 h-3.5 text-[#606062]" />
              <span>Track on Mobile:</span>
              <a
                href={SITE_META.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1E1E24] hover:text-[#EC268F] transition-colors"
              >
                App Store
              </a>
              <span className="text-gray-300">|</span>
              <a
                href={SITE_META.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1E1E24] hover:text-[#EC268F] transition-colors"
              >
                Google Play
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center shrink-0 focus:outline-none">
          <img
            src="/images/logo.png"
            alt="The Money Mart — An AMFI Registered Mutual Fund Distributor"
            className="h-11 sm:h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
          <NavLink to="/team" className={navLinkClass}>
            Team
          </NavLink>

          {/* Services Dropdown */}
          <div className="relative group">
            <Link
              to="/services"
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors px-3 py-2 rounded-lg ${
                isServicesActive
                  ? 'text-[#EC268F] bg-[#FDF2F8]'
                  : 'text-[#606062] hover:text-[#1E1E24] hover:bg-gray-50'
              }`}
            >
              Services
              <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute left-0 top-full pt-2 w-60">
              <div className="bg-white rounded-xl border border-gray-200 shadow-xl py-2">
                {SERVICE_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/services'}
                    className={({ isActive }) =>
                      `block px-4 py-2 text-sm transition-colors ${
                        isActive
                          ? 'text-[#EC268F] bg-[#FDF2F8] font-semibold'
                          : 'text-[#606062] hover:text-[#EC268F] hover:bg-gray-50'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>

          {/* Calculators Dropdown */}
          <div className="relative group">
            <Link
              to="/calculators"
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors px-3 py-2 rounded-lg ${
                isCalcsActive
                  ? 'text-[#EC268F] bg-[#FDF2F8]'
                  : 'text-[#606062] hover:text-[#1E1E24] hover:bg-gray-50'
              }`}
            >
              Calculators
              <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute left-0 top-full pt-2 w-56">
              <div className="bg-white rounded-xl border border-gray-200 shadow-xl py-2">
                {CALCULATOR_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/calculators'}
                    className={({ isActive }) =>
                      `block px-4 py-2 text-sm transition-colors ${
                        isActive
                          ? 'text-[#EC268F] bg-[#FDF2F8] font-semibold'
                          : 'text-[#606062] hover:text-[#EC268F] hover:bg-gray-50'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>

          <NavLink to="/investor-awareness" className={navLinkClass}>
            Investor Awareness
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact Us
          </NavLink>
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={SITE_META.portfolioLoginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-sm font-semibold shadow-sm shadow-[#EC268F]/25 transition-all hover:-translate-y-0.5"
          >
            Your Portfolio Login
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[#606062] hover:bg-gray-100 hover:text-[#1E1E24]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-1 shadow-lg max-h-[82vh] overflow-y-auto">
          <NavLink
            to="/"
            end
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E1E24] hover:bg-[#FDF2F8] hover:text-[#EC268F]"
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E1E24] hover:bg-[#FDF2F8] hover:text-[#EC268F]"
          >
            About Us
          </NavLink>
          <NavLink
            to="/team"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E1E24] hover:bg-[#FDF2F8] hover:text-[#EC268F]"
          >
            Team
          </NavLink>

          <div>
            <button
              type="button"
              onClick={() => setMobileSubmenu(mobileSubmenu === 'services' ? null : 'services')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E1E24] hover:bg-[#FDF2F8]"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSubmenu === 'services' ? 'rotate-180 text-[#EC268F]' : ''
                }`}
              />
            </button>
            {mobileSubmenu === 'services' && (
              <div className="pl-4 space-y-1 mt-1">
                {SERVICE_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm text-[#606062] hover:text-[#EC268F]"
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={() =>
                setMobileSubmenu(mobileSubmenu === 'calculators' ? null : 'calculators')
              }
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E1E24] hover:bg-[#FDF2F8]"
            >
              <span>Calculators</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSubmenu === 'calculators' ? 'rotate-180 text-[#EC268F]' : ''
                }`}
              />
            </button>
            {mobileSubmenu === 'calculators' && (
              <div className="pl-4 space-y-1 mt-1">
                {CALCULATOR_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm text-[#606062] hover:text-[#EC268F]"
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/investor-awareness"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E1E24] hover:bg-[#FDF2F8] hover:text-[#EC268F]"
          >
            Investor Awareness
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E1E24] hover:bg-[#FDF2F8] hover:text-[#EC268F]"
          >
            Contact Us
          </NavLink>

          <div className="pt-3 border-t border-gray-100">
            <a
              href={SITE_META.portfolioLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-[#EC268F] text-white text-sm font-semibold"
            >
              Your Portfolio Login
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
