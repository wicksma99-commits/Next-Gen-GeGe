import { useState } from "react";
import { Trophy, Zap, Flame, TrendingUp, Target, Award, Crown, Star, Lock, Unlock } from "lucide-react";
import TopBar from "@/components/layout/TopBar";

const LEADERBOARD_CATEGORIES = [
  { id: "reputation", label: "Reputation", icon: Trophy },
  { id: "activity", label: "Activity", icon: Flame },
  { id: "contributions", label: "Contributions", icon: TrendingUp },
  { id: "mentors", label: "Top Mentors", icon: Award },
];

const MOCK_LEADERBOARD = [
  { rank: 1, name: "Rahim Uddin", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&h=80&fit=crop&crop=face", points: 4520, badge: "👑 Legend", verified: true },
  { rank: 2, name: "Fatema Khanam", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b4e0?w=80&h=80&fit=crop&crop=face", points: 4230, badge: "⭐ Elite", verified: true },
  { rank: 3, name: "Karim Rahman", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face", points: 3890, badge: "🚀 Rising", verified: true },
  { rank: 4, name: "Sadia Islam", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face", points: 3420, badge: "💎 Premium", verified: true },
  { rank: 5, name: "Tamim Iqbal", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face", points: 3100, badge: "🌟 Active", verified: false },
];

export default function LeaderboardPage() {
  const [activeCategory, setActiveCategory] = useState("reputation");

  return (
    <div className="page-enter">
      <TopBar title="Leaderboard / লিডারবোর্ড" />

      {/* Hero Section */}
      <div className="relative overflow-hidden h-32">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex items-center px-4">
          <div>
            <h1 className="text-white font-extrabold text-xl">Community Champions</h1>
            <p className="text-yellow-100 text-xs">Compete, earn rewards, and climb the ranks</p>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="px-4 py-4 border-b border-border">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {LEADERBOARD_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
                activeCategory === cat.id
                  ? "bg-yellow-500 text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <cat.icon size={16} />
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Leaderboard List */}
      <div className="p-4">
        <div className="space-y-2">
          {MOCK_LEADERBOARD.map((user) => (
            <div
              key={user.rank}
              className={`gege-card p-4 flex items-center gap-4 ${
                user.rank === 1 ? "bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200" : ""
              }`}
            >
              {/* Rank */}
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                user.rank === 1 ? "bg-yellow-500" :
                user.rank === 2 ? "bg-gray-400" :
                user.rank === 3 ? "bg-orange-400" :
                "bg-gray-300"
              }`}>
                {user.rank === 1 ? "👑" : user.rank === 2 ? "🥈" : user.rank === 3 ? "🥉" : user.rank}
              </div>

              {/* User Info */}
              <div className="flex items-center gap-3 flex-1">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-yellow-200"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-heading">{user.name}</h3>
                    {user.verified && <Star size={14} className="text-yellow-500 fill-yellow-500" />}
                  </div>
                  <p className="text-xs text-muted-foreground">{user.badge}</p>
                </div>
              </div>

              {/* Points */}
              <div className="text-right">
                <Zap size={20} className="text-yellow-500 ml-auto mb-1" />
                <div className="font-bold text-heading">{user.points.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">points</div>
              </div>
            </div>
          ))}
        </div>

        {/* Your Rank */}
        <div className="mt-6 gege-card p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Your Current Rank</p>
              <h3 className="text-2xl font-bold text-heading">#42 out of 500K</h3>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Next Rank</p>
              <p className="text-lg font-bold text-blue-600">+120 points needed</p>
            </div>
          </div>
          <div className="w-full bg-muted rounded-full h-2 mt-4">
            <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: "78%" }} />
          </div>
        </div>

        {/* Rewards */}
        <div className="mt-6">
          <h3 className="font-bold text-heading mb-3">🎁 Rewards System</h3>
          <div className="grid grid-cols-1 gap-3">
            {[
              { points: "500+", reward: "Silver Badge", icon: "🥈", unlocked: true },
              { points: "1000+", reward: "Gold Badge", icon: "🥇", unlocked: true },
              { points: "2000+", reward: "Platinum Badge", icon: "💎", unlocked: false },
              { points: "5000+", reward: "Legend Status", icon: "👑", unlocked: false },
            ].map((reward, idx) => (
              <div key={idx} className="gege-card p-3 flex items-center gap-3">
                <div className="text-2xl">{reward.icon}</div>
                <div className="flex-1">
                  <p className="font-semibold text-heading">{reward.reward}</p>
                  <p className="text-xs text-muted-foreground">{reward.points} points</p>
                </div>
                {reward.unlocked ? (
                  <Unlock size={16} className="text-green-600" />
                ) : (
                  <Lock size={16} className="text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}