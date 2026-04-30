import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Bookmark, Calendar, Users, ExternalLink } from "lucide-react";
import type { Scholarship } from "@/types";
import { cn, formatNumber } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

interface ScholarshipCardProps {
  scholarship: Scholarship;
}

const LEVEL_COLORS: Record<string, string> = {
  school: "bg-success-600/10 text-success-600",
  college: "bg-violet-600/10 text-violet-600",
  university: "bg-brand-900/10 text-brand-900",
  all: "bg-highlight-500/10 text-highlight-500",
};

const COUNTRY_BADGES: Record<string, string> = {
  bangladesh: "🇧🇩 Bangladesh",
  abroad: "✈️ Abroad",
  both: "🌏 BD + Abroad",
};

export default function ScholarshipCard({ scholarship }: ScholarshipCardProps) {
  const [saved, setSaved] = useState(scholarship.saved);
  const navigate = useNavigate();

  useEffect(() => {
    const savedKey = `saved_sch_${scholarship.id}`;
    const stored = localStorage.getItem(savedKey);
    if (stored !== null) setSaved(JSON.parse(stored));
  }, [scholarship.id]);

  useEffect(() => {
    localStorage.setItem(`saved_sch_${scholarship.id}`, JSON.stringify(saved));
    if (saved) toast.success("Scholarship saved!", { duration: 2000 });
  }, [saved, scholarship.id]);

  const toggleSaved = () => {
    const newSaved = !saved;
    setSaved(newSaved);
    toast[newSaved ? "success" : "default"](
      newSaved ? `Saved ${scholarship.title.slice(0, 30)}...` : "Removed from saved",
      { duration: 2500 }
    );
  };

  return (
    <article 
      className="group/card relative overflow-hidden rounded-2xl p-5 border border-border/50 hover:shadow-card-lg hover:border-brand-500/50 focus-within:ring-2 focus-within:ring-brand-500/50 focus-within:ring-offset-2 focus-within:ring-offset-background transition-all duration-300 hover:-translate-y-1 active:scale-[0.99] bg-gradient-to-br from-background hover:to-brand-50/30" 
      role="article" 
      tabIndex={0}
      aria-labelledby="sch-title"
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-highlight-500/0 via-highlight-400/5 to-brand-500/5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="relative z-10 flex items-start justify-between gap-3 mb-4">
        <div className="flex-1 min-w-0">
          {/* Level & Country badges */}
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span 
              className={cn(
                "text-xs font-bold px-3 py-1.5 rounded-full shadow-sm ring-1 ring-current/20 backdrop-blur-sm animate-in slide-in-up-100",
                LEVEL_COLORS[scholarship.level]
              )}
              aria-label={`${scholarship.level} level scholarship`}
            >
              {scholarship.level.toUpperCase()}
            </span>
            <span className="text-xs bg-accent/80 text-accent-foreground px-2.5 py-1 rounded-full shadow-sm font-medium">
              {COUNTRY_BADGES[scholarship.country]}
            </span>
          </div>
          
          {/* Title */}
          <h3 id="sch-title" className="font-black text-lg leading-tight text-heading group-hover/card:text-brand-900 mb-1 line-clamp-2">
            {scholarship.title}
          </h3>
          <p className="text-xs font-bengali text-muted-foreground leading-tight mb-3">{scholarship.titlebn}</p>
        </div>
        
        {/* Save button */}
        <button
          onClick={toggleSaved}
          className={cn(
            "relative p-2.5 rounded-2xl transition-all duration-200 flex items-center justify-center flex-shrink-0 shadow-md hover:shadow-card-hover active:scale-[0.95] focus-visible:ring-2 focus-visible:ring-brand-500 backdrop-blur-sm min-h-[44px] min-w-[44px]",
            saved 
              ? "bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-brand-lg hover:shadow-brand-lg hover:from-brand-600 hover:to-brand-700 ring-2 ring-brand-400/50" 
              : "bg-background/80 hover:bg-accent text-muted-foreground hover:text-brand-600 ring-border/50 group-hover/card:ring-brand-500/30"
          )}
          aria-pressed={saved}
          aria-label={saved ? "Remove saved scholarship" : "Save scholarship"}
        >
          <Bookmark 
            size={18} 
            fill={saved ? "white" : "none"} 
            className={cn(saved ? "drop-shadow-sm" : "group-hover/card:scale-110")} 
          />
          {saved && (
            <div className="absolute -inset-1 bg-highlight-400/30 rounded-2xl animate-ping opacity-75 blur-sm" />
          )}
        </button>
      </div>

      {/* Amount highlight */}
      <div className="flex items-baseline gap-1.5 mb-3">
        <span className="text-3xl font-black bg-gradient-to-r from-highlight-500 to-highlight-600 bg-clip-text text-transparent drop-shadow-lg">
          {scholarship.amount}
        </span>
        <span className="text-2xl font-black bg-gradient-to-r from-highlight-400 to-warning-500 bg-clip-text text-transparent">
          +
        </span>
      </div>

      {/* Provider & Description */}
      <p className="text-sm font-semibold text-foreground/90 mb-1">by <span className="text-highlight-500 font-bold">{scholarship.provider}</span></p>
      <p className="text-sm text-foreground/80 leading-relaxed mb-4 line-clamp-2">{scholarship.description}</p>

      {/* Stats */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
          <span className="flex items-center gap-1.5">
            <Calendar size={14} className="text-danger-500 shrink-0" />
            <span className="font-bold text-danger-500 bg-danger-500/10 px-2 py-1 rounded-full">
              Due: {scholarship.deadline}
            </span>
          </span>
          <span className="flex items-center gap-1">
            <Users size={14} />
            <span>{formatNumber(scholarship.applicants)}+ applying</span>
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button 
          onClick={() => navigate(`/scholarships/${scholarship.id}`)} 
          className="flex-1 group/btn bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white font-bold py-3 px-6 rounded-2xl shadow-lg hover:shadow-brand-lg active:shadow-brand active:scale-[0.97] transition-all duration-200 focus-visible:ring-4 focus-visible:ring-brand-500/50 ring-offset-2 ring-offset-background"
          aria-label="View scholarship details"
        >
          <span className="relative z-10">View Details / বিস্তারিত</span>
          <div className="absolute inset-0 bg-highlight-400/20 opacity-0 group-hover/btn:opacity-100 transition-opacity rounded-2xl blur-sm" />
        </button>
        <button 
          onClick={() => window.open(scholarship.applyUrl || 'https://scholarships.gege.com/apply', '_blank')} 
          className="group p-3 rounded-2xl hover:shadow-card-lg hover:bg-accent/80 active:scale-[0.95] transition-all duration-200 flex items-center justify-center bg-muted/80 backdrop-blur-sm border border-border/50 hover:border-accent focus-visible:ring-2 focus-visible:ring-accent ring-offset-2 min-h-[44px]"
          rel="noopener noreferrer"
          aria-label="Apply now"
        >
          <ExternalLink size={18} className="text-muted-foreground group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </article>
  );
}
