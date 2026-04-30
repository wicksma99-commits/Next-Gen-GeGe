import { useState } from "react";
import { UserCheck, MessageCircle, Target, Calendar, Clock, Plus, Search, Filter } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import { MOCK_MENTORSHIP_CONNECTIONS, MOCK_USERS } from "@/constants/mockData";

const MENTORSHIP_STATUS = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-700" },
  active: { label: "Active", color: "bg-green-100 text-green-700" },
  completed: { label: "Completed", color: "bg-gray-100 text-gray-700" },
};

export default function MentorshipPage() {
  const [activeTab, setActiveTab] = useState("find");
  const [searchTerm, setSearchTerm] = useState("");

  const getUserById = (id: string) => MOCK_USERS.find(user => user.id === id);

  return (
    <div className="page-enter">
      <TopBar title="Mentorship / মেন্টরশিপ" />

      {/* Hero Section */}
      <div className="relative overflow-hidden h-32">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-violet-500" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex items-center px-4">
          <div>
            <h1 className="text-white font-extrabold text-xl">Learn from Leaders</h1>
            <p className="text-purple-100 text-xs">Connect with mentors and guide others</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 py-4 border-b border-border">
        <div className="flex gap-1">
          {[
            { id: "find", label: "Find Mentor", labelbn: "মেন্টর খুঁজুন" },
            { id: "my", label: "My Connections", labelbn: "আমার সংযোগ" },
            { id: "requests", label: "Requests", labelbn: "অনুরোধ" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-violet-600 text-heading"
                  : "border-transparent text-muted-foreground hover:text-heading"
              }`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4">
        {activeTab === "find" && (
          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search mentors by subject, institution..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-muted rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/20"
              />
            </div>

            {/* Available Mentors */}
            <div className="space-y-3">
              {MOCK_USERS.slice(0, 6).map((user) => (
                <div key={user.id} className="gege-card p-4">
                  <div className="flex items-start gap-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-heading">{user.name}</h3>
                        {user.verified && (
                          <div className="verified-badge-small">
                            <UserCheck size={10} />
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {user.institution} • {user.department}
                      </p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {["Data Structures", "Algorithms", "Web Development", "Career Guidance"].map((skill) => (
                          <span key={skill} className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-muted-foreground">
                          ⭐ {user.reputation} reputation • {user.followers} mentees
                        </div>
                        <button className="gege-btn-primary text-sm px-4 py-2">
                          Request Mentorship
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Become a Mentor */}
            <div className="gege-card p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
              <div className="text-center">
                <UserCheck size={32} className="text-purple-600 mx-auto mb-2" />
                <h3 className="font-bold text-heading mb-2">Become a Mentor</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Share your knowledge and help junior students grow
                </p>
                <button className="gege-btn-primary">
                  Register as Mentor
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "my" && (
          <div className="space-y-4">
            {MOCK_MENTORSHIP_CONNECTIONS.map((connection) => {
              const mentor = getUserById(connection.mentorId);
              const mentee = getUserById(connection.menteeId);

              if (!mentor || !mentee) return null;

              return (
                <div key={connection.id} className="gege-card p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-2">
                        <img
                          src={mentor.avatar}
                          alt={mentor.name}
                          className="w-10 h-10 rounded-full object-cover border-2 border-purple-200"
                        />
                        <img
                          src={mentee.avatar}
                          alt={mentee.name}
                          className="w-10 h-10 rounded-full object-cover border-2 border-blue-200 -ml-3"
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-heading">{connection.subject}</h3>
                        <p className="text-sm text-muted-foreground">
                          {mentor.name} → {mentee.name}
                        </p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${MENTORSHIP_STATUS[connection.status].color}`}>
                      {MENTORSHIP_STATUS[connection.status].label}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar size={16} className="text-muted-foreground" />
                      <span>Started {connection.startDate}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MessageCircle size={16} className="text-muted-foreground" />
                      <span>{connection.messages} messages</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Target size={16} className="text-muted-foreground" />
                      <span className="text-sm font-medium">Goals</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {connection.goals.map((goal, index) => (
                        <span key={index} className="text-xs bg-muted px-2 py-1 rounded-full">
                          {goal}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 gege-btn-ghost text-sm py-2">
                      View Details
                    </button>
                    <button className="px-4 py-2 rounded-lg bg-purple-600 text-white text-sm hover:bg-purple-700 transition-colors">
                      Message
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "requests" && (
          <div className="text-center py-12">
            <UserCheck size={36} className="mx-auto text-muted-foreground mb-3" />
            <p className="font-medium text-heading">No pending requests</p>
            <p className="text-xs text-muted-foreground mt-1">Mentorship requests will appear here</p>
          </div>
        )}

        {/* Mentorship Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="gege-card p-4 text-center">
            <UserCheck size={24} className="text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">{MOCK_USERS.length * 2}</div>
            <div className="text-xs text-muted-foreground">Available Mentors</div>
          </div>
          <div className="gege-card p-4 text-center">
            <MessageCircle size={24} className="text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">{MOCK_MENTORSHIP_CONNECTIONS.reduce((sum, c) => sum + c.messages, 0)}</div>
            <div className="text-xs text-muted-foreground">Messages Exchanged</div>
          </div>
          <div className="gege-card p-4 text-center">
            <Target size={24} className="text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">{MOCK_MENTORSHIP_CONNECTIONS.length}</div>
            <div className="text-xs text-muted-foreground">Active Pairs</div>
          </div>
        </div>
      </div>
    </div>
  );
}