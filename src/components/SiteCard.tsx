import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { SiteItem, CategoryInfo } from '../types';

interface SiteCardProps {
  key?: string;
  site: SiteItem;
  category: CategoryInfo;
}

export default function SiteCard({ site, category }: SiteCardProps) {
  const [imgError, setImgError] = useState(false);

  // Extract domain from URL dynamically
  let domain = '';
  try {
    domain = new URL(site.url).hostname;
  } catch (e) {
    domain = site.url;
  }

  const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
  const firstLetter = site.name.trim().charAt(0);

  // Determine fallback avatar background color based on category theme
  const getFallbackColorClass = () => {
    switch (category.id) {
      case 'stats':
        return 'bg-blue-100 text-blue-700';
      case 'manual':
        return 'bg-teal-100 text-teal-700';
      case 'vaccine':
        return 'bg-indigo-100 text-indigo-700';
      case 'info':
        return 'bg-amber-100 text-amber-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <a
      id={`site-card-${site.id}`}
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex flex-col justify-between p-5 rounded-2xl bg-white border border-slate-150 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${category.colorTheme.shadowColor} ${category.colorTheme.border} min-h-[140px] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
      style={{ contentVisibility: 'auto' }}
    >
      <div className="flex items-start gap-4">
        {/* Favicon or Fallback Avatar */}
        <div className="relative shrink-0">
          {!imgError ? (
            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100 overflow-hidden group-hover:scale-105 transition-transform duration-300">
              <img
                src={faviconUrl}
                alt={`${site.name} favicon`}
                onError={() => setImgError(true)}
                className="w-8 h-8 object-contain"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          ) : (
            <div className={`w-12 h-12 rounded-xl font-bold flex items-center justify-center text-lg shadow-sm border border-slate-200/55 group-hover:scale-105 transition-transform duration-300 ${getFallbackColorClass()}`}>
              {firstLetter}
            </div>
          )}
        </div>

        {/* Site Information */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-slate-800 text-[15px] sm:text-base leading-snug group-hover:text-slate-900 transition-colors duration-200 line-clamp-2">
            {site.name}
          </h4>
          <p className="mt-1 text-xs text-slate-500 leading-relaxed font-normal line-clamp-2">
            {site.description}
          </p>
        </div>
      </div>

      {/* Card Footer with Domain and External Link Arrow */}
      <div className="mt-4 pt-3 border-t border-slate-100/80 flex items-center justify-between text-xs font-medium text-slate-400 group-hover:text-slate-600 transition-colors duration-200">
        <span className="truncate max-w-[80%] font-mono text-[11px] text-slate-400 group-hover:text-slate-500">
          {domain}
        </span>
        <div className="flex items-center gap-1 text-[11px] font-semibold bg-slate-50 group-hover:bg-slate-100 text-slate-500 rounded-full px-2 py-0.5 transition-colors duration-200 shrink-0">
          <span>열기</span>
          <ExternalLink className="w-3 h-3" />
        </div>
      </div>
    </a>
  );
}
