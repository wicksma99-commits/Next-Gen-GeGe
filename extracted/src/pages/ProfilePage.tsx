import { useState } from "react";
import { CheckCircle2, Settings, Share2, Star, BookOpen, Users, Award, Trophy, Target, Zap, TrendingUp, Code, Heart, Eye } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import { MOCK_USER, MOCK_CIRCLES, MOCK_SKILLS, MOCK_PROJECTS } from "@/constants/mockData";
import { useAuth } from "@/hooks/useAuth";
import { formatNumber } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

const PROFILE_TABS = [
  { id: "posts", label: "Posts", labelbn: "পোস্ট" },
  { id: "circles", label: "Circles", labelbn: "সার্কেল" },
  { id: "skills", label: "Skills", labelbn: "দক্ষতা" },
  { id: "projects", label: "Projects", labelbn: "প্রজেক্ট" },
  { id: "saved", label: "Saved", labelbn: "সেভ করা" },
  { id: "achievements", label: "Achievements", labelbn: "অর্জন" },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("posts");
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();
  const isLoggedIn = !!user;

  const myCircles = MOCK_CIRCLES.filter((c) => MOCK_USER.circles.includes(c.id));

  // Gamification data
  const userLevel = 12;
  const currentXP = 2450;
  const nextLevelXP = 3000;
  const progressPercent = (currentXP / nextLevelXP) * 100;

  const achievements = [
    { icon: "🏆", title: "Top Contributor", desc: "Answered 50+ questions", unlocked: true },
    { icon: "📚", title: "Notes Champion", desc: "Shared 25+ study notes", unlocked: true },
    { icon: "❓", title: "Question Master", desc: "Asked 100+ questions", unlocked: true },
    { icon: "🎯", title: "Scholarship Hunter", desc: "Applied to 20+ scholarships", unlocked: true },
    { icon: "👥", title: "Community Builder", desc: "Created 5+ circles", unlocked: false },
    { icon: "🔥", title: "Study Streak", desc: "7-day study streak", unlocked: false },
  ];

  if (!isLoggedIn) {
    return (
      <div className="page-enter">
        <TopBar title="Profile / প্রোফাইল" showSearch={false} />
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
          <div className="text-6xl mb-6">🎓</div>
          <h2 className="text-2xl font-extrabold text-heading mb-2">Join GeGe Today</h2>
          <p className="text-muted-foreground mb-2">Bangladesh's largest student community</p>
          <p className="font-bengali text-sm text-muted-foreground mb-8">বাংলাদেশের সবচেয়ে বড় শিক্ষার্থী সম্প্রদায়</p>

          <div className="w-full max-w-sm space-y-3">
            <button
              onClick={login}
              className="w-full gege-btn-primary text-base py-3"
            >
              Sign Up / সাইন আপ করুন
            </button>
            <button
              onClick={login}
              className="w-full gege-btn-ghost border border-border text-base py-3"
            >
              Log In / লগ ইন করুন
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 w-full max-w-sm">
            {[
              { icon: "🏫", val: "500K+", label: "Students" },
              { icon: "🔵", val: "2000+", label: "Circles" },
              { icon: "🎓", val: "200+", label: "Scholarships" },
            ].map((s) => (
              <div key={s.label} className="gege-card p-3 text-center">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="font-bold text-brand-900">{s.val}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between px-4 h-14">
          <span className="text-lg font-bold text-heading">Profile / প্রোফাইল</span>
          <div className="flex gap-1">
            <button className="p-2 rounded-xl hover:bg-muted transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center">
              <Share2 size={18} className="text-heading" />
            </button>
            <button className="p-2 rounded-xl hover:bg-muted transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center">
              <Settings size={18} className="text-heading" />
            </button>
          </div>
        </div>
      </div>

      {/* Profile Header */}
      <div className="bg-white">
        <div className="gradient-card h-24 mx-4 mt-4 rounded-2xl relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-highlight-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-20 h-20 bg-brand-400/30 rounded-full blur-2xl" />
        </div>
        <div className="px-4 pb-4">
          <div className="flex items-end justify-between -mt-12 mb-3">
            <div className="relative">
              <img
                src={MOCK_USER.avatar}
                alt={MOCK_USER.name}
                className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-card-hover"
              />
              <span className="absolute -bottom-1 -right-1 bg-brand-900 text-white text-xs px-1.5 py-0.5 rounded-full flex items-center gap-0.5 font-semibold">
                <CheckCircle2 size={10} /> ID
              </span>
              {/* Online status indicator */}
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-success-500 border-2 border-white rounded-full" />
            </div>
            <button className="gege-btn-ghost border border-border text-sm px-4 py-2">
              Edit Profile / সম্পাদনা করুন
            </button>
          </div>

          <div className="mb-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-extrabold text-heading">{MOCK_USER.name}</h1>
              <span className="verified-badge">
                <CheckCircle2 size={11} /> Verified Student
              </span>
            </div>
            <p className="text-sm font-bengali text-muted-foreground">{MOCK_USER.namebn}</p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground mb-3">
            <span className="flex items-center gap-1 bg-muted px-2.5 py-1 rounded-full">
              🎓 {MOCK_USER.institution}
            </span>
            <span className="flex items-center gap-1 bg-muted px-2.5 py-1 rounded-full">
              💻 {MOCK_USER.department}
            </span>
            <span className="flex items-center gap-1 bg-muted px-2.5 py-1 rounded-full">
              📅 {MOCK_USER.year}
            </span>
            <span className="flex items-center gap-1 bg-muted px-2.5 py-1 rounded-full">
              📍 {MOCK_USER.district}
            </span>
          </div>

          <p className="text-sm text-muted-foreground mb-4">{MOCK_USER.bio}</p>

          {/* Level & Progress */}
          <div className="gege-card p-4 mb-4 relative overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-highlight-500/10 rounded-full blur-2xl" />

            <div className="flex items-center justify-between mb-3 relative">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-highlight-500 to-highlight-600 flex items-center justify-center shadow-glow-highlight">
                  <Trophy size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-heading">Level {userLevel}</p>
                  <p className="text-xs text-muted-foreground">{currentXP} / {nextLevelXP} XP</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Next Level</p>
                <p className="text-sm font-bold text-highlight-500">{nextLevelXP - currentXP} XP</p>
              </div>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-highlight-500 via-highlight-400 to-orange-400 h-2.5 rounded-full transition-all duration-500 relative"
                style={{ width: `${progressPercent}%` }}
              >
                {/* Shine effect on progress bar */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              </div>
            </div>
            {/* Level badges */}
            <div className="flex items-center gap-2 mt-3">
              {["🔥 7 Day Streak", "⭐ 50 Points", "🎯 10 Tasks"].map((badge) => (
                <span key={badge} className="text-xs bg-brand-100 text-brand-900 font-medium px-2 py-1 rounded-full">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { icon: Users, val: formatNumber(MOCK_USER.followers), label: "Followers", labelbn: "অনুসরণকারী" },
              { icon: Users, val: formatNumber(MOCK_USER.following), label: "Following", labelbn: "অনুসরণ করছেন" },
              { icon: Star, val: formatNumber(MOCK_USER.reputation), label: "Reputation", labelbn: "সুনাম" },
            ].map((s) => (
              <div key={s.label} className="gege-card p-3 text-center">
                <div className="text-xl font-extrabold text-brand-900">{s.val}</div>
                <div className="text-xs font-medium text-muted-foreground">{s.label}</div>
                <div className="text-[10px] font-bengali text-muted-foreground/60">{s.labelbn}</div>
              </div>
            ))}
          </div>

          {/* Achievement badges */}
          <div className="flex gap-2 flex-wrap">
            {["🏆 Top Contributor", "📚 Notes Champion", "❓ 50+ Answers", "🎓 Verified"].map((badge) => (
              <span key={badge} className="text-xs bg-highlight-500/10 text-highlight-700 font-semibold px-2.5 py-1 rounded-full">
                {badge}
              </span>
            ))}
          </div>
        </div>
        <div className="border-t border-border" />
      </div>

      {/* Tabs */}
      <div className="sticky top-14 z-30 bg-white border-b border-border px-4">
        <div className="flex gap-1">
          {PROFILE_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === tab.id
                ? "border-highlight-500 text-brand-900"
                : "border-transparent text-muted-foreground hover:text-heading"
                }`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4 mobile-safe-bottom">
        {activeTab === "posts" && (
          <div className="text-center py-12">
            <BookOpen size={36} className="mx-auto text-muted-foreground mb-3" />
            <p className="font-medium text-heading">Your posts will appear here</p>
            <p className="text-xs text-muted-foreground mt-1">Share something in a Circle / সার্কেলে কিছু শেয়ার করুন</p>
            <button onClick={() => navigate("/")} className="mt-4 gege-btn-primary text-sm">
              Go to Feed / ফিডে যান
            </button>
          </div>
        )}

        {activeTab === "circles" && (
          <div className="space-y-3">
            <h2 className="section-title">My Circles ({myCircles.length})</h2>
            {myCircles.map((circle) => (
              <div key={circle.id} className="gege-card p-3 flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-br ${circle.coverGradient}`}>
                  {circle.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm text-heading truncate">{circle.name}</h3>
                  <p className="text-xs text-muted-foreground">{formatNumber(circle.members)} members</p>
                </div>
                <span className="text-xs text-success-600 font-semibold bg-success-600/10 px-2.5 py-1 rounded-full">Joined</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "skills" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="section-title">My Skills ({MOCK_SKILLS.length})</h2>
              <button className="gege-btn-ghost text-sm px-3 py-1">
                Add Skill
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {MOCK_SKILLS.map((skill) => (
                <div key={skill.id} className="gege-card p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-brand-900/10 rounded-lg flex items-center justify-center">
                        <Code size={20} className="text-brand-900" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-heading">{skill.name}</h3>
                        <p className="text-xs text-muted-foreground capitalize">{skill.category} • {skill.level}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm">
                        <Star size={14} className="text-yellow-500" />
                        {skill.endorsements}
                      </div>
                      {skill.verified && (
                        <CheckCircle2 size={14} className="text-green-600 mt-1" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="section-title">My Projects ({MOCK_PROJECTS.length})</h2>
              <button className="gege-btn-ghost text-sm px-3 py-1">
                Add Project
              </button>
            </div>
            <div className="space-y-3">
              {MOCK_PROJECTS.map((project) => (
                <div key={project.id} className="gege-card overflow-hidden">
                  <div className="aspect-video bg-muted relative">
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    {project.featured && (
                      <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                        Featured
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-heading mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Heart size={14} />
                          {project.likes}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye size={14} />
                          {project.views}
                        </div>
                      </div>
                      <span>{project.createdAt}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "saved" && (
          <div className="text-center py-12">
            <Award size={36} className="mx-auto text-muted-foreground mb-3" />
            <p className="font-medium text-heading">Saved posts, scholarships & resources</p>
            <p className="text-xs text-muted-foreground mt-1">Bookmark anything to find it here later</p>
          </div>
        )}

        {activeTab === "achievements" && (
          <div className="space-y-4">
            <div className="gege-card p-4">
              <div className="flex items-center gap-2 mb-4">
                <Award className="text-highlight-500" size={20} />
                <h3 className="font-bold text-heading">Your Achievements</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-xl border-2 transition-all ${achievement.unlocked
                      ? "border-highlight-500/20 bg-highlight-500/5"
                      : "border-muted bg-muted/30 opacity-60"
                      }`}
                  >
                    <div className="text-2xl mb-2">{achievement.icon}</div>
                    <p className={`text-sm font-semibold ${achievement.unlocked ? "text-heading" : "text-muted-foreground"}`}>
                      {achievement.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{achievement.desc}</p>
                    {!achievement.unlocked && (
                      <div className="mt-2 flex items-center gap-1">
                        <Target size={12} className="text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">Locked</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Stats */}
            <div className="gege-card p-4">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="text-brand-900" size={20} />
                <h3 className="font-bold text-heading">This Month</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-highlight-500">24</div>
                  <div className="text-xs text-muted-foreground">Questions Answered</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-900">8</div>
                  <div className="text-xs text-muted-foreground">Notes Shared</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-500">156</div>
                  <div className="text-xs text-muted-foreground">XP Earned</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-600">3</div>
                  <div className="text-xs text-muted-foreground">Badges Unlocked</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Logout */}
        <button
          onClick={logout}
          className="w-full py-3 text-sm font-semibold text-danger-600 border border-[#dc2626]/20 rounded-xl hover:bg-red-50 transition-colors mt-2"
        >
          Log Out / লগ আউট করুন
        </button>
      </div>
    </div>
  );
}
