import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft, ThumbsUp, ThumbsDown, CheckCircle2, CheckCircle,
  Eye, MessageSquare, Share2, Bookmark, Send, Bold, Italic,
  Code, Link, Trophy, Crown, Star, Medal, Clock, Tag,
  ChevronDown, ChevronUp, BarChart3, Users
} from "lucide-react";
import { MOCK_QA, MOCK_USER } from "@/constants/mockData";
import { cn, formatNumber } from "@/lib/utils";
import { toast } from "sonner";

// ─── Mock answers ───────────────────────────────────────────────────────────

const MOCK_ANSWERS = [
  {
    id: "ans1",
    authorName: "Fatema Khanam",
    authorNameBn: "ফাতেমা খানম",
    authorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b4e0?w=80&h=80&fit=crop&crop=face",
    authorInstitution: "University of Dhaka",
    authorVerified: true,
    authorReputation: 2840,
    authorAnswers: 312,
    content: `**Lenz's Law** states that the direction of an induced current is always such that it **opposes the change in magnetic flux** that caused it.

**Simple Example — Falling Magnet:**
Imagine dropping a bar magnet (N-pole down) through a copper ring:

1. As the magnet falls **toward** the ring → flux through the ring **increases** (downward)
2. By Lenz's Law, the induced current must **oppose this increase** → it creates a magnetic field **upward** inside the ring
3. Using the right-hand rule → current flows **counter-clockwise** when viewed from above
4. This induced current creates a force that **repels** the falling magnet → slowing it down

**Memory trick:** Think "Lenz = Opposition". Whatever change is happening, the induced effect fights it. This is why electromagnetic braking works in trains! 🚂

In formula form: EMF = **−dΦ/dt** (the negative sign IS Lenz's Law)`,
    upvotes: 234,
    downvotes: 3,
    isAccepted: true,
    createdAt: "5h ago",
    isUpvoted: false,
    isDownvoted: false,
    comments: [
      { id: "c1", author: "Mim Begum", text: "This example made it SO clear, thank you! 🙏", time: "4h ago" },
      { id: "c2", author: "Tanvir H.", text: "The formula note is a great touch. Bookmarked!", time: "3h ago" },
    ],
  },
  {
    id: "ans2",
    authorName: "Mehedi Hassan",
    authorNameBn: "মেহেদী হাসান",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    authorInstitution: "BUET",
    authorVerified: true,
    authorReputation: 1920,
    authorAnswers: 198,
    content: `**Lenz's Law — বাংলায় সহজ ব্যাখ্যা:**

লেঞ্জের সূত্র বলে: আবিষ্ট তড়িৎ প্রবাহ সর্বদা এমন দিকে হয় যে, এটি তার কারণকেই বাধা দেয়।

**উদাহরণ — ইলেকট্রিক বাল্ব + চুম্বক:**
- একটি কুণ্ডলীর কাছে চুম্বক আনলে → ফ্লাক্স বাড়ে → আবিষ্ট তড়িৎ তৈরি হয়
- এই তড়িৎ এমন দিকে হয় যে চুম্বককে **বিকর্ষণ** করে (আসতে বাধা দেয়)
- চুম্বক সরালে → ফ্লাক্স কমে → আবিষ্ট তড়িৎ এখন চুম্বককে **আকর্ষণ** করে (যেতে বাধা দেয়)

**সারাংশ:** যা হচ্ছে তার বিপরীতটাই হয়। এটাই লেঞ্জের সূত্র!

This is essentially **conservation of energy** in action — you can never get free energy from electromagnetic induction.`,
    upvotes: 156,
    downvotes: 1,
    isAccepted: false,
    createdAt: "6h ago",
    isUpvoted: true,
    isDownvoted: false,
    comments: [],
  },
  {
    id: "ans3",
    authorName: "Rahim Uddin",
    authorNameBn: "রহিম উদ্দিন",
    authorAvatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&h=80&fit=crop&crop=face",
    authorInstitution: "University of Dhaka",
    authorVerified: true,
    authorReputation: 1240,
    authorAnswers: 87,
    content: `Quick visual analogy: Think of Lenz's Law like a **stubborn door**.

If you push it open → it pushes back
If you pull it closed → it resists closing

The magnetic flux is your push/pull, and the induced current's magnetic field is the door's resistance.

**HSC Board Exam Tips:**
- The question almost always asks you to "determine the direction of induced current"
- Draw the coil, mark flux direction, then use right-hand rule with Lenz's opposition in mind
- Common mistake: Students forget the **negative sign** in Faraday's equation means opposition`,
    upvotes: 89,
    downvotes: 0,
    isAccepted: false,
    createdAt: "3h ago",
    isUpvoted: false,
    isDownvoted: false,
    comments: [
      { id: "c3", author: "Nasrin A.", text: "The door analogy is genius! Easy to remember.", time: "2h ago" },
    ],
  },
];

