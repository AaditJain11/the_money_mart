import { Link, useNavigate, useParams } from 'react-router-dom';
import { Clock, GraduationCap, Landmark, TrendingUp } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { SIPCalculator } from '../components/calculators/SIPCalculator';
import { SIPDelayCalculator } from '../components/calculators/SIPDelayCalculator';
import { RetirementCalculator } from '../components/calculators/RetirementCalculator';
import { EducationCalculator } from '../components/calculators/EducationCalculator';
import { RISK_DISCLOSURE } from '../data/siteData';

export type CalculatorType = 'sip' | 'sip-delay' | 'retirement' | 'education';

const TABS: {
  id: CalculatorType;
  label: string;
  subtitle: string;
  icon: typeof TrendingUp;
}[] = [
  {
    id: 'sip',
    label: 'SIP Calculator',
    subtitle: 'Project future wealth from regular monthly SIP investments.',
    icon: TrendingUp,
  },
  {
    id: 'sip-delay',
    label: 'SIP Delay Calculator',
    subtitle: 'See how much compounding wealth you lose by delaying your SIP.',
    icon: Clock,
  },
  {
    id: 'retirement',
    label: 'Retirement Calculator',
    subtitle: 'Calculate the corpus needed to sustain your post-retirement lifestyle.',
    icon: Landmark,
  },
  {
    id: 'education',
    label: 'Education Calculator',
    subtitle: 'Plan ahead for inflation-adjusted higher education costs.',
    icon: GraduationCap,
  },
];

export function CalculatorsPage() {
  const { type } = useParams<{ type?: string }>();
  const navigate = useNavigate();

  const activeTab: CalculatorType =
    type === 'sip-delay' || type === 'retirement' || type === 'education' ? type : 'sip';
  const currentMeta = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <div>
      <PageHeader
        badge="Interactive Financial Planning"
        title={currentMeta.label}
        subtitle={currentMeta.subtitle}
        breadcrumb={`Calculators / ${currentMeta.label}`}
      />

      <section className="py-10 sm:py-14 bg-[#FAFAFB] min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Tab Switcher */}
          <div className="bg-white rounded-2xl border border-gray-200/90 p-2 shadow-xs grid grid-cols-2 lg:grid-cols-4 gap-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate(`/calculators/${tab.id}`)}
                  className={`flex items-center justify-center sm:justify-start gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#EC268F] text-white shadow-sm shadow-[#EC268F]/25'
                      : 'text-[#606062] hover:bg-[#FDF2F8] hover:text-[#EC268F]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Calculator */}
          <div>
            {activeTab === 'sip' && <SIPCalculator />}
            {activeTab === 'sip-delay' && <SIPDelayCalculator />}
            {activeTab === 'retirement' && <RetirementCalculator />}
            {activeTab === 'education' && <EducationCalculator />}
          </div>

          {/* Advisor CTA & Regulatory Note */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
              <div>
                <h3 className="text-base font-bold text-[#1E1E24]">
                  Want to Turn These Numbers into an Actionable Portfolio?
                </h3>
                <p className="text-xs text-[#606062] mt-0.5">
                  Speak with our AMFI-registered team to select suitable Regular-Plan mutual fund
                  schemes aligned with your risk profile.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#EC268F] hover:bg-[#CE1B7A] text-white text-sm font-semibold transition-colors shrink-0"
              >
                Speak With Us
              </Link>
            </div>
            <p className="text-xs text-[#606062] leading-relaxed">
              <strong className="text-[#1E1E24]">Illustration &amp; Risk Note: </strong>
              Calculator outputs are mathematical illustrations based on user-selected assumptions and
              do not guarantee returns. {RISK_DISCLOSURE}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
