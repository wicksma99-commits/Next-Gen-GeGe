import { useState } from "react";
import { useEffect } from "react";
import { TrendingUp, Zap, PenSquare, Star, BookOpen, Briefcase, Users, DollarSign, Code, Lightbulb, Globe, MessageCircle, GraduationCap, Calendar } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import PostCard from "@/components/features/PostCard";
import CircleCard from "@/components/features/CircleCard";
import { MOCK_POSTS, MOCK_CIRCLES, MOCK_USER } from "@/constants/mockData";
import { useNavigate } from "react-router-dom";
import heroBanner from "@/assets/hero-banner.jpg";
import { formatNumber } from "@/lib/utils";
import { useUser } from "@/contexts/UserContext";

const FEED_TABS = [
  { id: "all", label: "All", labelbn: "সব" },
  { id: "circles", label: "My Circles", labelbn: "আমার সার্কেল" },
  { id: "trending", label: "Trending", labelbn: "ট্রেন্ডিং" },
];

const BENEFITS = [
  {
    icon: BookOpen,
    label: "Study Smart",
    description: "Get peer notes, Q&A help and instant study support.",
  },
  {
    icon: Code,
    label: "Build Skills",
    description: "Showcase your expertise, get endorsements, and learn new skills.",
  },
  {
    icon: Lightbulb,
    label: "Innovate Together",
    description: "Join hackathons, build projects, and solve real-world problems.",
  },
  {
    icon: Globe,
    label: "Connect Nationally",
    description: "Join regional networks and connect with students across Bangladesh.",
  },
  {
    icon: MessageCircle,
    label: "Get Mentored",
    description: "Learn from experienced alumni and industry professionals.",
  },
  {
    icon: Users,
    label: "Study Groups",
    description: "Form study groups and learn collaboratively with peers.",
  },
  {
    icon: GraduationCap,
    label: "Alumni Network",
    description: "Connect with graduates for career guidance and opportunities.",
  },
  {
    icon: Briefcase,
    label: "Career Ready",
    description: "Explore internships, part-time work, and competitions.",
  },
  {
    icon: Users,
    label: "Join Communities",
    description: "Connect with students, mentors, and alumni circles.",
  },
  {
    icon: Star,
    label: "Stay Inspired",
    description: "Discover success stories, events, and verified resources.",
  },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("all");
  const navigate = useNavigate();
  const { joinedCircles } = useUser();

  const joinedCirclesSlice = joinedCircles.slice(0, 4);

  const filteredPosts = (() => {
    const posts = [...MOCK_POSTS];
    switch (activeTab) {
      case "all":
        return posts;
      case "circles":
        return posts.filter(p => p.type === 'resource' || p.type === 'text');
      case "trending":
        return posts.sort((a, b) => b.likes - a.likes);
      default:
        return posts;
    }
  })();

  // Re-compute on tab change (mock reactive)
  const [, forceUpdate] = useState(0);
  useEffect(() => {
    forceUpdate((i) => i + 1);
  }, [activeTab]);

  return (
    <div className="page-enter">
      <TopBar showLogo showSearch />

      {/* Hero Banner */}
      <div className="relative overflow-hidden">
        <img src={heroBanner} alt="GeGe Community" className="w-full h-44 object-cover" />
        <div className="absolute inset-0 gradient-hero opacity-75" />
        <div className="absolute inset-0 flex flex-col justify-end p-4 pb-5">
          <div className="flex items-center gap-2 mb-1.5">
            <Zap size={14} className="text-highlight-500" />
            <span className="text-highlight-500 text-xs font-bold uppercase tracking-wider">Bangladesh's #1 Student Platform</span>
          </div>
          <h1 className="text-white text-2xl font-extrabold leading-tight">
            আপনার কমিউনিটিতে<br />স্বাগতম, {MOCK_USER.name.split(" ")[0]}! 👋
          </h1>
          <p className="text-brand-100 text-xs mt-1">Welcome to your circles · তোমার সার্কেলে যাও</p>
        </div>
        {/* Stats bar */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <div className="glass-brand rounded-xl px-3 py-1.5 text-center">
            <div className="text-white font-bold text-base leading-none">500K+</div>
            <div className="text-brand-200 text-[10px]">Students</div>
          </div>
        </div>
        {/* Animated shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shine" />
      </div>

      {/* Quick Actions */}
      <div className="px-4 py-3 bg-white border-b border-border">
        <button
          onClick={() => navigate("/create-post")}
          className="w-full flex items-center gap-3 bg-muted rounded-xl px-4 py-3 text-muted-foreground text-sm hover:bg-muted/70 transition-colors"
        >
          <img src={MOCK_USER.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
          <span className="flex-1 text-left">Share something... / কিছু শেয়ার করুন...</span>
          <PenSquare size={18} className="text-brand-900" />
        </button>
      </div>

      {/* My Circles Quick Access */}
      <div className="px-4 py-3 bg-white border-b border-border">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold text-heading">My Circles / আমার সার্কেল</h2>
          <button onClick={() => navigate("/circles")} className="text-xs text-highlight-500 font-semibold">
            See All
          </button>
        </div>
        {joinedCirclesSlice.length > 0 && (
          <div className="grid grid-cols-2 gap-2">
            {joinedCirclesSlice.map((circle) => (
              <CircleCard key={circle.id} circle={circle} variant="compact" />
            ))}
          </div>
        )}
      </div>

      {/* Student Highlights */}
      <div className="px-4 py-4 bg-white border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-highlight-500 font-bold">Student Benefits</p>
            <h2 className="text-lg font-extrabold text-heading mt-1">Everything students need in one place</h2>
          </div>
          <span className="text-xs text-muted-foreground hidden sm:block">Quick access to the best campus resources</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BENEFITS.map((item, index) => (
            <div
              key={item.label}
              className="gege-card p-4 flex items-start gap-3 hover-lift cursor-pointer group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-900/10 to-brand-500/10 text-brand-900 grid place-items-center group-hover:scale-110 transition-transform duration-300">
                <item.icon size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-heading group-hover:text-brand-900 transition-colors">{item.label}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions Row */}
        <div className="flex gap-2 mt-4 overflow-x-auto scrollbar-none pb-1">
          {[
            { label: "Find Buddies", icon: Users, path: "/connections" },
            { label: "Join Events", icon: Calendar, path: "/events" },
            { label: "Study Groups", icon: BookOpen, path: "/study" },
            { label: "Leaderboard", icon: TrendingUp, path: "/leaderboard" },
          ].map((action) => (
            <button
              key={action.label}
              onClick={() => navigate(action.path)}
              className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-muted rounded-full text-xs font-semibold text-heading hover:bg-brand-100 hover:text-brand-900 transition-all group"
            >
              <action.icon size={14} className="text-highlight-500 group-hover:scale-110 transition-transform" />
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Opportunities Spotlight */}
      <div className="mx-4 mt-4 mb-2 gradient-card rounded-2xl p-4 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-highlight-500/20 rounded-full blur-2xl" />
        <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-brand-400/30 rounded-full blur-xl" />

        <div className="flex items-center gap-2 mb-2 relative">
          <Star size={16} className="text-highlight-500" />
          <span className="text-xs font-bold uppercase tracking-wider text-brand-200">Opportunities / সুযোগ</span>
        </div>
        <h3 className="font-bold text-base leading-tight mb-3 relative">12 new scholarships this week · ১২টি নতুন বৃত্তি</h3>
        <div className="flex gap-2 relative">
          <button
            onClick={() => navigate("/scholarships")}
            className="flex-1 bg-highlight-500 text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-highlight-600 active:scale-95 transition-all shadow-glow-highlight hover:shadow-lg"
          >
            Scholarships / বৃত্তি
          </button>
          <button
            onClick={() => navigate("/opportunities")}
            className="flex-1 glass-light text-brand-900 text-xs font-semibold py-2.5 rounded-xl hover:bg-white/30 active:scale-95 transition-all"
          >
            Jobs & Internships
          </button>
        </div>
        {/* Stats row */}
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/20">
          {[
            { val: "200+", label: "Scholarships" },
            { val: "480+", label: "Jobs" },
            { val: "50+", label: "Events" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-1.5">
              <span className="text-highlight-400 font-bold text-sm">{stat.val}</span>
              <span className="text-brand-200 text-[10px]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Feed Tabs */}
      <div className="sticky top-14 z-30 bg-white border-b border-border px-4">
        <div className="flex gap-1 overflow-x-auto scrollbar-none">
          {FEED_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === tab.id
                  ? "border-highlight-500 text-brand-900"
                  : "border-transparent text-muted-foreground hover:text-heading"
                }`}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] font-bengali block text-inherit opacity-70 leading-tight">{tab.labelbn}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="flex flex-col gap-3 p-4 mobile-safe-bottom">
        {/* Trending Banner */}
        {activeTab === "trending" && (
          <div className="flex items-center gap-2 bg-highlight-500/10 rounded-xl px-3 py-2">
            <TrendingUp size={16} className="text-highlight-500" />
            <span className="text-sm font-semibold text-highlight-500">Top posts in the last 24 hours</span>
          </div>
        )}
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
