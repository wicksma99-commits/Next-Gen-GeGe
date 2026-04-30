import { useState } from "react";
import TopBar from "@/components/layout/TopBar";
import CircleCard from "@/components/features/CircleCard";
import { MOCK_CIRCLES, CIRCLE_TYPE_COLORS } from "@/constants/mockData";
import { Search, Plus } from "lucide-react";
import { useUser } from "@/contexts/UserContext";

const CIRCLE_TYPES = [
  { id: "all", label: "All", labelbn: "সব" },
  { id: "institution", label: "Institution", labelbn: "প্রতিষ্ঠান" },
  { id: "department", label: "Department", labelbn: "বিভাগ" },
  { id: "batch", label: "Batch", labelbn: "ব্যাচ" },
  { id: "district", label: "District", labelbn: "জেলা" },
  { id: "exam", label: "Exam Prep", labelbn: "পরীক্ষা" },
  { id: "interest", label: "Interest", labelbn: "আগ্রহ" },
  { id: "club", label: "Club", labelbn: "ক্লাব" },
];

export default function CirclesPage() {
  const [activeType, setActiveType] = useState("all");
  const [search, setSearch] = useState("");
  const { joinedCircles } = useUser();

  const filtered = MOCK_CIRCLES.filter((c) => {
    const matchType = activeType === "all" || c.type === activeType;
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const suggestedCircles = MOCK_CIRCLES.filter((c) => !joinedCircles.some(jc => jc.id === c.id));

  return (
    <div className="page-enter">
      <TopBar title="Circles / সার্কেল" showSearch={false} />

      {/* Search */}
      <div className="px-4 py-3 bg-white border-b border-border">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search circles / সার্কেল খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-muted rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-900/30 focus:bg-background transition-all"
          />
        </div>
      </div>

      {/* Type Filter */}
      <div className="bg-white border-b border-border px-4 py-3">
        <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
          {CIRCLE_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeType === type.id
                  ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-brand-lg"
                  : "bg-muted text-muted-foreground hover:bg-brand-100 hover:text-brand-900"
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-6 mobile-safe-bottom">
        {!search && activeType === "all" && (
          <>
            {/* Joined Circles */}
            {joinedCircles.length > 0 && (
              <section>
                <h2 className="section-title mb-3">My Circles / আমার সার্কেল</h2>
                <div className="space-y-2">
                  {joinedCircles.map((circle) => (
                    <CircleCard key={circle.id} circle={circle} variant="compact" />
                  ))}
                </div>
              </section>
            )}

            {/* Suggested */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="section-title">Discover Circles / সার্কেল আবিষ্কার করুন</h2>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {suggestedCircles.map((circle) => (
                  <CircleCard key={circle.id} circle={circle} />
                ))}
              </div>
            </section>
          </>
        )}

        {(search || activeType !== "all") && (
          <section>
            <p className="text-xs text-muted-foreground mb-3">
              {filtered.length} circles found / {filtered.length}টি সার্কেল পাওয়া গেছে
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filtered.map((circle) => (
                <CircleCard key={circle.id} circle={circle} />
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-12">
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-muted-foreground font-medium">No circles found</p>
                <p className="text-sm text-muted-foreground mt-1">Try a different search or filter</p>
              </div>
            )}
          </section>
        )}

        {/* Create Circle CTA */}
        <div className="gege-card p-5 text-center bg-gradient-to-br from-highlight-500/5 to-brand-900/5">
          <div className="text-3xl mb-2">✨</div>
          <h3 className="font-bold text-heading mb-1">Start Your Own Circle</h3>
          <p className="text-xs text-muted-foreground mb-3">Create a community for your department, club, or interest</p>
          <button className="gege-btn-orange text-sm">
            <Plus size={16} className="mr-2" />
            Create Circle / সার্কেল তৈরি করুন
          </button>
        </div>
      </div>
    </div>
  );
}
