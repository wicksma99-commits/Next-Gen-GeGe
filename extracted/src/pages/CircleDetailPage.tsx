import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft, Users, Bell, Share2, MoreHorizontal, Pin,
  PenSquare, CheckCircle2, Lock, BarChart3, ChevronDown,
  ChevronUp, Crown, Star
} from "lucide-react";
import { MOCK_CIRCLES, MOCK_POSTS, MOCK_USER } from "@/constants/mockData";
import PostCard from "@/components/features/PostCard";
import CreatePostModal from "@/components/features/CreatePostModal";
import type { Post } from "@/types";
import { cn, formatNumber } from "@/lib/utils";
import { toast } from "sonner";

const CIRCLE_TABS = [
  { id: "feed", label: "Feed", labelbn: "ফিড" },
  { id: "announcements", label: "Pinned", labelbn: "পিন করা" },
  { id: "polls", label: "Polls", labelbn: "পোল" },
  { id: "members", label: "Members", labelbn: "সদস্য" },
];

const MOCK_ANNOUNCEMENTS = [
  {
    id: "a1",
    title: "📌 Final Exam Schedule — Spring 2025",
    titlebn: "চূড়ান্ত পরীক্ষার সময়সূচী",
    body: "Exams start May 15. All students must carry their student ID. Exam hall details will be posted 3 days before.",
    postedBy: "Circle Admin",
    time: "2d ago",
    important: true,
  },
  {
    id: "a2",
    title: "📌 Circle Rules — Please Read",
    titlebn: "সার্কেল নিয়মাবলী",
    body: "1. Be respectful to all members\n2. No spam or irrelevant posts\n3. Use proper tags\n4. Help others generously",
    postedBy: "Circle Moderator",
    time: "1w ago",
    important: false,
  },
  {
    id: "a3",
    title: "🏆 Top Contributors — April 2025",
    titlebn: "শীর্ষ অবদানকারী",
    body: "Congratulations to Fatema K. (48 resources), Mehedi H. (34 answers), and Sadia I. (28 posts) for being top contributors this month!",
    postedBy: "Circle Admin",
    time: "5d ago",
    important: false,
  },
];

const CIRCLE_POLLS = [
  {
    id: "pl1",
    question: "What topic should our next workshop cover?",
    questionbn: "পরবর্তী ওয়ার্কশপ কোন বিষয়ে হওয়া উচিত?",
    options: [
      { text: "Machine Learning basics", votes: 342 },
      { text: "Web development with React", votes: 521 },
      { text: "Data structures & Algorithms", votes: 289 },
      { text: "Career guidance & CV writing", votes: 198 },
    ],
    totalVotes: 1350,
    endsIn: "2 days",
    voted: false,
  },
  {
    id: "pl2",
    question: "Best time for weekly study sessions?",
    questionbn: "সাপ্তাহিক স্টাডি সেশনের সেরা সময় কোনটি?",
    options: [
      { text: "Friday 8–10 PM", votes: 892 },
      { text: "Saturday 4–6 PM", votes: 1240 },
      { text: "Sunday 9–11 AM", votes: 456 },
    ],
    totalVotes: 2588,
    endsIn: "Ended",
    voted: true,
  },
];

