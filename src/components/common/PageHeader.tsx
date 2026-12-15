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
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#EC268F]/6 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative">
        {breadcrumb && (
          <nav className="flex items-center gap-1.5 text-xs font-medium text-[#606062] mb-4">
            <Link to="/" className="hover:text-[#EC268F] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#EC268F]">{breadcrumb}</span>
          </nav>
        )}
        {badge && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF2F8] border border-[#EC268F]/20 text-xs font-semibold text-[#EC268F] mb-3">
            {badge}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1E24]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 text-base sm:text-lg text-[#606062] max-w-3xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
