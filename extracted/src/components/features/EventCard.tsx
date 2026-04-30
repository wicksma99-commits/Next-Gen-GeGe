import { useState } from "react";
import { Calendar, MapPin, Users, Wifi, CheckCircle2 } from "lucide-react";
import type { Event } from "@/types";
import { cn, formatNumber } from "@/lib/utils";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const [registered, setRegistered] = useState(event.registered_user);

  // coverColor in data is now a token key (e.g. 'brand', 'accent', 'violet-600') or fallback hex string
  const coverToken = event.coverColor;
  const coverSolid = coverToken && !coverToken.startsWith('#') ? `rgb(var(--c-${coverToken}-rgb) / 1)` : (coverToken || '#ccc');
  const coverSoft = coverToken && !coverToken.startsWith('#') ? `rgb(var(--c-${coverToken}-rgb) / .12)` : (coverToken ? coverToken + '20' : '#f3f4f6');
  const coverText = coverToken && !coverToken.startsWith('#') ? `rgb(var(--c-${coverToken}-rgb) / 1)` : (coverToken || '#000');

  const handleRegister = () => {
    setRegistered(true);
    // Add logic to handle registration
  };

  const modeIcon = event.mode === "online" ? <Wifi size={12} /> : <MapPin size={12} />;
  const modeLabel = event.mode === "online" ? "Online" : event.mode === "offline" ? "In-person" : "Hybrid";

  return (
    <div className="gege-card-hover overflow-hidden">
      <div
        className="h-2 w-full"
        style={{ backgroundColor: coverSolid }}
      />
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full capitalize"
            style={{ backgroundColor: coverSoft, color: coverText }}
          >
            {event.type || "Event"}
          </span>
          <span className={cn(
            "flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full",
            event.mode === "online"
              ? "bg-success-600/10 text-success-600 dark:bg-success-900/30 dark:text-success-300"
              : "bg-highlight-500/10 text-highlight-500 dark:bg-highlight-900/30 dark:text-highlight-300"
          )}>
            {modeIcon}
            {modeLabel}
          </span>
        </div>

        <h3 className="font-bold text-heading dark:text-brand-50 leading-snug mb-1">{event.title || "Untitled Event"}</h3>
        <p className="text-xs text-muted-foreground dark:text-muted-foreground mb-3">by {event.organizer || "Unknown Organizer"}</p>

        <div className="space-y-1.5 mb-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground dark:text-muted-foreground">
            <Calendar size={13} className="text-brand-900 dark:text-brand-300" />
            <span className="font-medium">{event.date || "TBD"} at {event.time || "TBD"}</span>
          </div>
          {event.location && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground dark:text-muted-foreground">
              <MapPin size={13} className="text-highlight-500 dark:text-highlight-400" />
              <span>{event.location}</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-xs text-muted-foreground dark:text-muted-foreground">
            <Users size={13} />
            <span>
              {formatNumber(event.registered)} registered
              {event.capacity && <span className="text-muted-foreground dark:text-muted-foreground"> / {formatNumber(event.capacity)} spots</span>}
            </span>
          </div>
        </div>

        {registered ? (
          <div className="flex items-center gap-2 bg-success-600/10 text-success-600 text-xs font-semibold px-3 py-2 rounded-xl">
            <CheckCircle2 size={14} />
            Registered ✓
          </div>
        ) : (
          <button onClick={handleRegister} className="btn-primary w-full">Register</button>
        )}
      </div>
    </div>
  );
}
