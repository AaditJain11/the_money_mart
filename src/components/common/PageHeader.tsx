import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  breadcrumb?: string;
}

export function PageHeader({ badge, title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FDF2F8]/70 via-white to-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 relative">
        {breadcrumb && (
          <nav className="flex items-center gap-1.5 text-xs font-medium text-[#606062] mb-3">
            <Link to="/" className="hover:text-[#EC268F] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#EC268F]">{breadcrumb}</span>
          </nav>
        )}
        {badge && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FDF2F8] border border-[#EC268F]/20 text-xs font-semibold text-[#EC268F] mb-2.5">
            {badge}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1E24]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2.5 text-base text-[#606062] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
