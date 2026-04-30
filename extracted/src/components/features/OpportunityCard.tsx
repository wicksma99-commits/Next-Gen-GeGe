import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Bookmark, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import type { Opportunity } from "@/types";
import { cn } from "@/lib/utils";
import { OPPORTUNITY_TYPE_LABELS } from "@/constants/mockData";
import { useNavigate } from "react-router-dom";

interface OpportunityCardProps {
  opp: Opportunity;
}

const TYPE_COLORS: Record<string, string> = {
  internship: "bg-brand-900/10 text-brand-900 dark:bg-brand-900/30 dark:text-brand-200",
  part_time: "bg-success-600/10 text-success-600 dark:bg-success-900/30 dark:text-success-300",
  campus_rep: "bg-highlight-500/10 text-highlight-500 dark:bg-highlight-900/30 dark:text-highlight-300",
  volunteer: "bg-violet-600/10 text-violet-600 dark:bg-violet-900/30 dark:text-violet-300",
  competition: "bg-danger-600/10 text-danger-600 dark:bg-danger-900/30 dark:text-danger-300",
};

export default function OpportunityCard({ opp }: OpportunityCardProps) {
const [saved, setSaved] = useState(opp.saved);

  useEffect(() => {
    const savedKey = `saved_opp_${opp.id}`;
    const stored = localStorage.getItem(savedKey);
    if (stored !== null) {
      setSaved(JSON.parse(stored));
    }
  }, [opp.id]);

  useEffect(() => {
    localStorage.setItem(`saved_opp_${opp.id}`, JSON.stringify(saved));
  }, [saved, opp.id]);

  const navigate = useNavigate();

  return (
    <div className="gege-card-hover p-4">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-1">
            <span className={cn("text-xs font-semibold px-2.5 py-0.5 rounded-full", TYPE_COLORS[opp.type])}>
              {OPPORTUNITY_TYPE_LABELS[opp.type]}
            </span>
            {opp.verified && (
              <span
                className="flex items-center gap-0.5 text-xs text-success-600 dark:text-success-300 font-medium"
                title="This opportunity has been verified by our team."
              >
                <CheckCircle2 size={11} />
                Verified
              </span>
            )}
          </div>
          <h3 className="font-bold text-heading dark:text-brand-50">{opp.title}</h3>
          <p className="text-sm text-muted-foreground dark:text-muted-foreground mt-0.5">{opp.company}</p>
        </div>
        <button
          onClick={() => setSaved(!saved)}
          className={cn(
            "p-2 rounded-xl transition-all min-h-[36px] min-w-[36px] flex items-center justify-center flex-shrink-0",
            saved 
              ? "text-brand-900 bg-brand-900/10 dark:text-brand-200 dark:bg-brand-900/30" 
              : "text-muted-foreground hover:bg-muted dark:hover:bg-brand-900/20"
          )}
        >
          <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground dark:text-muted-foreground mb-3">
        <span className="flex items-center gap-1">
          <MapPin size={12} />
          {opp.location}
        </span>
        <span className="flex items-center gap-1">
          <Calendar size={12} className="text-danger-600 dark:text-danger-400" />
          <span className="text-danger-600 dark:text-danger-400 font-medium">Due: {opp.deadline}</span>
        </span>
      </div>

      <button onClick={() => navigate(`/opportunities/${opp.id}`)} className="btn-primary w-full">View Details</button>
    </div>
  );
}
