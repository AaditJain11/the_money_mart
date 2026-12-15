import { useState } from 'react';
import { ExternalLink, Users } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Reveal } from '../components/common/Reveal';
import {
  FOOT_SOLDIERS,
  OPERATIONS_TEAM,
  RELATIONSHIP_MANAGERS,
  TEAM_FOUNDERS,
} from '../data/siteData';

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

function Avatar({
  name,
  src,
  size = 'md',
}: {
  name: string;
  src: string;
  size?: 'lg' | 'md';
}) {
  const [errored, setErrored] = useState(false);
  const sizeClass = size === 'lg' ? 'w-16 h-16 text-lg' : 'w-11 h-11 text-xs';

  if (errored) {
    return (
      <div
        className={`${sizeClass} rounded-lg bg-[#FDF2F8] text-[#EC268F] font-bold flex items-center justify-center shrink-0`}
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setErrored(true)}
      className={`${sizeClass} rounded-lg object-cover border border-gray-200 shrink-0`}
    />
  );
}

export function TeamPage() {
  return (
    <div>
      <PageHeader
        badge="Our People"
        title="Team The Money Mart"
        subtitle="Founders, relationship managers, and operations specialists dedicated to responsive client support."
        breadcrumb="Team"
      />

      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Founders */}
          <Reveal>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                Leadership
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#1E1E24] mt-1">Founders</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {TEAM_FOUNDERS.map((founder) => (
                <div
                  key={founder.name}
                  className="bento-card bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs flex flex-col justify-between hover:border-[#EC268F]/40"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <Avatar name={founder.name} src={founder.photo} size="lg" />
                      <div>
                        <h3 className="font-serif text-lg font-bold text-[#1E1E24]">
                          {founder.name}
                        </h3>
                        <p className="text-xs font-semibold text-[#EC268F] mt-0.5">
                          {founder.title}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-[#606062] leading-relaxed">{founder.bio}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-gray-100">
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E1E24] hover:text-[#EC268F] transition-colors"
                    >
                      LinkedIn Profile
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Relationship Managers */}
          <Reveal delayMs={60} className="bg-[#F7F7F9] rounded-2xl border border-gray-200/80 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F] mb-1">
              <Users className="w-4 h-4" />
              Client Advisory Desk
            </div>
            <h2 className="font-serif text-xl font-bold text-[#1E1E24] mb-5">Relationship Managers</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {RELATIONSHIP_MANAGERS.map((member) => (
                <div
                  key={member.name}
                  className="bento-card bg-white rounded-xl border border-gray-200/80 p-3.5 flex items-center gap-3"
                >
                  <Avatar name={member.name} src={member.photo} />
                  <span className="text-sm font-semibold text-[#1E1E24]">{member.name}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Operations & Foot Soldiers */}
          <Reveal delayMs={100} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-200/90 p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                Execution &amp; Servicing
              </span>
              <h2 className="font-serif text-lg font-bold text-[#1E1E24] mt-1 mb-4">Operations Team</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OPERATIONS_TEAM.map((member) => (
                  <div
                    key={member.name}
                    className="rounded-xl bg-[#FAFAFB] border border-gray-100 px-3.5 py-2.5 flex items-center gap-3"
                  >
                    <Avatar name={member.name} src={member.photo} />
                    <span className="text-sm font-semibold text-[#1E1E24]">{member.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/90 p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                On-Ground Support
              </span>
              <h2 className="font-serif text-lg font-bold text-[#1E1E24] mt-1 mb-4">Foot Soldiers</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FOOT_SOLDIERS.map((member) => (
                  <div
                    key={member.name}
                    className="rounded-xl bg-[#FAFAFB] border border-gray-100 px-3.5 py-2.5 flex items-center gap-3"
                  >
                    <Avatar name={member.name} src={member.photo} />
                    <span className="text-sm font-semibold text-[#1E1E24]">{member.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
