import { useState } from "react";
import { Users, Lock } from "lucide-react";
import type { Circle } from "@/types";
import { cn, formatNumber } from "@/lib/utils";
import { CIRCLE_TYPE_COLORS } from "@/constants/mockData";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/contexts/UserContext";
import { useNotifications } from "@/contexts/notificationsCore";

interface CircleCardProps {
  circle: Circle;
  variant?: "default" | "compact";
}

export default function CircleCard({ circle, variant = "default" }: CircleCardProps) {
  const { isJoined, joinCircle, leaveCircle } = useUser();
  const { addNotification } = useNotifications();
  const joined = isJoined(circle.id);
  const typeColor = CIRCLE_TYPE_COLORS[circle.type] || "bg-muted text-muted-foreground";
  const navigate = useNavigate();

  const handleJoinLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (joined) {
      leaveCircle(circle.id);
    } else {
      joinCircle(circle.id);
      addNotification({
        type: "circle",
        title: `Welcome to ${circle.name}! 🎉`,
        message: `You've joined ${circle.name}. Start exploring posts and connecting with fellow students.`,
        actionUrl: `/circles/${circle.id}`,
      });
    }
  };

  if (variant === "compact") {
    // Keyboard navigation for card
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        navigate(`/circles/${circle.id}`);
      }
    };
    return (
      <div
        className="gege-card-interactive p-3 flex items-center gap-3"
        onClick={() => navigate(`/circles/${circle.id}`)}
        onKeyDown={handleKeyDown}
        role="button"
        aria-label={`View details for ${circle.name}`}
        tabIndex={0}
      >
        <div
          className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 bg-gradient-to-br", circle.coverGradient)}
        >
          {circle.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-heading dark:text-brand-50 truncate">{circle.name}</h3>
          <div className="flex items-center gap-1 mt-0.5">
            <Users size={11} className="text-muted-foreground dark:text-muted-foreground" />
            <span className="text-xs text-muted-foreground dark:text-muted-foreground">{formatNumber(circle.members)}</span>
          </div>
        </div>
        <button
          onClick={handleJoinLeave}
          className={cn(
            "text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-150 min-h-[32px] active:scale-95 flex-shrink-0",
            joined
              ? "bg-muted text-muted-foreground hover:bg-red-50 hover:text-red-500 dark:bg-brand-900/20 dark:hover:bg-danger-900/30 dark:hover:text-danger-300"
              : "bg-brand-900 text-white hover:bg-brand-950 dark:bg-brand-800 dark:hover:bg-brand-700"
          )}
          aria-pressed={joined}
          aria-label={joined ? "Leave circle" : "Join circle"}
        >
          {joined ? "Joined" : "Join"}
        </button>
      </div>
    );
  }

  // Keyboard navigation for default card
  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigate(`/circles/${circle.id}`);
    }
  };
  return (
    <div
      className="gege-card-hover overflow-hidden"
      onClick={() => navigate(`/circles/${circle.id}`)}
      onKeyDown={handleCardKeyDown}
      role="button"
      aria-label={`View details for ${circle.name}`}
      tabIndex={0}
    >
      {/* Cover */}
      <div className={cn("h-20 bg-gradient-to-br relative flex items-end p-3", circle.coverGradient)}>
        <span className="text-3xl">{circle.icon}</span>
        {circle.isPrivate && (
          <span className="absolute top-2 right-2 bg-black/30 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1 dark:bg-black/50">
            <Lock size={10} /> Private
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-heading dark:text-brand-50 leading-tight line-clamp-2">{circle.name}</h3>
            <p className="text-xs text-muted-foreground font-bengali mt-0.5 line-clamp-1">{circle.namebn}</p>
          </div>
          <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full capitalize flex-shrink-0", typeColor)}>
            {circle.type}
          </span>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{circle.description}</p>

        <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users size={12} />
            {formatNumber(circle.members)} members
          </span>
          <span>·</span>
          <span>{formatNumber(circle.posts)} posts</span>
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {circle.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
              #{tag}
            </span>
          ))}
        </div>

        <button
          onClick={handleJoinLeave}
          className={cn(
            "w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 active:scale-95",
            joined
              ? "bg-muted text-muted-foreground hover:bg-red-50 hover:text-red-500"
              : "bg-brand-900 text-white hover:bg-brand-950 shadow-card"
          )}
          aria-pressed={joined}
          aria-label={joined ? "Leave circle" : "Join circle"}
        >
          {joined ? "✓ Joined / যোগ দিয়েছেন" : "Join Circle / যোগ দিন"}
        </button>
      </div>
    </div>
  );
}
