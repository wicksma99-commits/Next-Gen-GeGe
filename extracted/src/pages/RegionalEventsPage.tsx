import { useState } from "react";
import { Calendar, MapPin, Users, Clock, ExternalLink, Filter, Mic, BookOpen, Handshake } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import { MOCK_REGIONAL_EVENTS } from "@/constants/mockData";

const EVENT_TYPES = [
  { id: "all", label: "All Events", icon: Calendar },
  { id: "meetup", label: "Meetups", icon: Handshake },
  { id: "workshop", label: "Workshops", icon: BookOpen },
  { id: "networking", label: "Networking", icon: Users },
  { id: "study_session", label: "Study Sessions", icon: BookOpen },
];

export default function RegionalEventsPage() {
  const [activeType, setActiveType] = useState("all");

  const filteredEvents = activeType === "all"
    ? MOCK_REGIONAL_EVENTS
    : MOCK_REGIONAL_EVENTS.filter(event => event.type === activeType);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const isUpcoming = (dateStr: string) => {
    return new Date(dateStr) > new Date();
  };

  return (
    <div className="page-enter">
      <TopBar title="Regional Events / আঞ্চলিক ইভেন্ট" />

      {/* Hero Section */}
      <div className="relative overflow-hidden h-32">
        <div className="absolute inset-0 bg-gradient-to-r from-danger-600 to-danger-500" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex items-center px-4">
          <div>
            <h1 className="text-white font-extrabold text-xl">Events Near You</h1>
            <p className="text-red-100 text-xs">Discover and join regional student events</p>
          </div>
        </div>
      </div>

      {/* Type Filter */}
      <div className="px-4 py-4 border-b border-border">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {EVENT_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${activeType === type.id
                  ? "bg-danger-600 text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
            >
              <type.icon size={16} />
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Events List */}
      <div className="p-4">
        <div className="space-y-4">
          {filteredEvents.map((event) => (
            <div key={event.id} className="gege-card p-4">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-heading text-lg">{event.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${isUpcoming(event.date) ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                      {isUpcoming(event.date) ? 'Upcoming' : 'Past'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Organized by {event.organizer}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm">
                    <Users size={16} className="text-muted-foreground" />
                    <span className="font-medium">
                      {event.attendees}{event.maxAttendees ? `/${event.maxAttendees}` : ''}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">attendees</div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4">
                {event.description}
              </p>

              {/* Details */}
              <div className="grid grid-cols-1 gap-3 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar size={16} className="text-muted-foreground" />
                  <span>{formatDate(event.date)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock size={16} className="text-muted-foreground" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin size={16} className="text-muted-foreground" />
                  <span>{event.location}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {event.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-red-50 text-red-700 px-2 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 gege-btn-primary text-sm py-2">
                  {isUpcoming(event.date) ? 'Register' : 'View Details'}
                </button>
                <button className="px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors">
                  Share Event
                </button>
                <button className="px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors">
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Create Event */}
        <div className="mt-6">
          <button className="w-full gege-btn-primary py-3 flex items-center justify-center gap-2">
            <Calendar size={18} />
            Organize Event
          </button>
        </div>

        {/* Event Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="gege-card p-4 text-center">
            <Calendar size={24} className="text-danger-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">{MOCK_REGIONAL_EVENTS.length}</div>
            <div className="text-xs text-muted-foreground">Events</div>
          </div>
          <div className="gege-card p-4 text-center">
            <Users size={24} className="text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">
              {MOCK_REGIONAL_EVENTS.reduce((sum, e) => sum + e.attendees, 0)}
            </div>
            <div className="text-xs text-muted-foreground">Attendees</div>
          </div>
          <div className="gege-card p-4 text-center">
            <MapPin size={24} className="text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">
              {new Set(MOCK_REGIONAL_EVENTS.map(e => e.region)).size}
            </div>
            <div className="text-xs text-muted-foreground">Regions</div>
          </div>
        </div>
      </div>
    </div>
  );
}