// ─── Subject Leaderboard ─────────────────────────────────────────────────────

const SUBJECT_LEADERBOARD = [
  { rank: 1, name: "Fatema Khanam", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b4e0?w=60&h=60&fit=crop&crop=face", answers: 312, reputation: 2840, badge: "🥇" },
  { rank: 2, name: "Mehedi Hassan", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face", answers: 198, reputation: 1920, badge: "🥈" },
  { rank: 3, name: "Rahim Uddin", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&h=80&fit=crop&crop=face", answers: 87, reputation: 1240, badge: "🥉" },
  { rank: 4, name: "Sadia Islam", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face", answers: 74, reputation: 980, badge: "⭐" },
  { rank: 5, name: "Nasrin Akter", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&h=60&fit=crop&crop=face", answers: 61, reputation: 840, badge: "⭐" },
];

// ─── Format markdown-lite ────────────────────────────────────────────────────

function renderContent(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    // Bold
    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={j} className="font-bold text-heading">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
    if (line.startsWith("**") && line.endsWith("**") && line.split("**").length === 3) {
      return <p key={i} className="font-bold text-heading mt-2">{line.slice(2, -2)}</p>;
    }
    if (line === "") return <div key={i} className="h-2" />;
    return <p key={i} className="leading-relaxed">{parts}</p>;
  });
}

// ─── Answer Card ─────────────────────────────────────────────────────────────

interface AnswerCardProps {
  answer: typeof MOCK_ANSWERS[0];
  isAuthor: boolean;
  onAccept: (id: string) => void;
  hasAccepted: boolean;
}

function AnswerCard({ answer, isAuthor, onAccept, hasAccepted }: AnswerCardProps) {
  const [upvotes, setUpvotes] = useState(answer.upvotes);
  const [downvotes, setDownvotes] = useState(answer.downvotes);
  const [voteState, setVoteState] = useState<"up" | "down" | null>(
    answer.isUpvoted ? "up" : answer.isDownvoted ? "down" : null
  );
  const [saved, setSaved] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(answer.comments);

  const handleVote = (dir: "up" | "down") => {
    if (voteState === dir) {
      // undo
      if (dir === "up") {
        setUpvotes((v) => v - 1);
      } else {
        setDownvotes((v) => v - 1);
      }
      setVoteState(null);
    } else {
      if (voteState === "up") setUpvotes((v) => v - 1);
      if (voteState === "down") setDownvotes((v) => v - 1);
      if (dir === "up") {
        setUpvotes((v) => v + 1);
      } else {
        setDownvotes((v) => v + 1);
      }
      setVoteState(dir);
    }
  };

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    setComments([...comments, { id: `c${Date.now()}`, author: "Rahim Uddin", text: commentText.trim(), time: "Just now" }]);
    setCommentText("");
  };

  return (
    <div className={cn(
      "gege-card overflow-hidden transition-all duration-300",
      answer.isAccepted && "ring-2 ring-[#059669] ring-offset-1"
    )}>
      {/* Accepted Banner */}
      {answer.isAccepted && (
        <div className="bg-success-600 px-4 py-2 flex items-center gap-2">
          <CheckCircle size={14} className="text-white" />
          <span className="text-white text-xs font-bold">Accepted Answer / গৃহীত উত্তর</span>
        </div>
      )}

      <div className="p-4">
        {/* Author */}
        <div className="flex items-start gap-3 mb-4">
          <div className="relative flex-shrink-0">
            <img src={answer.authorAvatar} alt={answer.authorName} className="w-11 h-11 rounded-full object-cover border-2 border-border" />
            {answer.authorVerified && (
              <CheckCircle2 size={14} className="absolute -bottom-0.5 -right-0.5 text-brand-900 bg-white rounded-full" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-bold text-sm text-heading">{answer.authorName}</span>
              {answer.authorVerified && (
                <span className="verified-badge"><CheckCircle2 size={10} /> Verified</span>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-0.5 truncate">{answer.authorInstitution}</p>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs text-highlight-500 font-semibold flex items-center gap-1">
                <Star size={10} /> {formatNumber(answer.authorReputation)} rep
              </span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <MessageSquare size={10} /> {answer.authorAnswers} answers
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock size={10} /> {answer.createdAt}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="text-sm text-foreground space-y-1 mb-4 leading-relaxed pl-1">
          {renderContent(answer.content)}
        </div>

        {/* Actions Row */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-2">
            {/* Upvote / Downvote */}
            <div className="flex items-center gap-1 bg-muted rounded-xl overflow-hidden">
              <button
                onClick={() => handleVote("up")}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 text-sm font-semibold transition-all min-h-[40px] hover:bg-success-600/10",
                  voteState === "up" ? "text-success-600" : "text-muted-foreground"
                )}
              >
                <ThumbsUp
                  size={14}
                  className={voteState === "up" ? 'text-success-600' : 'text-muted-foreground'}
                  fill={voteState === "up" ? 'currentColor' : 'none'}
                />
                <span className="text-xs">{formatNumber(upvotes)}</span>
              </button>
              <div className="w-px h-5 bg-border" />
              <button
                onClick={() => handleVote("down")}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 text-sm font-semibold transition-all min-h-[40px] hover:bg-red-50",
                  voteState === "down" ? "text-danger-600" : "text-muted-foreground"
                )}
              >
                <ThumbsDown
                  size={14}
                  className={voteState === "down" ? 'text-danger-600' : 'text-muted-foreground'}
                  fill={voteState === "down" ? 'currentColor' : 'none'}
                />
                <span className="text-xs">{downvotes > 0 ? downvotes : ""}</span>
              </button>
            </div>

            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-muted-foreground hover:bg-muted text-sm transition-colors min-h-[40px]"
            >
              <MessageSquare size={14} />
              <span className="text-xs">{comments.length > 0 ? comments.length : "Comment"}</span>
            </button>

            <button
              onClick={() => { setSaved(!saved); toast.success(saved ? "Removed from saved" : "Answer saved!"); }}
              className={cn(
                "p-2 rounded-xl transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center hover:bg-muted",
                saved ? "text-brand-900" : "text-muted-foreground"
              )}
            >
              <Bookmark
                size={14}
                className={saved ? 'text-brand-900' : 'text-muted-foreground'}
                fill={saved ? 'currentColor' : 'none'}
              />
            </button>
          </div>

          {/* Accept button (only for question author, not already accepted elsewhere) */}
          {isAuthor && !answer.isAccepted && (
            <button
              onClick={() => onAccept(answer.id)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border-2 border-success-600/30 text-success-600 hover:bg-success-600/10 transition-all min-h-[40px]"
            >
              <CheckCircle size={14} />
              Accept / গ্রহণ করুন
            </button>
          )}
        </div>

        {/* Comments */}
        {showComments && (
          <div className="mt-3 pt-3 border-t border-border space-y-2">
            {comments.map((c) => (
              <div key={c.id} className="flex items-start gap-2 text-xs">
                <div className="w-5 h-5 rounded-full bg-brand-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[8px] font-bold text-brand-900">{c.author[0]}</span>
                </div>
                <div className="flex-1 bg-muted rounded-xl px-3 py-2">
                  <span className="font-semibold text-heading">{c.author}: </span>
                  <span className="text-foreground">{c.text}</span>
                </div>
                <span className="text-muted-foreground mt-2 flex-shrink-0">{c.time}</span>
              </div>
            ))}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex-1 flex items-center gap-2 bg-muted rounded-xl px-3 py-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
                  placeholder="Add a comment..."
                  className="flex-1 text-xs bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                />
                <button onClick={handleAddComment} disabled={!commentText.trim()} className={cn("transition-colors", commentText.trim() ? "text-brand-900" : "text-muted-foreground")}>
                  <Send size={12} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Answer Composer ─────────────────────────────────────────────────────────

function AnswerComposer({ onSubmit }: { onSubmit: (text: string) => void }) {
  const [text, setText] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const textareaId = "answer-textarea";

  const insertFormatting = (before: string, after: string) => {
    const el = document.getElementById(textareaId) as HTMLTextAreaElement;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = text.slice(start, end);
    const newText = text.slice(0, start) + before + (selected || "text") + after + text.slice(end);
    setText(newText);
    setTimeout(() => { el.focus(); el.setSelectionRange(start + before.length, start + before.length + (selected || "text").length); }, 0);
  };

  const FORMAT_BTNS = [
    { icon: Bold, label: "Bold", action: () => insertFormatting("**", "**") },
    { icon: Italic, label: "Italic", action: () => insertFormatting("_", "_") },
    { icon: Code, label: "Code", action: () => insertFormatting("`", "`") },
    { icon: Link, label: "Link", action: () => insertFormatting("[", "](url)") },
  ];

  const handleSubmit = () => {
    if (!text.trim()) { toast.error("Please write your answer first"); return; }
    onSubmit(text.trim());
    setText("");
    setIsExpanded(false);
    toast.success("Answer posted! / উত্তর পোস্ট হয়েছে 🎉");
  };

  return (
    <div className="gege-card overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-3 p-4 text-left"
      >
        <img src={MOCK_USER.avatar} alt="You" className="w-10 h-10 rounded-full object-cover border-2 border-brand-900/20 flex-shrink-0" />
        {!isExpanded ? (
          <div className="flex-1 bg-muted rounded-xl px-4 py-2.5 text-sm text-muted-foreground">
            Write your answer... / আপনার উত্তর লিখুন...
          </div>
        ) : (
          <div className="flex-1">
            <p className="font-bold text-heading text-sm">Your Answer / আপনার উত্তর</p>
            <p className="text-xs text-muted-foreground">Help the community with a clear explanation</p>
          </div>
        )}
        {isExpanded ? <ChevronUp size={16} className="text-muted-foreground flex-shrink-0" /> : <ChevronDown size={16} className="text-muted-foreground flex-shrink-0" />}
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 space-y-3">
          {/* Formatting Toolbar */}
          <div className="flex items-center gap-1 p-1.5 bg-muted rounded-xl">
            {FORMAT_BTNS.map(({ icon: Icon, label, action }) => (
              <button
                key={label}
                onClick={action}
                title={label}
                className="p-2 rounded-lg text-muted-foreground hover:bg-white hover:text-brand-900 hover:shadow-sm transition-all min-h-[36px] min-w-[36px] flex items-center justify-center"
              >
                <Icon size={14} />
              </button>
            ))}
            <div className="flex-1" />
            <span className="text-[10px] text-muted-foreground px-2">Markdown supported</span>
          </div>

          {/* Textarea */}
          <textarea
            id={textareaId}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={"Explain clearly. You can use **bold**, `code`, and lists.\n\nবাংলায় লেখাও সম্পূর্ণ গ্রহণযোগ্য।"}
            rows={8}
            className="w-full text-sm text-foreground placeholder:text-muted-foreground outline-none resize-none bg-muted/50 border border-border rounded-xl px-4 py-3 leading-relaxed focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900/30 transition-all"
          />

          {/* Tips */}
          <div className="bg-brand-900/5 rounded-xl p-3 text-xs text-brand-900 space-y-1">
            <p className="font-semibold mb-1">Tips for a great answer:</p>
            <p>• Be specific and give examples where possible</p>
            <p>• Use **bold** for key terms</p>
            <p>• You can write in Bangla, English, or both</p>
          </div>

          {/* Submit */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{text.length} characters</span>
            <div className="flex gap-2">
              <button onClick={() => setIsExpanded(false)} className="px-4 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-muted transition-colors min-h-[44px]">
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={!text.trim()}
                className={cn(
                  "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all min-h-[44px]",
                  text.trim()
                    ? "bg-brand-900 text-white hover:bg-brand-950 active:scale-95 shadow-sm"
                    : "bg-muted text-muted-foreground cursor-not-allowed"
                )}
              >
                <Send size={14} />
                Post Answer / উত্তর দিন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Leaderboard Panel ───────────────────────────────────────────────────────

function LeaderboardPanel({ subject }: { subject: string }) {
  return (
    <div className="gege-card p-4 sticky top-20">
      <div className="flex items-center gap-2 mb-4">
        <Trophy size={18} className="text-highlight-500" />
        <div>
          <h3 className="font-bold text-heading text-sm">Top Answerers</h3>
          <p className="text-xs text-muted-foreground">{subject} community</p>
        </div>
      </div>

      <div className="space-y-3">
        {SUBJECT_LEADERBOARD.map((person) => (
          <div key={person.rank} className="flex items-center gap-2.5">
            <span className="text-base w-6 text-center flex-shrink-0">{person.badge}</span>
            <div className="relative flex-shrink-0">
              <img src={person.avatar} alt={person.name} className="w-9 h-9 rounded-full object-cover border-2 border-border" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-heading truncate">{person.name}</p>
              <p className="text-[10px] text-muted-foreground">{person.answers} answers</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xs font-bold text-highlight-500">{formatNumber(person.reputation)}</p>
              <p className="text-[10px] text-muted-foreground">rep</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-border">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Users size={12} />
          <span>14,200 students in Physics community</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
          <BarChart3 size={12} />
          <span>9,800 questions answered</span>
        </div>
        <button className="w-full mt-3 py-2 rounded-xl text-xs font-semibold text-brand-900 border border-brand-900/20 hover:bg-brand-900/5 transition-colors">
          Join Physics Community →
        </button>
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function QADetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const qa = MOCK_QA.find((q) => q.id === id);

  const [answers, setAnswers] = useState(MOCK_ANSWERS);
  const [questionUpvoted, setQuestionUpvoted] = useState(qa?.upvotes ?? 0);
  const [isQuestionUpvoted, setIsQuestionUpvoted] = useState(false);
  const [questionSaved, setQuestionSaved] = useState(false);
  const [sortBy, setSortBy] = useState<"votes" | "newest">("votes");

  if (!qa) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <div className="text-5xl mb-4">🔍</div>
        <h2 className="text-xl font-bold text-heading mb-2">Question not found</h2>
        <button onClick={() => navigate("/study")} className="gege-btn-primary mt-3">Back to Study</button>
      </div>
    );
  }

  const sortedAnswers = [...answers].sort((a, b) => {
    if (a.isAccepted) return -1;
    if (b.isAccepted) return 1;
    if (sortBy === "votes") return b.upvotes - a.upvotes;
    return 0;
  });

  const handleAccept = (answerId: string) => {
    setAnswers((prev) => prev.map((ans) => ({ ...ans, isAccepted: ans.id === answerId })));
    toast.success("Answer accepted! / উত্তর গৃহীত হয়েছে ✓");
  };

  const handleNewAnswer = (text: string) => {
    const newAns = {
      id: `ans${Date.now()}`,
      authorName: MOCK_USER.name,
      authorNameBn: MOCK_USER.namebn,
      authorAvatar: MOCK_USER.avatar,
      authorInstitution: MOCK_USER.institution,
      authorVerified: MOCK_USER.verified,
      authorReputation: MOCK_USER.reputation,
      authorAnswers: 87,
      content: text,
      upvotes: 0,
      downvotes: 0,
      isAccepted: false,
      createdAt: "Just now",
      isUpvoted: false,
      isDownvoted: false,
      comments: [],
    };
    setAnswers([...answers, newAns]);
  };

  const handleQuestionUpvote = () => {
    setIsQuestionUpvoted(!isQuestionUpvoted);
    setQuestionUpvoted((v) => (isQuestionUpvoted ? v - 1 : v + 1));
  };

  return (
    <div className="page-enter min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center gap-3 px-4 h-14">
          <button
            onClick={() => navigate("/study")}
            className="p-2 rounded-xl hover:bg-muted transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center flex-shrink-0"
          >
            <ArrowLeft size={20} className="text-heading" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-heading truncate text-sm leading-tight">Question Detail</h1>
            <p className="text-xs text-muted-foreground">{qa.subject} · {qa.level}</p>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => { setQuestionSaved(!questionSaved); toast.success(questionSaved ? "Removed from saved" : "Question saved!"); }}
              className={cn("p-2 rounded-xl transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center hover:bg-muted", questionSaved ? "text-brand-900" : "text-muted-foreground")}
            >
              <Bookmark
                size={18}
                className={questionSaved ? 'text-brand-900' : 'text-muted-foreground'}
                fill={questionSaved ? 'currentColor' : 'none'}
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

      {/* Desktop layout */}
      <div className="lg:flex lg:gap-6 lg:px-6 lg:pt-6 lg:max-w-5xl lg:mx-auto">

        {/* Main column */}
        <div className="flex-1 min-w-0 space-y-4 p-4 lg:p-0">

          {/* ── QUESTION CARD ── */}
          <div className="gege-card p-5">
            {/* Meta badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs bg-brand-900/10 text-brand-900 font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                <Tag size={10} /> {qa.subject}
              </span>
              <span className="text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-full">{qa.level}</span>
              {qa.solved && (
                <span className="text-xs bg-success-600/10 text-success-600 font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle size={11} /> Solved
                </span>
              )}
            </div>

            {/* Question text */}
            <h2 className="text-lg font-extrabold text-heading leading-snug mb-4">{qa.question}</h2>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {qa.tags.map((tag) => (
                <span key={tag} className="text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-full">#{tag}</span>
              ))}
            </div>

            {/* Author + stats row */}
            <div className="flex items-center gap-3 pt-3 border-t border-border">
              <div className="relative flex-shrink-0">
                <img src={qa.authorAvatar} alt={qa.authorName} className="w-10 h-10 rounded-full object-cover border-2 border-border" />
                {qa.authorVerified && <CheckCircle2 size={13} className="absolute -bottom-0.5 -right-0.5 text-brand-900 bg-white rounded-full" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-heading">{qa.authorName}</span>
                  {qa.authorVerified && <span className="verified-badge"><CheckCircle2 size={10} /> Verified</span>}
                </div>
                <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={10} /> {qa.createdAt}</span>
              </div>
              {/* Stats */}
              <div className="flex items-center gap-3 text-xs text-muted-foreground flex-shrink-0">
                <span className="flex items-center gap-1"><Eye size={12} /> {formatNumber(qa.views)}</span>
                <span className="flex items-center gap-1"><MessageSquare size={12} /> {answers.length}</span>
              </div>
            </div>

            {/* Question upvote + actions */}
            <div className="flex items-center gap-2 mt-3">
              <button
                onClick={handleQuestionUpvote}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all min-h-[40px] border",
                  isQuestionUpvoted
                    ? "bg-success-600/10 border-[#059669]/30 text-success-600"
                    : "bg-muted border-transparent text-muted-foreground hover:border-[#059669]/30 hover:text-success-600"
                )}
              >
                <ThumbsUp size={14} fill={isQuestionUpvoted ? "#059669" : "none"} />
                <span>{formatNumber(questionUpvoted)}</span>
                <span className="text-xs">Helpful</span>
              </button>
            </div>
          </div>

          {/* ── ANSWERS HEADER ── */}
          <div className="flex items-center justify-between">
            <h2 className="section-title text-base flex items-center gap-2">
              <MessageSquare size={16} className="text-brand-900" />
              {answers.length} Answers / উত্তর
            </h2>
            <div className="flex items-center gap-1 bg-muted rounded-xl p-1">
              {(["votes", "newest"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSortBy(s)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all capitalize",
                    sortBy === s ? "bg-white text-brand-900 shadow-sm" : "text-muted-foreground"
                  )}
                >
                  {s === "votes" ? "Top Votes" : "Newest"}
                </button>
              ))}
            </div>
          </div>

          {/* ── ANSWERS LIST ── */}
          <div className="space-y-4">
            {sortedAnswers.map((answer) => (
              <AnswerCard
                key={answer.id}
                answer={answer}
                isAuthor={true}
                onAccept={handleAccept}
                hasAccepted={answers.some((a) => a.isAccepted)}
              />
            ))}
          </div>

          {/* ── ANSWER COMPOSER ── */}
          <div className="pt-2">
            <h3 className="section-title mb-3 flex items-center gap-2">
              <PenSquare size={16} className="text-highlight-500" />
              Your Answer / আপনার উত্তর
            </h3>
            <AnswerComposer onSubmit={handleNewAnswer} />
          </div>

          {/* mobile safe bottom */}
          <div className="mobile-safe-bottom" />
        </div>

        {/* ── SIDEBAR (desktop only) ── */}
        <aside className="hidden lg:block w-72 flex-shrink-0 space-y-4">
          <LeaderboardPanel subject={qa.subject} />

          {/* Related questions */}
          <div className="gege-card p-4">
            <h3 className="font-bold text-heading text-sm mb-3 flex items-center gap-2">
              <MessageSquare size={14} className="text-brand-900" />
              Related Questions
            </h3>
            <div className="space-y-2">
              {[
                "What is Faraday's Law of Electromagnetic Induction?",
                "How does electromagnetic braking work?",
                "Difference between Lenz's Law and Fleming's rule?",
              ].map((q, i) => (
                <button
                  key={i}
                  onClick={() => navigate("/study/qa/q1")}
                  className="w-full text-left text-xs text-brand-900 hover:underline py-1.5 border-b border-border last:border-0 leading-snug"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// needed import
function PenSquare({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}
