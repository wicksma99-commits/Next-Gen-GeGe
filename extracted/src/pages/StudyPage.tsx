import { useState } from "react";
import TopBar from "@/components/layout/TopBar";
import { MOCK_OPPORTUNITIES, MOCK_EVENTS } from "@/constants/mockData";
import OpportunityCard from "@/components/features/OpportunityCard";
import EventCard from "@/components/features/EventCard";
import { ArrowLeft, Search } from "lucide-react";

export default function StudyPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("opportunities");

  const filteredOpportunities = MOCK_OPPORTUNITIES.filter(op =>
    op.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    op.institution.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredEvents = MOCK_EVENTS.filter(event =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="page-enter">
      <TopBar title="Study Resources / পড়াশোনার সরঞ্জাম" showSearch={false} />

      {/* Search Bar */}
      <div className="sticky top-[60px] z-10 bg-white border-b border-border px-4 py-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search opportunities or events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-500 focus-visible:border-transparent"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white border-b border-border">
        <button
          onClick={() => setActiveTab("opportunities")}
          className={`flex-1 py-3 px-4 text-center font-semibold text-sm transition-colors ${activeTab === "opportunities"
              ? "border-b-2 border-highlight-500 text-brand-900"
              : "text-muted-foreground hover:text-brand-900"
            }`}
        >
          Opportunities
        </button>
        <button
          onClick={() => setActiveTab("events")}
          className={`flex-1 py-3 px-4 text-center font-semibold text-sm transition-colors ${activeTab === "events"
              ? "border-b-2 border-highlight-500 text-brand-900"
              : "text-muted-foreground hover:text-brand-900"
            }`}
        >
          Events
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {activeTab === "opportunities" && (
          <>
            <h2 className="text-lg font-bold text-heading flex items-center gap-2">
              Opportunities ({filteredOpportunities.length})
            </h2>
            <div className="grid gap-3">
              {filteredOpportunities.map((opportunity) => (
                <OpportunityCard key={opportunity.id} opportunity={opportunity} />
              ))}
            </div>
          </>
        )}

        {activeTab === "events" && (
          <>
            <h2 className="text-lg font-bold text-heading flex items-center gap-2">
              Events ({filteredEvents.length})
            </h2>
            <div className="grid gap-3">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
