import React from "react";
import type { Gig } from "@/types/gig";

interface GigsListProps {
  gigs: Gig[];
  onApply?: (gigId: string) => void;
}

export default function GigsList({ gigs, onApply }: GigsListProps) {
  if (!gigs.length) {
    return <div className="text-center text-muted-foreground py-8">No gigs available right now.</div>;
  }
  return (
    <div className="space-y-4">
      {gigs.map((gig) => (
        <div key={gig.id} className="p-4 rounded-xl border border-border bg-white shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg text-heading">{gig.title}</h3>
            <span className="text-brand-900 font-semibold bg-brand-900/10 px-3 py-1 rounded-full">৳{gig.reward}</span>
          </div>
          <p className="text-sm text-muted-foreground mb-1">{gig.description}</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>Posted by: {gig.poster}</span>
            <span>Deadline: {new Date(gig.deadline).toLocaleDateString()}</span>
          </div>
          <button
            className="mt-2 px-4 py-2 rounded-lg bg-brand-900 text-white font-semibold hover:bg-brand-950 transition"
            onClick={() => onApply && onApply(gig.id)}
          >
            Apply
          </button>
        </div>
      ))}
    </div>
  );
}