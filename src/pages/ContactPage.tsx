import { FormEvent, useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone, Send, User } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { LEADERSHIP_CONTACTS, OFFICES, SITE_META } from '../data/siteData';

function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Mutual Funds & SIP Planning');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        badge="Get in Touch"
        title="Contact Us"
        subtitle="Connect with our Lower Parel or Santacruz offices in Mumbai, or reach our leadership team directly."
        breadcrumb="Contact Us"
      />

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            {/* Offices */}
            <div className="space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#1E1E24]">Our Mumbai Offices</h2>
              {OFFICES.map((office) => (
                <div
                  key={office.name}
                  className="bg-[#FAFAFB] rounded-xl border border-gray-200/80 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-bold text-[#1E1E24]">
                      <MapPin className="w-4 h-4 text-[#EC268F]" />
                      {office.name}
                    </div>
                    <a
                      href={office.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-gray-200 hover:border-[#EC268F] text-xs font-semibold text-[#EC268F] transition-colors shrink-0"
                    >
                      Google Maps
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <a
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm text-[#606062] hover:text-[#1E1E24] leading-relaxed transition-colors"
                  >
                    {office.address}
                  </a>

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-[#1E1E24]">
                    <Phone className="w-4 h-4 text-[#EC268F] shrink-0" />
                    {office.phones.map((num, idx) => (
                      <span key={num} className="inline-flex items-center gap-2">
                        <a
                          href={toTelHref(num)}
                          className="hover:text-[#EC268F] hover:underline transition-colors"
                        >
                          {office.displayList[idx] ?? num}
                        </a>
                        {idx < office.phones.length - 1 && (
                          <span className="text-gray-300 font-normal">/</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Leadership Direct Contacts */}
            <div className="bg-white rounded-2xl border border-gray-200/90 p-6 space-y-4">
              <h2 className="font-serif text-lg font-bold text-[#1E1E24]">Leadership Contacts</h2>
              <div className="space-y-3">
                {LEADERSHIP_CONTACTS.map((c) => (
                  <div
                    key={c.name}
                    className="flex flex-col gap-1 pb-3 border-b border-gray-100 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-2 font-semibold text-sm text-[#1E1E24]">
                      <User className="w-4 h-4 text-[#EC268F]" />
                      {c.name}
                    </div>
                    <p className="text-xs text-[#606062] pl-6">
                      Phone:{' '}
                      <a
                        href={toTelHref(c.phone)}
                        className="font-semibold text-[#1E1E24] hover:text-[#EC268F] hover:underline transition-colors"
                      >
                        {c.phone}
                      </a>
                    </p>
                    {c.email && (
                      <a
                        href={`mailto:${c.email}`}
                        className="text-xs text-[#EC268F] hover:underline pl-6"
                      >
                        {c.email}
                      </a>
                    )}
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-gray-100 space-y-1 text-xs text-[#606062]">
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#EC268F]" />
                  Services:{' '}
                  <a
                    href={`mailto:${SITE_META.emails.services}`}
                    className="font-semibold text-[#EC268F] hover:underline"
                  >
                    {SITE_META.emails.services}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#EC268F]" />
                  General:{' '}
                  <a
                    href={`mailto:${SITE_META.emails.info}`}
                    className="font-semibold text-[#EC268F] hover:underline"
                  >
                    {SITE_META.emails.info}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-gray-200/90 shadow-sm p-7 sm:p-9">
              <h2 className="font-serif text-2xl font-bold text-[#1E1E24]">Send Us a Message</h2>
              <p className="text-sm text-[#606062] mt-1 mb-6">
                Share your financial goals or query and a member of our team will get back to you.
              </p>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2.5 text-emerald-800 font-bold">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    Thank you, {name}! Your inquiry is ready.
                  </div>
                  <p className="text-sm text-emerald-900">
                    You can also send this directly to{' '}
                    <a
                      href={`mailto:${SITE_META.emails.services}?subject=${encodeURIComponent(
                        `Website Inquiry: ${topic} — ${name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nTopic: ${topic}\n\n${message}`
                      )}`}
                      className="font-bold underline"
                    >
                      {SITE_META.emails.services}
                    </a>{' '}
                    or call our Lower Parel / Santacruz offices during business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="text-xs font-semibold text-emerald-800 underline"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1E1E24] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-4 py-2.5 text-sm text-[#1E1E24] focus:bg-white focus:border-[#EC268F] focus:outline-none focus:ring-2 focus:ring-[#EC268F]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1E1E24] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-4 py-2.5 text-sm text-[#1E1E24] focus:bg-white focus:border-[#EC268F] focus:outline-none focus:ring-2 focus:ring-[#EC268F]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1E1E24] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-4 py-2.5 text-sm text-[#1E1E24] focus:bg-white focus:border-[#EC268F] focus:outline-none focus:ring-2 focus:ring-[#EC268F]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1E1E24] mb-1.5">
                        Area of Interest
                      </label>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-4 py-2.5 text-sm text-[#1E1E24] focus:bg-white focus:border-[#EC268F] focus:outline-none focus:ring-2 focus:ring-[#EC268F]/15"
                      >
                        <option>Mutual Funds &amp; SIP Planning</option>
                        <option>Life &amp; Health Insurance</option>
                        <option>General Insurance</option>
                        <option>Direct Equity &amp; PMS</option>
                        <option>Corporate Fixed Deposits &amp; Bonds</option>
                        <option>Investor Awareness Programme</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1E1E24] mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how we can assist you..."
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-4 py-2.5 text-sm text-[#1E1E24] focus:bg-white focus:border-[#EC268F] focus:outline-none focus:ring-2 focus:ring-[#EC268F]/15"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-sm font-semibold shadow-sm shadow-[#EC268F]/25 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
