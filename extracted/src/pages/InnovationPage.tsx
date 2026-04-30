import { useState } from "react";
import { Calendar, Users, Trophy, Clock, MapPin, ExternalLink, Filter, Lightbulb, Code, Target } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import { MOCK_INNOVATION_CHALLENGES } from "@/constants/mockData";

const CHALLENGE_TYPES = [
  { id: "all", label: "All Challenges", icon: null },
  { id: "hackathon", label: "Hackathons", icon: Code },
  { id: "competition", label: "Competitions", icon: Target },
  { id: "ideathon", label: "Ideathons", icon: Lightbulb },
];

const STATUS_COLORS = {
  upcoming: "bg-blue-100 text-blue-700",
  ongoing: "bg-green-100 text-green-700",
  completed: "bg-gray-100 text-gray-700",
};

export default function InnovationPage() {
  const [activeType, setActiveType] = useState("all");

  const filteredChallenges = activeType === "all"
    ? MOCK_INNOVATION_CHALLENGES
    : MOCK_INNOVATION_CHALLENGES.filter(challenge => challenge.type === activeType);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="page-enter">
      <TopBar title="Innovation Hub / উদ্ভাবন" />

      {/* Hero Section */}
      <div className="relative overflow-hidden h-32">
        <div className="absolute inset-0 bg-gradient-to-r from-highlight-500 to-highlight-600" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex items-center px-4">
          <div>
            <h1 className="text-white font-extrabold text-xl">Innovation Challenges</h1>
            <p className="text-orange-100 text-xs">Solve real problems and win prizes</p>
          </div>
        </div>
      </div>

      {/* Type Filter */}
      <div className="px-4 py-4 border-b border-border">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {CHALLENGE_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${activeType === type.id
                  ? "bg-highlight-500 text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
            >
              {type.icon && <type.icon size={16} />}
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Challenges List */}
      <div className="p-4">
        <div className="space-y-4">
          {filteredChallenges.map((challenge) => (
            <div key={challenge.id} className="gege-card p-4">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-heading text-lg">{challenge.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[challenge.status]}`}>
                      {challenge.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{challenge.organizer}</p>
                </div>
                <Trophy className="text-yellow-500" size={20} />
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {challenge.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {challenge.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-muted text-xs rounded-full text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar size={16} className="text-muted-foreground" />
                  <div>
                    <div className="font-medium">{formatDate(challenge.startDate)}</div>
                    <div className="text-xs text-muted-foreground">to {formatDate(challenge.endDate)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users size={16} className="text-muted-foreground" />
                  <div>
                    <div className="font-medium">{challenge.participants}{challenge.maxParticipants ? `/${challenge.maxParticipants}` : ''}</div>
                    <div className="text-xs text-muted-foreground">participants</div>
                  </div>
                </div>
              </div>

              {/* Prize */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Trophy size={16} className="text-yellow-600" />
                  <span className="font-bold text-yellow-800">{challenge.prize}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 gege-btn-primary text-sm py-2">
                  {challenge.status === 'upcoming' ? 'Register Interest' :
                    challenge.status === 'ongoing' ? 'Join Challenge' : 'View Results'}
                </button>
                <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                  <ExternalLink size={16} className="text-muted-foreground" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Innovation Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="gege-card p-4 text-center">
            <Target size={24} className="text-highlight-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">{MOCK_INNOVATION_CHALLENGES.length}</div>
            <div className="text-xs text-muted-foreground">Active Challenges</div>
          </div>
          <div className="gege-card p-4 text-center">
            <Users size={24} className="text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">
              {MOCK_INNOVATION_CHALLENGES.reduce((sum, c) => sum + c.participants, 0)}
            </div>
            <div className="text-xs text-muted-foreground">Total Participants</div>
          </div>
          <div className="gege-card p-4 text-center">
            <Trophy size={24} className="text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">৳1.7M+</div>
            <div className="text-xs text-muted-foreground">Total Prizes</div>
          </div>
        </div>
      </div>
    </div>
  );
}