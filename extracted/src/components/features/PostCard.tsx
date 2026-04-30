import { useState } from "react";
import { toast } from "sonner";
import { Heart, MessageCircle, Share2, Bookmark, CheckCircle2, BarChart3, ChevronDown, ChevronUp, Send } from "lucide-react";
import type { Post, Comment } from "@/types";
import { MOCK_COMMENTS } from "@/constants/mockData";
import { cn, formatNumber } from "@/lib/utils";

interface PostCardProps {
  post: Post;
  showCircle?: boolean;
}

const TYPE_STYLES: Record<string, { bg: string; text: string; label: string; labelbn: string }> = {
  question: { bg: "bg-highlight-500/10 border-highlight-500/30", text: "text-highlight-500", label: "Q&A", labelbn: "প্রশ্ন" },
  resource: { bg: "bg-success-500/10 border-success-500/30", text: "text-success-500", label: "Resource", labelbn: "রিসোর্স" },
  opportunity: { bg: "bg-brand-500/10 border-brand-500/30", text: "text-brand-500", label: "Opportunity", labelbn: "সুযোগ" },
  event: { bg: "bg-info-500/10 border-info-500/30", text: "text-info-500", label: "Event", labelbn: "ইভেন্ট" },
  poll: { bg: "bg-warning-400/10 border-warning-400/30", text: "text-warning-400", label: "Poll", labelbn: "পোল" },
  text: { bg: "", text: "", label: "", labelbn: "" },
};

const REACTIONS = [
  { id: "like", emoji: "❤️", label: "Like", color: "text-danger-600", bg: "bg-red-50", activeColor: "text-danger-600" },
  { id: "love", emoji: "😍", label: "Love", color: "text-highlight-500", bg: "bg-orange-50", activeColor: "text-highlight-500" },
  { id: "insightful", emoji: "💡", label: "Insightful", color: "text-amber-500", bg: "bg-amber-50", activeColor: "text-amber-500" },
];

