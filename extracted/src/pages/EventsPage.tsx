import TopBar from "@/components/layout/TopBar";
import EventCard from "@/components/features/EventCard";
import { MOCK_EVENTS } from "@/constants/mockData";
import { Calendar } from "lucide-react";
import { useState } from "react";

const EVENT_TYPES = [
  { id: "all", label: "All Events" },
  { id: "webinar", label: "Webinars" },
  { id: "workshop", label: "Workshops" },
  { id: "competition", label: "Competitions" },
  { id: "campus", label: "Campus" },
  { id: "club", label: "Club" },
];

export default function EventsPage() {
  const [activeType, setActiveType] = useState("all");

  const filtered = MOCK_EVENTS.filter(
    (e) => activeType === "all" || e.type === activeType
  );

  const upcoming = filtered.filter((e) => !e.registered_user);
  const registered = filtered.filter((e) => e.registered_user);

  return (
    <div className="page-enter">
      <TopBar title="Events / ইভেন্ট" />

      {/* Hero */}
      <div className="gradient-card mx-4 mt-4 rounded-2xl p-4 text-white mb-0 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-highlight-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-brand-400/30 rounded-full blur-2xl" />
        
        <div className="flex items-center gap-2 mb-1 relative">
          <Calendar size={16} className="text-highlight-500" />
          <span className="text-highlight-500 text-xs font-bold">UPCOMING THIS MONTH</span>
        </div>
        <h2 className="text-xl font-extrabold relative">Events & Workshops</h2>
        <p className="text-brand-100 text-sm mt-0.5 relative">Webinars, competitions, campus events & more</p>
        <div className="grid grid-cols-3 gap-2 mt-3 relative">
          {[
            { val: "48", label: "This Month" },
            { val: "12", label: "Online" },
            { val: "36", label: "In-person" },
          ].map((s) => (
            <div key={s.label} className="glass-brand rounded-xl p-2 text-center">
              <div className="font-extrabold text-lg text-highlight-500">{s.val}</div>
              <div className="text-brand-200 text-[10px]">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Type Filter */}
      <div className="sticky top-14 z-30 bg-white border-b border-border px-4 pt-4 pb-2">
        <div className="flex gap-2 overflow-x-auto scrollbar-none">
          {EVENT_TYPES.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveType(t.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeType === t.id ? "bg-brand-900 text-white" : "bg-muted text-muted-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-6 mobile-safe-bottom">
        {registered.length > 0 && (
          <section>
            <h2 className="section-title mb-3">
              ✓ You're Registered / নিবন্ধিত
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {registered.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="section-title mb-3">Upcoming Events / আসন্ন ইভেন্ট</h2>
          {upcoming.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {upcoming.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="gege-card p-8 text-center">
              <div className="text-5xl mb-4">📅</div>
              <h3 className="font-bold text-heading text-lg mb-2">No upcoming events</h3>
              <p className="text-sm text-muted-foreground mb-4">Be the first to create an event for your community!</p>
              <button className="gege-btn-accent text-sm">
                Create Event / ইভেন্ট তৈরি করুন
              </button>
            </div>
          )}
        </section>

        {/* Host Event CTA */}
        <div className="gege-card p-5 text-center">
          <div className="text-3xl mb-2">🎙️</div>
          <h3 className="font-bold text-heading">Host an Event</h3>
          <p className="text-xs text-muted-foreground mt-1 mb-3">Organize a webinar, workshop, or campus event for your circle</p>
          <button className="gege-btn-orange text-sm">
            Create Event / ইভেন্ট তৈরি করুন
          </button>
        </div>
      </div>
    </div>
  );
}
