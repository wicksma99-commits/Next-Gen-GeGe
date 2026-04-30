import { useState, useMemo } from "react";
import { Search, MapPin, Users, MessageCircle, UserPlus, UserCheck } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import { MOCK_USERS, MOCK_USER } from "@/constants/mockData";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/contexts/UserContext";
import { toast } from "sonner";

const DEPARTMENTS = [
  "Computer Science & Engineering",
  "Electrical & Electronic Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Business Administration",
  "Economics",
  "English",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
];

const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Masters", "PhD"];

const DISTRICTS = [
  "Dhaka", "Chittagong", "Rajshahi", "Khulna", "Sylhet", "Barisal",
  "Rangpur", "Mymensingh", "Comilla", "Narayanganj", "Gazipur"
];

export default function ConnectionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState(MOCK_USER.department);
  const [selectedYear, setSelectedYear] = useState(MOCK_USER.year);
  const [excludeCurrentDistrict, setExcludeCurrentDistrict] = useState(true);
  const navigate = useNavigate();
  const { followUser, unfollowUser, isFollowing, sendMessage } = useUser();

  const filteredUsers = useMemo(() => {
    return MOCK_USERS.filter(user => {
      // Don't show current user
      if (user.id === MOCK_USER.id) return false;

      // Filter by department
      if (selectedDepartment && user.department !== selectedDepartment) return false;

      // Filter by year
      if (selectedYear && user.year !== selectedYear) return false;

      // Exclude current district if selected
      if (excludeCurrentDistrict && user.district === MOCK_USER.district) return false;

      // Filter by search term (name, institution, or district)
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
          user.name.toLowerCase().includes(searchLower) ||
          user.institution.toLowerCase().includes(searchLower) ||
          user.district.toLowerCase().includes(searchLower)
        );
      }

      return true;
    });
  }, [searchTerm, selectedDepartment, selectedYear, excludeCurrentDistrict]);

  return (
    <div className="page-enter">
      <TopBar title="Find Connections / সংযোগ খুঁজুন" />

      {/* Hero Section */}
      <div className="gradient-card mx-4 mt-4 rounded-2xl p-4 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-8 -right-8 w-32 h-32 bg-highlight-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-brand-400/30 rounded-full blur-2xl" />
        
        <div className="flex items-center gap-2 mb-2 relative">
          <Users className="text-highlight-500" size={20} />
          <span className="text-xs font-bold uppercase tracking-wider text-brand-200">Study Buddies</span>
        </div>
        <h2 className="font-bold text-lg leading-tight mb-2 relative">Connect Across Bangladesh</h2>
        <p className="text-sm text-brand-100 relative">Find classmates and department mates from other cities</p>
        
        {/* Quick stats */}
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/20 relative">
          {[
            { val: "50K+", label: "Students" },
            { val: "200+", label: "Institutions" },
            { val: "64", label: "Districts" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-1.5">
              <span className="text-highlight-400 font-bold text-sm">{stat.val}</span>
              <span className="text-brand-200 text-[10px]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Search & Filters */}
      <div className="px-4 py-4 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name, institution, or city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-muted rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-900/20"
          />
        </div>

        {/* Filters */}
        <div className="space-y-3">
          <div>
            <label className="text-sm font-semibold text-heading mb-2 block">Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full p-3 bg-muted rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-900/20"
            >
              <option value="">All Departments</option>
              {DEPARTMENTS.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-heading mb-2 block">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full p-3 bg-muted rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-900/20"
            >
              <option value="">All Years</option>
              {YEARS.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="exclude-district"
              checked={excludeCurrentDistrict}
              onChange={(e) => setExcludeCurrentDistrict(e.target.checked)}
              className="w-4 h-4 text-brand-900 rounded focus:ring-brand-900/20"
            />
            <label htmlFor="exclude-district" className="text-sm text-heading">
              Show only students from other cities
            </label>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-heading">
            Found {filteredUsers.length} connections
          </h3>
          {filteredUsers.length > 0 && (
            <span className="text-xs text-muted-foreground">
              Sorted by relevance
            </span>
          )}
        </div>

        {filteredUsers.length === 0 ? (
          <div className="text-center py-12">
            <Users size={48} className="mx-auto text-muted-foreground mb-3" />
            <h3 className="font-bold text-heading text-lg mb-2">No connections found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your filters or search terms
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedDepartment(MOCK_USER.department);
                setSelectedYear(MOCK_USER.year);
                setExcludeCurrentDistrict(true);
              }}
              className="gege-btn-primary text-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredUsers.map((user) => (
              <div key={user.id} className="gege-card p-4">
                <div className="flex items-start gap-4">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-14 h-14 rounded-2xl object-cover flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-bold text-heading">{user.name}</h4>
                          {user.verified && (
                            <span className="verified-badge-small">
                              ✓ Verified
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground font-bengali">{user.namebn}</p>
                      </div>
<div className="flex gap-1">
                        <button
                          onClick={() => {
                            sendMessage(user.id, `Hi ${user.name.split(" ")[0]}! I found you through the connections page and would love to connect.`);
                            toast.success(`Message sent to ${user.name}`);
                          }}
                          className="p-2 rounded-xl hover:bg-muted/50 transition-colors"
                          title="Send message"
                        >
                          <MessageCircle size={16} className="text-brand-900" />
                        </button>
                        {isFollowing(user.id) ? (
                          <button
                            onClick={() => {
                              unfollowUser(user.id);
                              toast.info(`Unfollowed ${user.name}`);
                            }}
                            className="p-2 rounded-xl hover:bg-muted/50 transition-colors"
                            title="Unfollow"
                          >
                            <UserCheck size={16} className="text-green-600" />
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              followUser(user.id);
                              toast.success(`Following ${user.name}`);
                            }}
                            className="p-2 rounded-xl hover:bg-muted/50 transition-colors"
                            title="Follow"
                          >
                            <UserPlus size={16} className="text-brand-900" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1 mb-3">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-medium text-heading">{user.institution}</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-highlight-500 font-medium">{user.year}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin size={14} />
                        <span>{user.district}</span>
                        <span>•</span>
                        <span>{user.department}</span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{user.bio}</p>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users size={12} />
                        {user.followers} followers
                      </span>
                      <span>Reputation: {user.reputation}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}