export default function PostCard({ post, showCircle = true }: PostCardProps) {
  const [activeReaction, setActiveReaction] = useState<string | null>(post.isLiked ? "like" : null);
  const [reactionCounts, setReactionCounts] = useState({ like: post.likes, love: 0, insightful: 0 });
  const [saved, setSaved] = useState(post.isSaved);
  const [showReactionPicker, setShowReactionPicker] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [expandedReplies, setExpandedReplies] = useState<string[]>([]);
  const [commentCount, setCommentCount] = useState<number>(post.comments);
  const [pollVoted, setPollVoted] = useState<number | null>(null);
  const [pollOptions, setPollOptions] = useState(post.poll?.options || []);

  const typeStyle = TYPE_STYLES[post.type];
  const totalPollVotes = pollOptions.reduce((sum, o) => sum + o.votes, 0) || 1;

  const handleReaction = (reactionId: string) => {
    setShowReactionPicker(false);
    if (activeReaction === reactionId) {
      setReactionCounts((prev) => ({ ...prev, [reactionId]: prev[reactionId as keyof typeof prev] - 1 }));
      setActiveReaction(null);
    } else {
      if (activeReaction) {
        setReactionCounts((prev) => ({ ...prev, [activeReaction]: prev[activeReaction as keyof typeof prev] - 1 }));
      }
      setReactionCounts((prev) => ({ ...prev, [reactionId]: prev[reactionId as keyof typeof prev] + 1 }));
      setActiveReaction(reactionId);
    }
  };

  const handlePollVote = (idx: number) => {
    if (pollVoted !== null) return;
    const updated = pollOptions.map((opt, i) => (i === idx ? { ...opt, votes: opt.votes + 1 } : opt));
    setPollOptions(updated);
    setPollVoted(idx);
  };

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    toast.success("Comment added!");
    setCommentText("");
    setCommentCount((c) => c + 1);
  };

  const currentReaction = REACTIONS.find((r) => r.id === activeReaction);
  const totalReactions = reactionCounts.like + reactionCounts.love + reactionCounts.insightful;

  return (
    <article
      className="group/card hover:shadow-card-hover active:shadow-card transition-all duration-200 p-4 border border-border/50 hover:border-brand-500/30 rounded-2xl relative overflow-hidden hover:-translate-y-0.5"
      role="article"
      aria-labelledby="post-header"
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="relative flex-shrink-0">
          <img
            src={post.authorAvatar}
            alt={post.authorName}
            className="w-12 h-12 rounded-2xl object-cover ring-2 ring-background/50 shadow-md hover:shadow-card-hover group-hover/card:ring-brand-500/30 transition-all duration-200"
            loading="lazy"
          />
          {post.authorVerified && (
            <div className="absolute -bottom-1 -right-1 bg-background p-0.5 rounded-full shadow-md border-2 border-background ring-brand-500 ring-2">
              <CheckCircle2 size={14} className="text-brand-500" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 id="post-header" className="font-bold text-sm text-heading truncate group-hover/card:text-brand-900">{post.authorName}</h3>
            {post.authorVerified && (
              <span className="text-xs bg-brand-500/10 text-brand-500 px-2 py-0.5 rounded-full font-semibold flex items-center gap-1 animate-pulse">
                <CheckCircle2 size={10} /> Verified
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-2">
            <span className="">{post.authorInstitution}</span>
            {showCircle && (
              <>
                <span>·</span>
                <button
                  className="font-medium text-highlight-500 hover:text-highlight-600 hover:underline transition-colors font-bengali"
                  aria-label={`View ${post.circleName} circle`}
                >
                  {post.circleName}
                </button>
              </>
            )}
            <span>·</span>
            <time dateTime={post.createdAt} className="">{post.createdAt}</time>
          </div>
        </div>
        {typeStyle.label && (
          <span
            className={cn(
              "text-xs font-bold px-3 py-1.5 rounded-full flex-shrink-0 shadow-sm border backdrop-blur-sm animate-in slide-in-up-100",
              typeStyle.bg,
              typeStyle.text,
              "ring-1 ring-current/20"
            )}
            aria-label={typeStyle.label}
          >
            {typeStyle.labelbn}
          </span>
        )}
      </div>

      {/* Content */}
      <p className="text-sm text-foreground leading-relaxed whitespace-pre-line mb-3">{post.content}</p>

      {/* Poll */}
      {post.poll && (
        <div className="space-y-2 mb-3">
          {pollOptions.map((opt, i) => {
            const pct = Math.round((opt.votes / totalPollVotes) * 100);
            const isVoted = pollVoted === i;
            return (
              <button
                key={i}
                onClick={() => handlePollVote(i)}
                className={cn(
                  "w-full text-left relative overflow-hidden rounded-xl border h-10 transition-all",
                  pollVoted !== null ? "cursor-default" : "hover:border-brand-900/40 cursor-pointer",
                  isVoted ? "border-brand-900" : "border-border"
                )}
              >
                <div
                  className={cn("absolute inset-y-0 left-0 transition-all duration-700", isVoted ? "bg-brand-900/20" : "bg-brand-900/8")}
                  style={{ width: pollVoted !== null ? `${pct}%` : "0%" }}
                />
                <div className="relative flex items-center justify-between px-3 h-full">
                  <span className={cn("text-sm font-medium", isVoted ? "text-brand-900 font-semibold" : "text-heading")}>{opt.text}</span>
                  {pollVoted !== null && <span className="text-xs font-bold text-brand-900">{pct}%</span>}
                </div>
              </button>
            );
          })}
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground px-1">
            <BarChart3 size={12} />
            <span>{formatNumber(totalPollVotes)} votes {pollVoted !== null ? "· You voted" : "· Tap to vote"}</span>
          </div>
        </div>
      )}

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {post.tags.map((tag) => (
            <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Reaction counts summary */}
      {totalReactions > 0 && (
        <div className="flex items-center gap-1 mb-2 px-1">
          <div className="flex -space-x-0.5">
            {reactionCounts.like > 0 && <span className="text-sm">❤️</span>}
            {reactionCounts.love > 0 && <span className="text-sm">😍</span>}
            {reactionCounts.insightful > 0 && <span className="text-sm">💡</span>}
          </div>
          <span className="text-xs text-muted-foreground ml-1">{formatNumber(totalReactions)}</span>
          <span className="flex-1" />
          {commentCount > 0 && (
            <span className="text-xs text-muted-foreground">{formatNumber(commentCount)} comments</span>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-2.5 border-t border-border">
        <div className="flex items-center gap-0.5">
          {/* Reaction button with picker */}
          <div className="relative">
            <button
              onMouseEnter={() => setShowReactionPicker(true)}
              onMouseLeave={() => setShowReactionPicker(false)}
              onClick={() => handleReaction(activeReaction || "like")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 min-h-[40px] hover:bg-muted active:scale-95",
                activeReaction ? REACTIONS.find((r) => r.id === activeReaction)?.color : "text-muted-foreground"
              )}
            >
              {currentReaction ? (
                <span className="text-base leading-none">{currentReaction.emoji}</span>
              ) : (
                <Heart size={16} />
              )}
              <span className="text-xs">
                {currentReaction ? currentReaction.label : "Like"}
              </span>
            </button>

            {/* Reaction picker popup */}
            {showReactionPicker && (
              <div
                onMouseEnter={() => setShowReactionPicker(true)}
                onMouseLeave={() => setShowReactionPicker(false)}
                className="absolute bottom-full left-0 mb-2 bg-white rounded-2xl shadow-xl border border-border p-2 flex gap-1 z-20 animate-in fade-in zoom-in-95 duration-150"
              >
                {REACTIONS.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => handleReaction(r.id)}
                    className={cn(
                      "flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all hover:scale-110 active:scale-95",
                      activeReaction === r.id ? `${r.bg} ${r.color}` : "hover:bg-muted"
                    )}
                  >
                    <span className="text-xl">{r.emoji}</span>
                    <span className="text-[10px] text-muted-foreground">{r.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-muted-foreground hover:bg-muted transition-colors min-h-[40px]"
          >
            <MessageCircle size={16} />
            <span className="text-xs">{formatNumber(commentCount)}</span>
          </button>

          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-muted-foreground hover:bg-muted transition-colors min-h-[40px]">
            <Share2 size={16} />
            <span className="text-xs">{formatNumber(post.shares)}</span>
          </button>
        </div>

        <button
          onClick={() => setSaved(!saved)}
          className={cn(
            "p-2 rounded-xl transition-all duration-150 min-h-[40px] min-w-[40px] flex items-center justify-center hover:bg-muted active:scale-95",
            saved ? "text-brand-900" : "text-muted-foreground"
          )}
        >
          <Bookmark
            size={16}
            className={saved ? "text-brand-900" : "text-muted-foreground"}
            fill={saved ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-3 pt-3 border-t border-border space-y-3">
          {/* Mock comments */}
          <div className="space-y-3">
            {MOCK_COMMENTS.slice(0, 3).map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <img
                  src={comment.authorAvatar}
                  alt={comment.authorName}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-border"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="font-semibold text-sm text-heading">{comment.authorName}</span>
                    <span className="text-xs text-muted-foreground">· {comment.createdAt}</span>
                  </div>
                  <p className="text-sm text-foreground mb-2">{comment.content}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <button className="flex items-center gap-1 hover:text-brand-900 transition-colors">
                      <Heart size={12} fill={comment.isLiked ? "currentColor" : "none"} />
                      {formatNumber(comment.likes)}
                    </button>
                    <span className="">{formatNumber(comment.replies)} replies</span>
                  </div>
                </div>
              </div>
            ))}
            {commentCount > 3 && (
              <button className="text-xs text-brand-900 font-medium hover:underline">
                View all {formatNumber(commentCount)} comments
              </button>
            )}
          </div>

          {/* Comment input */}
          <div className="flex items-start gap-2">
            <img
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&h=80&fit=crop&crop=face"
              alt="You"
              className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-border"
            />
            <div className="flex-1 flex items-center gap-2 bg-muted rounded-xl px-3 py-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
                placeholder="Write a comment... / মন্তব্য করুন..."
                className="flex-1 text-sm bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
              <button
                onClick={handleAddComment}
                disabled={!commentText.trim()}
                className={cn(
                  "p-1 rounded-lg transition-all",
                  commentText.trim() ? "text-brand-900 hover:bg-brand-900/10" : "text-muted-foreground"
                )}
              >
                <Send size={14} />
              </button>
            </div>
          </div>

        </div>
      )}

    </article>
  );
}
