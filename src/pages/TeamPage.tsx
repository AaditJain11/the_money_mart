import { ExternalLink, Users } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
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

export function TeamPage() {
  return (
    <div>
      <PageHeader
        badge="People Behind Your Portfolio"
        title="Team The Money Mart"
        subtitle="Experienced founders, relationship managers, operations specialists, and support staff committed to responsive, human-first service."
        breadcrumb="Team"
      />

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          {/* Founders */}
          <div>
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                Leadership
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E24] mt-1">
                Founders
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {TEAM_FOUNDERS.map((founder) => (
                <div
                  key={founder.name}
                  className="bg-white rounded-3xl border border-gray-200/90 p-7 shadow-xs flex flex-col justify-between hover:border-[#EC268F]/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#EC268F] to-[#CE1B7A] text-white font-extrabold text-xl flex items-center justify-center shrink-0 shadow-sm shadow-[#EC268F]/25">
                        {founder.initials}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-[#1E1E24]">{founder.name}</h3>
                        <p className="text-xs font-semibold text-[#EC268F] mt-0.5">
                          {founder.title}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-[#606062] leading-relaxed">{founder.bio}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E1E24] hover:text-[#EC268F] transition-colors"
                    >
                      View LinkedIn Profile
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Relationship Managers */}
          <div className="bg-[#F7F7F9] rounded-3xl border border-gray-200/80 p-7 sm:p-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC268F] mb-1">
              <Users className="w-4 h-4" />
              Client Advisory Desk
            </div>
            <h2 className="text-2xl font-extrabold text-[#1E1E24] mb-6">Relationship Managers</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {RELATIONSHIP_MANAGERS.map((name) => (
                <div
                  key={name}
                  className="bg-white rounded-2xl border border-gray-200/80 p-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FDF2F8] text-[#EC268F] font-bold text-sm flex items-center justify-center shrink-0">
                    {getInitials(name)}
                  </div>
                  <span className="text-sm font-semibold text-[#1E1E24]">{name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Operations & Foot Soldiers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl border border-gray-200/90 p-7">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                Execution &amp; Servicing
              </span>
              <h2 className="text-xl font-extrabold text-[#1E1E24] mt-1 mb-5">Operations Team</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OPERATIONS_TEAM.map((name) => (
                  <div
                    key={name}
                    className="rounded-xl bg-[#FAFAFB] border border-gray-100 px-4 py-3 flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#606062] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {getInitials(name)}
                    </div>
                    <span className="text-sm font-semibold text-[#1E1E24]">{name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-200/90 p-7">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                On-Ground Support
              </span>
              <h2 className="text-xl font-extrabold text-[#1E1E24] mt-1 mb-5">Foot Soldiers</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FOOT_SOLDIERS.map((name) => (
                  <div
                    key={name}
                    className="rounded-xl bg-[#FAFAFB] border border-gray-100 px-4 py-3 flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#FDF2F8] text-[#EC268F] font-bold text-xs flex items-center justify-center shrink-0">
                      {getInitials(name)}
                    </div>
                    <span className="text-sm font-semibold text-[#1E1E24]">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
