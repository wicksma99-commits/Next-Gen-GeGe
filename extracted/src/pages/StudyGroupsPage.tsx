import { useState } from "react";
import { Users, MapPin, Calendar, BookOpen, Plus, Search, Filter, Clock, Globe } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import { MOCK_STUDY_GROUPS, MOCK_USERS } from "@/constants/mockData";

const GROUP_TYPES = [
  { id: "all", label: "All Groups", icon: BookOpen },
  { id: "online", label: "Online", icon: Globe },
  { id: "offline", label: "Offline", icon: MapPin },
];

export default function StudyGroupsPage() {
  const [activeType, setActiveType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredGroups = MOCK_STUDY_GROUPS.filter((group) => {
    const matchesType = activeType === "all" || group.location === activeType;
    const matchesSearch = searchTerm === "" ||
      group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      group.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      group.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesType && matchesSearch;
  });

  const getCreatorName = (creatorId: string) => {
    const user = MOCK_USERS.find(u => u.id === creatorId);
    return user ? user.name : "Unknown";
  };

  return (
    <div className="page-enter">
      <TopBar title="Study Groups / স্টাডি গ্রুপ" />

      {/* Hero Section */}
      <div className="relative overflow-hidden h-32">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0891b2] to-[#06b6d4]" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex items-center px-4">
          <div>
            <h1 className="text-white font-extrabold text-xl">Study Together</h1>
            <p className="text-cyan-100 text-xs">Join study groups and learn collaboratively</p>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="px-4 py-4 border-b border-border space-y-4">
        {/* Search */}
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search groups by subject, name, or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-muted rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0891b2]/20"
          />
        </div>

        {/* Type Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {GROUP_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
                activeType === type.id
                  ? "bg-cyan-600 text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <type.icon size={16} />
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Groups List */}
      <div className="p-4">
        <div className="space-y-4">
          {filteredGroups.map((group) => (
            <div key={group.id} className="gege-card p-4">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-heading text-lg">{group.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      group.location === 'online' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {group.location}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {group.subject} • {group.level} • Created by {getCreatorName(group.createdBy)}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm">
                    <Users size={16} className="text-muted-foreground" />
                    <span className="font-medium">{group.members}/{group.maxMembers}</span>
                  </div>
                  {group.isJoined && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full mt-1 inline-block">
                      Joined
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-3">
                {group.description}
              </p>

              {/* Schedule */}
              {group.meetingSchedule && (
                <div className="flex items-center gap-2 mb-3 text-sm">
                  <Calendar size={16} className="text-muted-foreground" />
                  <span>{group.meetingSchedule}</span>
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {group.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-muted px-2 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {group.isJoined ? (
                  <>
                    <button className="flex-1 gege-btn-ghost text-sm py-2">
                      View Group
                    </button>
                    <button className="px-4 py-2 rounded-lg border border-red-200 text-red-600 text-sm hover:bg-red-50 transition-colors">
                      Leave Group
                    </button>
                  </>
                ) : (
                  <>
                    <button className="flex-1 gege-btn-primary text-sm py-2">
                      Join Group
                    </button>
                    <button className="px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors">
                      View Details
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Create New Group */}
        <div className="mt-6">
          <button className="w-full gege-btn-primary py-3 flex items-center justify-center gap-2">
            <Plus size={18} />
            Create Study Group
          </button>
        </div>

        {/* Group Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="gege-card p-4 text-center">
            <Users size={24} className="text-cyan-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">{MOCK_STUDY_GROUPS.length}</div>
            <div className="text-xs text-muted-foreground">Active Groups</div>
          </div>
          <div className="gege-card p-4 text-center">
            <BookOpen size={24} className="text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">
              {MOCK_STUDY_GROUPS.reduce((sum, g) => sum + g.members, 0)}
            </div>
            <div className="text-xs text-muted-foreground">Total Members</div>
          </div>
          <div className="gege-card p-4 text-center">
            <Globe size={24} className="text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">
              {MOCK_STUDY_GROUPS.filter(g => g.location === 'online').length}
            </div>
            <div className="text-xs text-muted-foreground">Online Groups</div>
          </div>
        </div>
      </div>
    </div>
  );
}