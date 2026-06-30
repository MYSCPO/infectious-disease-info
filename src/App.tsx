import { useState, useMemo } from 'react';
import {
  Search,
  X,
  Activity,
  BookOpen,
  ShieldCheck,
  Info,
  HeartPulse,
} from 'lucide-react';
import { CATEGORIES, SITES } from './data';
import { CategoryId } from './types';
import SiteCard from './components/SiteCard';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  // Normalize search query to handle whitespace and case smoothly
  const cleanQuery = searchQuery.trim().toLowerCase();

  // Filter sites based on search query in real-time
  const filteredSites = useMemo(() => {
    if (!cleanQuery) return SITES;
    return SITES.filter((site) =>
      site.name.toLowerCase().includes(cleanQuery)
    );
  }, [cleanQuery]);

  // Group filtered sites by category
  const groupedSites = useMemo(() => {
    const groups: Record<CategoryId, typeof SITES> = {
      stats: [],
      manual: [],
      vaccine: [],
      info: [],
    };

    filteredSites.forEach((site) => {
      if (groups[site.category]) {
        groups[site.category].push(site);
      }
    });

    return groups;
  }, [filteredSites]);

  // Check if there is any search result at all
  const hasResults = filteredSites.length > 0;

  // Clear search function
  const handleClearSearch = () => {
    setSearchQuery('');
  };

  // Helper function to map category id to Lucide icon component
  const getCategoryIcon = (id: CategoryId, className: string) => {
    switch (id) {
      case 'stats':
        return <Activity className={className} />;
      case 'manual':
        return <BookOpen className={className} />;
      case 'vaccine':
        return <ShieldCheck className={className} />;
      case 'info':
        return <Info className={className} />;
      default:
        return <HeartPulse className={className} />;
    }
  };

  // Smooth scroll to selected category section
  const scrollToCategory = (id: CategoryId) => {
    const element = document.getElementById(`section-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 selection:bg-blue-100 selection:text-blue-900">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-white border-b border-slate-150 py-12 md:py-16">
        {/* Subtle decorative background glow grids */}
        <div className="absolute inset-0 bg-radial-gradient from-blue-50/40 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-50/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 relative z-10 flex flex-col items-center text-center">

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            감염병 관리 누리집
          </h1>

          {/* Subtitle */}
          <p className="mt-3 text-base sm:text-lg md:text-xl text-slate-500 max-w-2xl font-medium leading-relaxed">
            학교·교육청 감염병 업무를 위한 사이트 모음
          </p>

          <p className="mt-2 text-xs sm:text-sm text-slate-400 max-w-lg leading-relaxed">
            흩어져 있는 주요 감염병 통계, 매뉴얼, 신고 시스템 및 교육자료를 한눈에 찾고 신속하게 이동할 수 있는 보건업무 전용 링크 허브입니다.
          </p>

          {/* Real-time Search Box Area */}
          <div className="mt-10 w-full max-w-2xl px-2">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200">
                <Search className="w-5 h-5" />
              </div>
              <input
                id="search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="찾으시는 기관명이나 사이트 이름을 검색해 보세요. (예: 감염병포털, 질병관리청)"
                className="w-full pl-11 pr-12 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 text-[15px] focus:outline-none focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300 shadow-sm"
                aria-label="사이트 검색"
              />
              {searchQuery && (
                <button
                  onClick={handleClearSearch}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors duration-200"
                  title="검색어 지우기"
                  aria-label="검색어 지우기"
                >
                  <X className="w-5 h-5 bg-slate-200 hover:bg-slate-300 text-slate-600 p-1 rounded-full transition-colors duration-200" />
                </button>
              )}
            </div>

            {/* Quick-Jump Section Anchor Tags */}
            {!cleanQuery && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
                <span className="text-slate-400 font-semibold mr-1">바로가기:</span>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => scrollToCategory(cat.id)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-600 font-semibold transition-all duration-200 cursor-pointer shadow-2xs border border-slate-200/40"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-12">
        {hasResults ? (
          <div className="space-y-16">
            {CATEGORIES.map((category) => {
              const sitesInCategory = groupedSites[category.id];
              if (sitesInCategory.length === 0) return null;

              return (
                <section
                  key={category.id}
                  id={`section-${category.id}`}
                  className="scroll-mt-6"
                >
                  {/* Category Header */}
                  <div className="border-b border-slate-150 pb-4 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div className="flex items-start gap-3">
                      {/* Stylized Category Icon Box */}
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${category.colorTheme.bgLight} ${category.colorTheme.text} shadow-2xs border border-slate-200/50`}>
                        {getCategoryIcon(category.id, 'w-5.5 h-5.5')}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                          {category.name}
                          <span className={`inline-flex items-center justify-center px-2 py-0.5 text-xs font-semibold rounded-full ${category.colorTheme.badgeBg} ${category.colorTheme.badgeText}`}>
                            {sitesInCategory.length}
                          </span>
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 mt-0.5 leading-relaxed font-normal">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Responsive Grid of Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {sitesInCategory.map((site) => (
                      <SiteCard
                        key={site.id}
                        site={site}
                        category={category}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          /* Search Empty State */
          <div className="flex flex-col items-center justify-center text-center py-20 px-4 bg-white rounded-3xl border border-slate-150 shadow-xs max-w-xl mx-auto my-8">
            <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 mb-5 shadow-2xs">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">검색 결과가 없어요</h3>
            <p className="text-sm text-slate-500 mt-2 max-w-sm leading-relaxed">
              &ldquo;<span className="text-blue-600 font-semibold">{searchQuery}</span>&rdquo;에 대한 검색 결과가 존재하지 않습니다.<br />
              철자가 정확한지 확인하시거나 다른 기관명으로 다시 검색해 보세요.
            </p>
            <button
              onClick={handleClearSearch}
              className="mt-6 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl shadow-md shadow-blue-100 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              전체 목록 보기
            </button>
          </div>
        )}
      </main>

      {/* Footer Area */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-850 py-12 mt-16 select-none">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center text-center space-y-6">
          <div className="flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-teal-400" />
            <span className="font-extrabold text-white text-base tracking-tight">감염병 관리 누리집</span>
          </div>

          <div className="max-w-md space-y-2">
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
              본 서비스는 학교 및 교육청 감염병 담당자들의 감염병 관리 편의를 위해 제작된 공익 링크 포털입니다.
            </p>
            <p className="text-xs text-slate-500">
              각 외부 웹사이트에서 제공되는 내용과 데이터의 저작권은 해당 질병관리청, 교육청, 예방접종도우미 등 공식 소속 기관에 귀속됩니다.
            </p>
          </div>

          <div className="text-[11px] text-slate-500 pt-2 font-mono">
            Developed for educational purposes by jeong mi ae
          </div>
        </div>
      </footer>
    </div>
  );
}