const MOCK_MEMBERS = [
  { id: "m1", name: "Fatema Khanam", namebn: "ফাতেমা খানম", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b4e0?w=60&h=60&fit=crop&crop=face", role: "admin", institution: "University of Dhaka", reputation: 2840, verified: true },
  { id: "m2", name: "Mehedi Hassan", namebn: "মেহেদী হাসান", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face", role: "moderator", institution: "BUET", reputation: 1920, verified: true },
  { id: "m3", name: "Rahim Uddin", namebn: "রহিম উদ্দিন", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&h=80&fit=crop&crop=face", role: "member", institution: "University of Dhaka", reputation: 1240, verified: true },
  { id: "m4", name: "Sadia Islam", namebn: "সাদিয়া ইসলাম", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face", role: "member", institution: "Rajshahi University", reputation: 980, verified: true },
  { id: "m5", name: "Karim Ahmed", namebn: "করিম আহমেদ", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face", role: "member", institution: "BRAC University", reputation: 640, verified: false },
  { id: "m6", name: "Nasrin Akter", namebn: "নাসরিন আক্তার", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&h=60&fit=crop&crop=face", role: "member", institution: "Dhaka College", reputation: 1120, verified: true },
];

const ROLE_BADGES: Record<string, { label: string; color: string; bg: string; icon: typeof Crown }> = {
  admin: { label: "Admin", color: "text-highlight-500", bg: "bg-highlight-500/10", icon: Crown },
  moderator: { label: "Mod", color: "text-violet-600", bg: "bg-violet-600/10", icon: Star },
};

export default function CircleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const circle = MOCK_CIRCLES.find((c) => c.id === id);

  const [activeTab, setActiveTab] = useState("feed");
  const [isJoined, setIsJoined] = useState(circle?.isJoined ?? false);
  const [isNotified, setIsNotified] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [extraPosts, setExtraPosts] = useState<Post[]>([]);
  const [expandedAnnouncement, setExpandedAnnouncement] = useState<string | null>("a1");
  const [pollStates, setPollStates] = useState<Record<string, number | null>>(
    Object.fromEntries(CIRCLE_POLLS.map((p) => [p.id, p.voted ? 1 : null]))
  );
  const [pollData, setPollData] = useState(CIRCLE_POLLS);

  if (!circle) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <div className="text-5xl mb-4">🔍</div>
        <h2 className="text-xl font-bold text-heading mb-2">Circle not found</h2>
        <button onClick={() => navigate("/circles")} className="gege-btn-primary mt-3">Back to Circles</button>
      </div>
    );
  }

  const circlePosts = [...MOCK_POSTS.filter((p) => p.circleId === circle.id), ...extraPosts];

  const handleJoin = () => {
    setIsJoined(!isJoined);
    toast.success(isJoined ? `Left ${circle.name}` : `Joined ${circle.name}! Welcome! 🎉`);
  };

  const handleNewPost = (postData: { type: string; content: string; tags: string[] }) => {
    const newPost: Post = {
      id: `p${Date.now()}`,
      authorId: MOCK_USER.id,
      authorName: MOCK_USER.name,
      authorNameBn: MOCK_USER.namebn,
      authorAvatar: MOCK_USER.avatar,
      authorInstitution: MOCK_USER.institution,
      authorVerified: MOCK_USER.verified,
      circleId: circle.id,
      circleName: circle.name,
      content: postData.content,
      type: postData.type as Post["type"],
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false,
      isSaved: false,
      createdAt: "Just now",
      tags: postData.tags,
    };
    setExtraPosts([newPost, ...extraPosts]);
    setActiveTab("feed");
  };

  const handlePollVote = (pollId: string, optIdx: number) => {
    if (pollStates[pollId] !== null) return;
    setPollStates((prev) => ({ ...prev, [pollId]: optIdx }));
    setPollData((prev) =>
      prev.map((p) =>
        p.id === pollId
          ? {
            ...p,
            options: p.options.map((o, i) => (i === optIdx ? { ...o, votes: o.votes + 1 } : o)),
            totalVotes: p.totalVotes + 1,
          }
          : p
      )
    );
    toast.success("Vote cast! / ভোট দেওয়া হয়েছে ✓");
  };

  return (
    <div className="page-enter min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center gap-3 px-4 h-14">
          <button
            onClick={() => navigate("/circles")}
            className="p-2 rounded-xl hover:bg-muted transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center flex-shrink-0"
          >
            <ArrowLeft size={20} className="text-heading" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-heading truncate text-base">{circle.name}</h1>
            <p className="text-xs text-muted-foreground">{formatNumber(circle.members)} members</p>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                setIsNotified(!isNotified);
                toast.success(isNotified ? "Notifications off" : "Notifications on");
              }}
              className={cn(
                "p-2 rounded-xl transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center",
                isNotified ? "bg-brand-900/10 text-brand-900" : "text-muted-foreground hover:bg-muted"
              )}
            >
              <Bell
                size={18}
                className={isNotified ? 'text-brand-900' : 'text-muted-foreground'}
                fill={isNotified ? 'currentColor' : 'none'}
              />
            </button>
            <button
              onClick={() => toast.success("Link copied! / লিংক কপি হয়েছে")}
              className="p-2 rounded-xl text-muted-foreground hover:bg-muted transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <Share2 size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Circle Cover */}
      <div className={cn("relative h-36 bg-gradient-to-br flex items-end", circle.coverGradient)}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative px-5 pb-4 flex items-end gap-4 w-full">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl border-2 border-white/30 shadow-lg">
            {circle.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-white font-extrabold text-lg leading-tight">{circle.name}</h2>
              {circle.isPrivate && (
                <span className="flex items-center gap-1 text-xs text-white/80 bg-white/20 px-2 py-0.5 rounded-full">
                  <Lock size={10} /> Private
                </span>
              )}
            </div>
            <p className="text-white/70 text-xs font-bengali">{circle.namebn}</p>
          </div>
        </div>
      </div>

      {/* Circle Info Bar */}
      <div className="bg-white border-b border-border px-5 py-3">
        <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{circle.description}</p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <Users size={12} className="text-brand-900" />
            <strong className="text-heading">{formatNumber(circle.members)}</strong> members
          </span>
          <span className="flex items-center gap-1">
            <BarChart3 size={12} className="text-highlight-500" />
            <strong className="text-heading">{formatNumber(circle.posts)}</strong> posts
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {circle.tags.map((tag) => (
            <span key={tag} className="text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-full">#{tag}</span>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleJoin}
            className={cn(
              "flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-150 active:scale-95",
              isJoined
                ? "bg-muted text-muted-foreground hover:bg-red-50 hover:text-red-500"
                : "bg-brand-900 text-white hover:bg-brand-950 shadow-sm"
            )}
          >
            {isJoined ? "✓ Joined / যোগ দিয়েছেন" : "Join Circle / যোগ দিন"}
          </button>
          {isJoined && (
            <button
              onClick={() => setShowCreatePost(true)}
              className="flex items-center gap-2 gege-btn-orange px-4 text-sm"
            >
              <PenSquare size={15} />
              Post
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-14 z-30 bg-white border-b border-border px-4">
        <div className="flex gap-1 overflow-x-auto scrollbar-none">
          {CIRCLE_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-shrink-0 px-4 py-3 text-sm font-semibold border-b-2 transition-colors",
                activeTab === tab.id
                  ? "border-highlight-500 text-brand-900"
                  : "border-transparent text-muted-foreground hover:text-heading"
              )}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] font-bengali block text-inherit opacity-70 leading-tight">{tab.labelbn}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4 mobile-safe-bottom">

        {/* FEED TAB */}
        {activeTab === "feed" && (
          <>
            {/* Create post prompt */}
            {isJoined && (
              <button
                onClick={() => setShowCreatePost(true)}
                className="w-full gege-card p-3 flex items-center gap-3 text-left hover:shadow-md transition-shadow"
              >
                <img
                  src={MOCK_USER.avatar}
                  alt="You"
                  className="w-10 h-10 rounded-full object-cover border-2 border-border flex-shrink-0"
                />
                <div className="flex-1 bg-muted rounded-xl px-4 py-2.5 text-sm text-muted-foreground">
                  Share something with this circle... / কিছু শেয়ার করুন...
                </div>
                <PenSquare size={18} className="text-brand-900 flex-shrink-0" />
              </button>
            )}

            {circlePosts.length > 0 ? (
              <div className="space-y-4">
                {circlePosts.map((post) => (
                  <PostCard key={post.id} post={post} showCircle={false} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-5xl mb-3">📭</div>
                <h3 className="font-bold text-heading mb-1">No posts yet</h3>
                <p className="text-sm text-muted-foreground mb-4">Be the first to post in this circle!</p>
                {isJoined && (
                  <button onClick={() => setShowCreatePost(true)} className="gege-btn-primary text-sm">
                    Create First Post
                  </button>
                )}
              </div>
            )}
          </>
        )}

        {/* ANNOUNCEMENTS TAB */}
        {activeTab === "announcements" && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Pin size={16} className="text-brand-900" />
              <h2 className="section-title text-base">Pinned Announcements</h2>
            </div>
            {MOCK_ANNOUNCEMENTS.map((ann) => (
              <div
                key={ann.id}
                className={cn(
                  "gege-card p-4",
                  ann.important && "border-l-4 border-l-highlight-500"
                )}
              >
                <button
                  onClick={() => setExpandedAnnouncement(expandedAnnouncement === ann.id ? null : ann.id)}
                  className="w-full text-left"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-heading text-sm leading-snug flex-1">{ann.title}</h3>
                    {expandedAnnouncement === ann.id
                      ? <ChevronUp size={16} className="text-muted-foreground flex-shrink-0 mt-0.5" />
                      : <ChevronDown size={16} className="text-muted-foreground flex-shrink-0 mt-0.5" />
                    }
                  </div>
                  <p className="text-xs font-bengali text-muted-foreground mt-0.5">{ann.titlebn}</p>
                </button>

                {expandedAnnouncement === ann.id && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{ann.body}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-brand-900 flex items-center justify-center">
                          <Crown size={12} className="text-white" />
                        </div>
                        <span className="text-xs font-semibold text-brand-900">{ann.postedBy}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{ann.time}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* POLLS TAB */}
        {activeTab === "polls" && (
          <div className="space-y-4">
            <h2 className="section-title text-base flex items-center gap-2">
              <BarChart3 size={18} className="text-highlight-500" />
              Active Polls / পোল
            </h2>
            {pollData.map((poll) => {
              const voted = pollStates[poll.id];
              const total = poll.options.reduce((s, o) => s + o.votes, 0) || 1;
              return (
                <div key={poll.id} className="gege-card p-4">
                  <h3 className="font-bold text-heading mb-0.5 text-sm">{poll.question}</h3>
                  <p className="text-xs font-bengali text-muted-foreground mb-4">{poll.questionbn}</p>

                  <div className="space-y-2">
                    {poll.options.map((opt, i) => {
                      const pct = Math.round((opt.votes / total) * 100);
                      const isChosen = voted === i;
                      return (
                        <button
                          key={i}
                          onClick={() => handlePollVote(poll.id, i)}
                          disabled={voted !== null || poll.endsIn === "Ended"}
                          className={cn(
                            "w-full text-left relative overflow-hidden rounded-xl border h-11 transition-all",
                            voted === null && poll.endsIn !== "Ended" ? "hover:border-brand-900/40 cursor-pointer" : "cursor-default",
                            isChosen ? "border-brand-900 bg-brand-900/5" : "border-border"
                          )}
                        >
                          {voted !== null && (
                            <div
                              className={cn("absolute inset-y-0 left-0 transition-all duration-700", isChosen ? "bg-brand-900/15" : "bg-muted")}
                              style={{ width: `${pct}%` }}
                            />
                          )}
                          <div className="relative flex items-center justify-between px-3 h-full">
                            <span className={cn("text-sm", isChosen ? "font-semibold text-brand-900" : "text-heading")}>{opt.text}</span>
                            {voted !== null && (
                              <span className={cn("text-xs font-bold ml-2", isChosen ? "text-brand-900" : "text-muted-foreground")}>
                                {pct}%
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <BarChart3 size={12} />
                      {formatNumber(total)} votes
                    </span>
                    <span className={cn(
                      "font-semibold px-2 py-0.5 rounded-full",
                      poll.endsIn === "Ended"
                        ? "bg-muted text-muted-foreground"
                        : "bg-success-600/10 text-success-600"
                    )}>
                      {poll.endsIn === "Ended" ? "Ended" : `Ends in ${poll.endsIn}`}
                    </span>
                  </div>
                </div>
              );
            })}

            {isJoined && (
              <button
                onClick={() => toast.info("Poll creation coming soon! / শীঘ্রই আসছে")}
                className="w-full gege-btn-ghost border border-dashed border-brand-900/30 text-sm"
              >
                + Create a Poll / পোল তৈরি করুন
              </button>
            )}
          </div>
        )}

        {/* MEMBERS TAB */}
        {activeTab === "members" && (
          <div className="space-y-4">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Total", value: formatNumber(circle.members), color: "text-brand-900" },
                { label: "Online", value: "1.2K", color: "text-success-600" },
                { label: "New this week", value: "+240", color: "text-highlight-500" },
              ].map((s) => (
                <div key={s.label} className="gege-card p-3 text-center">
                  <div className={cn("text-lg font-extrabold", s.color)}>{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Admins & Mods */}
            <div>
              <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">
                Admins & Moderators
              </h3>
              <div className="space-y-2">
                {MOCK_MEMBERS.filter((m) => m.role !== "member").map((member) => {
                  const roleBadge = ROLE_BADGES[member.role];
                  const RoleIcon = roleBadge.icon;
                  return (
                    <div key={member.id} className="gege-card p-3 flex items-center gap-3">
                      <div className="relative flex-shrink-0">
                        <img src={member.avatar} alt={member.name} className="w-12 h-12 rounded-full object-cover border-2 border-border" />
                        {member.verified && (
                          <CheckCircle2 size={14} className="absolute -bottom-0.5 -right-0.5 text-brand-900 bg-white rounded-full" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-semibold text-sm text-heading">{member.name}</span>
                          <span className={cn("flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full", roleBadge.color, roleBadge.bg)}>
                            <RoleIcon size={10} />
                            {roleBadge.label}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{member.institution}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-sm font-bold text-highlight-500">{formatNumber(member.reputation)}</div>
                        <div className="text-[10px] text-muted-foreground">rep</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* All Members */}
            <div>
              <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">
                Members · {formatNumber(circle.members)}
              </h3>
              <div className="space-y-2">
                {MOCK_MEMBERS.map((member) => (
                  <div key={member.id} className="gege-card p-3 flex items-center gap-3">
                    <div className="relative flex-shrink-0">
                      <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full object-cover border-2 border-border" />
                      {member.verified && (
                        <CheckCircle2 size={13} className="absolute -bottom-0.5 -right-0.5 text-brand-900 bg-white rounded-full" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="font-semibold text-sm text-heading">{member.name}</span>
                      <p className="text-xs text-muted-foreground truncate">{member.institution}</p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Star size={11} className="text-highlight-500" />
                      <span className="text-xs font-bold text-heading">{formatNumber(member.reputation)}</span>
                    </div>
                  </div>
                ))}
                <button className="w-full py-3 text-sm font-semibold text-brand-900 border border-brand-900/20 rounded-xl hover:bg-brand-900/5 transition-colors">
                  Load More Members / আরও সদস্য দেখুন
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <CreatePostModal
          circleName={circle.name}
          onClose={() => setShowCreatePost(false)}
          onPost={handleNewPost}
        />
      )}
    </div>
  );
}
