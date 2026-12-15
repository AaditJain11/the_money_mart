import { Link, useNavigate, useParams } from 'react-router-dom';
import { Clock, GraduationCap, Landmark, Layers, TrendingUp } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { SIPCalculator } from '../components/calculators/SIPCalculator';
import { SIPDelayCalculator } from '../components/calculators/SIPDelayCalculator';
import { RetirementCalculator } from '../components/calculators/RetirementCalculator';
import { EducationCalculator } from '../components/calculators/EducationCalculator';
import { ThreeBucketCalculator } from '../components/calculators/ThreeBucketCalculator';
import { RISK_DISCLOSURE } from '../data/siteData';

export type CalculatorType = 'three-bucket' | 'sip' | 'sip-delay' | 'retirement' | 'education';

const TABS: {
  id: CalculatorType;
  label: string;
  featured?: boolean;
  subtitle: string;
  image: string;
  icon: typeof TrendingUp;
}[] = [
  {
    id: 'three-bucket',
    label: '3 Bucket Strategy',
    featured: true,
    subtitle:
      'Flagship retirement stress-test: allocate across Conservative, Aggressive, and Equity buckets month by month.',
    image: '/images/retirement-freedom.jpg',
    icon: Layers,
  },
  {
    id: 'sip',
    label: 'SIP Calculator',
    subtitle: 'Project future wealth from regular monthly SIP investments.',
    image: '/images/hero-wealth.jpg',
    icon: TrendingUp,
  },
  {
    id: 'sip-delay',
    label: 'SIP Delay Calculator',
    subtitle: 'See how much compounding wealth you lose by delaying your SIP.',
    image: '/images/expertise-advisory.jpg',
    icon: Clock,
  },
  {
    id: 'retirement',
    label: 'Retirement Calculator',
    subtitle: 'Calculate the corpus needed to sustain your post-retirement lifestyle.',
    image: '/images/retirement-freedom.jpg',
    icon: Landmark,
  },
  {
    id: 'education',
    label: 'Education Calculator',
    subtitle: 'Plan ahead for inflation-adjusted higher education costs.',
    image: '/images/education-planning.jpg',
    icon: GraduationCap,
  },
];

export function CalculatorsPage() {
  const { type } = useParams<{ type?: string }>();
  const navigate = useNavigate();

  const activeTab: CalculatorType =
    type === 'sip' || type === 'sip-delay' || type === 'retirement' || type === 'education'
      ? type
      : 'three-bucket';
  const currentMeta = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <div>
      <PageHeader
        badge={currentMeta.featured ? 'Featured Planning Tool' : 'Financial Planning Tools'}
        title={currentMeta.label}
        subtitle={currentMeta.subtitle}
        breadcrumb={`Calculators / ${currentMeta.label}`}
      />

      <section className="py-10 sm:py-12 bg-[#FAFAFB] min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-7">
          {/* Hero Calculator Switcher */}
          <div className="bg-white rounded-xl border border-gray-200/90 p-2 shadow-xs grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate(`/calculators/${tab.id}`)}
                  className={`flex items-center justify-center sm:justify-start gap-2 px-3.5 py-3 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#EC268F] text-white shadow-sm shadow-[#EC268F]/20'
                      : tab.featured
                      ? 'bg-[#FDF2F8] text-[#EC268F] border border-[#EC268F]/25 hover:bg-[#EC268F]/10'
                      : 'text-[#606062] hover:bg-[#FDF2F8] hover:text-[#EC268F]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Contextual Lifestyle Banner */}
          <div className="bg-white rounded-xl border border-gray-200/80 overflow-hidden shadow-xs grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-4 h-40 md:h-44">
              <img
                src={currentMeta.image}
                alt={currentMeta.label}
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="md:col-span-8 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#EC268F]">
                  {currentMeta.featured ? 'Flagship Retirement Tool' : 'Interactive Illustration'}
                </span>
                <h2 className="font-serif text-xl font-bold text-[#1E1E24] mt-0.5">
                  {currentMeta.label}
                </h2>
                <p className="text-xs sm:text-sm text-[#606062] mt-1">{currentMeta.subtitle}</p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#1E1E24] hover:bg-[#EC268F] text-white text-xs font-semibold transition-colors shrink-0"
              >
                Plan With an Advisor
              </Link>
            </div>
          </div>

          {/* Active Calculator */}
          <div>
            {activeTab === 'three-bucket' && <ThreeBucketCalculator />}
            {activeTab === 'sip' && <SIPCalculator />}
            {activeTab === 'sip-delay' && <SIPDelayCalculator />}
            {activeTab === 'retirement' && <RetirementCalculator />}
            {activeTab === 'education' && <EducationCalculator />}
          </div>

          {/* Regulatory Note */}
          <div className="bg-white rounded-xl border border-gray-200/80 p-5">
            <p className="text-xs text-[#606062] leading-relaxed">
              <strong className="text-[#1E1E24]">Illustration &amp; Risk Note: </strong>
              Calculator results are mathematical illustrations based on your inputs and do not
              guarantee returns. {RISK_DISCLOSURE}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
