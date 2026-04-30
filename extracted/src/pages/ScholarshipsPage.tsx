import { useState, useMemo, useCallback, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Search, Users, Calendar, Award, DollarSign, Skeleton, Zap, Star, Globe, Bell } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import ScholarshipCard from "@/components/features/ScholarshipCard";
import { MOCK_SCHOLARSHIPS } from "@/constants/mockData";
import scholarshipImg from "@/assets/scholarship.jpg";

function debounce<T extends (...args: unknown[]) => unknown>(func: T, delay: number) {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  return (...args: Parameters<T>) => {
    if (timeoutId) clearTimeout(timeoutId);
    // call with any cast because runtime invocation is safe here
    timeoutId = setTimeout(() => (func as unknown as (...a: Parameters<T>) => void)(...args), delay);
  };
}


const LEVEL_FILTERS = [
  { id: "all", label: "All Levels" },
  { id: "school", label: "School / স্কুল" },
  { id: "college", label: "College / কলেজ" },
  { id: "university", label: "University / বিশ্ববিদ্যালয়" },
];

const COUNTRY_FILTERS = [
  { id: "all", label: "All" },
  { id: "bangladesh", label: "🇧🇩 Bangladesh" },
  { id: "abroad", label: "✈️ Abroad" },
];

export default function ScholarshipsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");

  const debouncedSearch = useMemo(
    () => debounce((term: string) => setSearchTerm(term), 300),
    [setSearchTerm]
  );

  const filtered = useMemo(() => {
    return MOCK_SCHOLARSHIPS.filter((s) => {
      const matchLevel = levelFilter === "all" || s.level === levelFilter;
      const matchCountry = countryFilter === "all" || s.country === countryFilter || s.country === "both";
      const matchSearch = searchTerm === "" || 
        s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.provider.toLowerCase().includes(searchTerm.toLowerCase());
      return matchLevel && matchCountry && matchSearch;
    });
  }, [levelFilter, countryFilter, searchTerm]);

  return (
    <div className="page-enter">
      <TopBar title="Scholarships / বৃত্তি" />

  {/* Hero - Unified brand gradient */}
  <section className="relative overflow-hidden h-44 mb-6">
    <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-800 to-highlight-900/80" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-highlight-500/20 via-transparent to-brand-500/10 animate-pulse" />
    <img 
      src={scholarshipImg} 
      alt="" 
      className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40" 
    />
    {/* Decorative elements */}
    <div className="absolute -top-12 -right-12 w-40 h-40 bg-highlight-500/30 rounded-full blur-3xl" />
    <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-brand-400/40 rounded-full blur-3xl" />
    
    <div className="relative z-10 flex flex-col h-full items-start justify-end p-6">
      <div className="flex items-center gap-2 mb-2 animate-in slide-in-up-50">
        <div className="w-5 h-5 bg-highlight-400 rounded-full flex items-center justify-center shadow-lg">
          <Award size={12} className="text-white drop-shadow-sm" />
        </div>
        <span className="text-highlight-300 text-sm font-bold bg-highlight-500/20 px-3 py-1 rounded-full backdrop-blur-sm border border-highlight-400/50">
          Scholarship Hub / বৃত্তি হাব
        </span>
      </div>
      <h1 className="text-2xl md:text-3xl font-black text-white/95 leading-tight drop-shadow-2xl mb-1">
        Fund Your Future
      </h1>
      <p className="text-brand-100/90 text-base font-medium bg-black/20 px-3 py-1 rounded-lg backdrop-blur-sm">
        200+ scholarships • আপনার বৃত্তি খুঁজুন
      </p>
    </div>
    {/* Animated shine */}
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shine" />
  </section>

      {/* Highlights */}
      <div className="px-4 mt-4">
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Zap, title: "Easy Apply", desc: "One-click applications" },
            { icon: Star, title: "Merit Rewards", desc: "Get recognized for excellence" },
            { icon: DollarSign, title: "Financial Freedom", desc: "Focus on studies, not costs" },
            { icon: Globe, title: "Global Opportunities", desc: "Study abroad possibilities" },
          ].map((benefit) => (
            <div key={benefit.title} className="gege-card p-3 text-center">
              <benefit.icon size={20} className="mx-auto mb-2 text-highlight-500" />
              <div className="font-semibold text-sm text-heading">{benefit.title}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{benefit.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Alert Banner */}
      <div className="mx-4 mt-4 bg-highlight-500/10 rounded-xl p-3 flex items-center gap-3">
        <Bell size={16} className="text-highlight-500 flex-shrink-0" />
        <p className="text-sm text-highlight-700 font-medium">
          3 deadlines coming this week! / এই সপ্তাহে ৩টি ডেডলাইন!
        </p>
        <button className="ml-auto text-xs font-bold text-highlight-500 flex-shrink-0">Set Alert</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 px-4 mt-4">
        {[
          { val: "200+", label: "Scholarships", labelbn: "বৃত্তি" },
          { val: "BDT 50Cr+", label: "Total Value", labelbn: "মোট মূল্য" },
          { val: "12K+", label: "Students Helped", labelbn: "সাহায্যপ্রাপ্ত" },
        ].map((s) => (
          <div key={s.label} className="gege-card p-3 text-center">
            <div className="text-lg font-extrabold text-highlight-500 leading-tight">{s.val}</div>
            <div className="text-xs font-medium text-muted-foreground">{s.label}</div>
            <div className="text-[10px] font-bengali text-muted-foreground/60">{s.labelbn}</div>
          </div>
        ))}
      </div>

  {/* Search & Filters - Debounced */}
  <div className="px-4 py-6 space-y-4 mb-6 bg-gradient-to-b from-background to-muted/20 rounded-3xl backdrop-blur-sm border border-border/30 -mt-6">
    {/* Search */}
    <div className="relative">
      <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/70" />
      <input
        type="text"
        placeholder="Search scholarships by title, provider..."
        value={searchTerm}
        onChange={debouncedSearch}
        className="w-full pl-12 pr-4 py-4 bg-background/60 rounded-2xl border border-border/50 backdrop-blur-sm text-lg font-semibold placeholder:text-muted-foreground/80 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-transparent transition-all shadow-xl hover:shadow-2xl"
      />
    </div>

    {/* Filter Pills */}
    <div className="flex gap-2.5 overflow-x-auto pb-1 -mb-1 scrollbar-none">
      {LEVEL_FILTERS.map((f) => (
        <button
          key={f.id}
          onClick={() => setLevelFilter(f.id)}
          className={cn(
            "flex-shrink-0 group relative px-5 py-2.5 rounded-2xl text-sm font-bold transition-all duration-200 backdrop-blur-sm border-2 shadow-lg hover:shadow-xl active:scale-[0.97]",
            levelFilter === f.id 
              ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white border-brand-400 shadow-brand-lg hover:from-brand-600 hover:to-brand-700 hover:shadow-brand-lg" 
              : "bg-background/80 hover:bg-accent text-foreground border-border/50 hover:border-brand-500/50 hover:text-brand-600"
          )}
          aria-pressed={levelFilter === f.id}
        >
          <span className="relative z-10">{f.label}</span>
          {levelFilter === f.id && (
            <div className="absolute inset-0 bg-white/20 rounded-2xl backdrop-blur-sm animate-pulse -z-10" />
          )}
        </button>
      ))}
    </div>
    <div className="flex gap-2.5 overflow-x-auto pb-1 -mb-3 scrollbar-none">
      {COUNTRY_FILTERS.map((f) => (
        <button
          key={f.id}
          onClick={() => setCountryFilter(f.id)}
          className={cn(
            "flex-shrink-0 group relative px-5 py-2.5 rounded-2xl text-sm font-bold transition-all duration-200 backdrop-blur-sm border-2 shadow-lg hover:shadow-xl active:scale-[0.97] flex items-center gap-1.5",
            countryFilter === f.id 
              ? "bg-gradient-to-r from-highlight-500 to-highlight-600 text-white border-highlight-400 shadow-orange-lg hover:from-highlight-600 hover:to-highlight-700 hover:shadow-orange-lg" 
              : "bg-background/80 hover:bg-accent text-foreground border-border/50 hover:border-highlight-500/50 hover:text-highlight-600"
          )}
          aria-pressed={countryFilter === f.id}
        >
          <span className="">{f.label}</span>
          {countryFilter === f.id && (
            <div className="absolute inset-0 bg-white/20 rounded-2xl backdrop-blur-sm animate-pulse -z-10" />
          )}
        </button>
      ))}
    </div>
    <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium pt-2 border-t border-border/30">
      <span>Clear all filters</span>
      <button onClick={() => {setLevelFilter("all"); setCountryFilter("all"); setSearchTerm("");}} className="text-brand-500 hover:text-brand-600 font-semibold ml-auto px-3 py-1.5 rounded-xl hover:bg-brand-500/10 transition-all">
        Reset
      </button>
    </div>
  </div>

      {/* Scholarship List */}
      <div className="p-4 space-y-4 mobile-safe-bottom">
        <p className="text-xs text-muted-foreground">{filtered.length} scholarships found</p>
        {filtered.map((s) => (
          <ScholarshipCard key={s.id} scholarship={s} />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">🎓</div>
            <p className="text-muted-foreground">No scholarships match your filter</p>
          </div>
        )}
      </div>
    </div>
  );
}
