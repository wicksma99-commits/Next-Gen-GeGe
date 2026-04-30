import React, { useState } from "react";
import GigsList from "@/components/features/GigsList";
import type { Gig } from "@/types/gig";

const MOCK_GIGS: Gig[] = [
  {
    id: "1",
    title: "Translate a short article",
    description: "Translate a 500-word article from English to Bengali. Payment after review.",
    reward: 300,
    poster: "Ayesha Rahman",
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    applicants: [],
  },
  {
    id: "2",
    title: "Design a club poster",
    description: "Create a digital poster for our upcoming event. Must be delivered in PSD format.",
    reward: 500,
    poster: "Student Club",
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    applicants: [],
  },
  {
    id: "3",
    title: "Math tutoring (1 hour)",
    description: "Help a fellow student with calculus problems over a video call.",
    reward: 400,
    poster: "Tanvir Hasan",
    deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    applicants: [],
  },
];

export default function GigsPage() {
  const [gigs, setGigs] = useState<Gig[]>(MOCK_GIGS);
  const [applied, setApplied] = useState<string[]>([]);

  const handleApply = (gigId: string) => {
    setApplied((prev) => [...prev, gigId]);
    setGigs((prev) =>
      prev.map((gig) =>
        gig.id === gigId ? { ...gig, applicants: [...gig.applicants, "You"] } : gig
      )
    );
    alert("Applied for gig! The poster will contact you if selected.");
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-4 text-brand-900">Gigs & Earn</h1>
      <p className="mb-6 text-muted-foreground">
        Discover micro-tasks, freelance gigs, and tutoring opportunities. Apply and earn directly from your peers!
      </p>
      <GigsList
        gigs={gigs}
        onApply={(gigId) => {
          if (!applied.includes(gigId)) handleApply(gigId);
        }}
      />
    </div>
  );
}