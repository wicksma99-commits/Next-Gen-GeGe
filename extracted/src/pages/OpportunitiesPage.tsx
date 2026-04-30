import { useState } from "react";
import TopBar from "@/components/layout/TopBar";
import OpportunityCard from "@/components/features/OpportunityCard";
import EventCard from "@/components/features/EventCard";
import { MOCK_OPPORTUNITIES, MOCK_EVENTS } from "@/constants/mockData";
import { useNavigate } from "react-router-dom";
import { Briefcase, Trophy, Users, Sparkles, ShieldCheck, DollarSign } from "lucide-react";

const OPP_TABS = [
  { id: "jobs", label: "Jobs & Internships", labelbn: "চাকরি ও ইন্টার্নশিপ" },
  { id: "events", label: "Events", labelbn: "ইভেন্ট" },
  { id: "competitions", label: "Competitions", labelbn: "প্রতিযোগিতা" },
];

const FILTER_TYPES = ["All", "Internship", "Part-time", "Campus Rep", "Volunteer", "Competition"];

export default function OpportunitiesPage() {
  const [activeTab, setActiveTab] = useState("jobs");
  const [activeFilter, setActiveFilter] = useState("All");
  const navigate = useNavigate();

  const competitions = MOCK_OPPORTUNITIES.filter((o) => o.type === "competition");
  const jobs = MOCK_OPPORTUNITIES.filter((o) => o.type !== "competition");

  return (
    <div className="page-enter">
      <TopBar title="Opportunities / সুযোগ" />

      {/* Banner */}
      <div className="gradient-card mx-4 mt-4 rounded-2xl p-4 text-white mb-4 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-highlight-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-brand-400/30 rounded-full blur-3xl" />
        
        <div className="flex items-start justify-between relative">
          <div>
            <p className="text-brand-200 text-xs font-medium mb-1">Your next big step / তোমার পরবর্তী পদক্ষেপ</p>
            <h2 className="text-xl font-extrabold leading-tight">Find Your Opportunity</h2>
            <p className="text-sm text-brand-100 mt-1">Jobs, internships, competitions & more</p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
            <Briefcase size={32} className="text-brand-300" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4 relative">
          {[
            { val: "480+", label: "Open Positions" },
            { val: "120+", label: "Competitions" },
            { val: "98%", label: "Verified" },
          ].map((stat) => (
            <div key={stat.label} className="glass-brand rounded-xl p-2 text-center">
              <div className="font-extrabold text-lg text-highlight-500">{stat.val}</div>
              <div className="text-brand-200 text-[10px]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 mt-4 grid gap-3 grid-cols-2 sm:grid-cols-4">
        <div className="gege-card p-4 flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-highlight-500/10 text-highlight-500 grid place-items-center">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-heading">Verified Opportunities</p>
            <p className="text-xs text-muted-foreground mt-1">Trusted roles from employers and organizers.</p>
          </div>
        </div>
        <div className="gege-card p-4 flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-brand-900/10 text-brand-900 grid place-items-center">
            <Sparkles size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-heading">Skill Growth</p>
            <p className="text-xs text-muted-foreground mt-1">Find opportunities that boost your resume and experience.</p>
          </div>
        </div>
        <div className="gege-card p-4 flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-cyan-600/10 text-cyan-600 grid place-items-center">
            <Users size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-heading">Student Network</p>
            <p className="text-xs text-muted-foreground mt-1">Join events and opportunities popular with students.</p>
          </div>
        </div>
        <div className="gege-card p-4 flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-500 grid place-items-center">
            <DollarSign size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-heading">Earnings Potential</p>
            <p className="text-xs text-muted-foreground mt-1">Turn your skills into real income opportunities.</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-14 z-30 bg-white border-b border-border px-4">
        <div className="flex gap-1 overflow-x-auto scrollbar-none">
          {OPP_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-highlight-500 text-brand-900"
                  : "border-transparent text-muted-foreground hover:text-heading"
              }`}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] font-bengali block text-inherit opacity-70 leading-tight">{tab.labelbn}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4 mobile-safe-bottom">
        {activeTab === "jobs" && (
          <>
            {/* Filter chips */}
            <div className="flex gap-2 overflow-x-auto scrollbar-none">
              {FILTER_TYPES.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activeFilter === f ? "bg-brand-900 text-white" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {jobs.map((opp) => (
                <OpportunityCard key={opp.id} opp={opp} />
              ))}
            </div>

            <button className="w-full py-3 text-sm font-semibold text-brand-900 border border-brand-900/30 rounded-xl hover:bg-brand-900/5 transition-colors">
              Load More / আরও দেখুন
            </button>
          </>
        )}

        {activeTab === "events" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {MOCK_EVENTS.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}

        {activeTab === "competitions" && (
          <>
            <div className="flex items-center gap-2 mb-2">
              <Trophy size={16} className="text-highlight-500" />
              <h2 className="section-title">Competitions / প্রতিযোগিতা</h2>
            </div>
            <div className="space-y-3">
              {competitions.map((opp) => (
                <OpportunityCard key={opp.id} opp={opp} />
              ))}
            </div>

            {/* Team Formation CTA */}
            <div className="gege-card p-4 text-center bg-gradient-to-br from-violet-600/5 to-brand-900/5">
              <Users size={32} className="mx-auto text-violet-600 mb-2" />
              <h3 className="font-bold text-heading">Looking for Teammates?</h3>
              <p className="text-xs text-muted-foreground mt-1 mb-3">Post in your circle or create a team-finding post</p>
              <button className="gege-btn-primary text-sm">Find Teammates / দলীয় সদস্য খুঁজুন</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
