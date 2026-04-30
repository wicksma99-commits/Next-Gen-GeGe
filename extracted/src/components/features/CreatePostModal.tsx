import { useState, useRef, useEffect } from "react";
import { X, Image, Link, FileText, HelpCircle, AlignLeft, ChevronDown, Send, Paperclip } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface CreatePostModalProps {
  circleName: string;
  onClose: () => void;
  onPost: (post: { type: string; content: string; tags: string[] }) => void;
}

const POST_TYPES = [
  {
    id: "text",
    label: "Post",
    labelbn: "পোস্ট",
    icon: AlignLeft,
    color: "text-brand-900",
    bg: "bg-brand-900/10",
    placeholder: "Share something with your circle... / সার্কেলে কিছু শেয়ার করুন...",
  },
  {
    id: "question",
    label: "Question",
    labelbn: "প্রশ্ন",
    icon: HelpCircle,
    color: "text-highlight-500",
    bg: "bg-highlight-500/10",
    placeholder: "Ask a question... / প্রশ্ন করুন...",
  },
  {
    id: "resource",
    label: "Resource",
    labelbn: "রিসোর্স",
    icon: FileText,
    color: "text-success-600",
    bg: "bg-success-600/10",
    placeholder: "Share notes, links, or files... / নোট, লিংক বা ফাইল শেয়ার করুন...",
  },
];

const SUGGESTED_TAGS = [
  "Notes", "Question", "Help", "Resource", "Exam", "Assignment", "Project",
  "Discussion", "Announcement", "Motivation", "HSC", "BCS", "University",
];

export default function CreatePostModal({ circleName, onClose, onPost }: CreatePostModalProps) {
  const [postType, setPostType] = useState("text");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [linkInput, setLinkInput] = useState("");
  const [showLink, setShowLink] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const activeType = POST_TYPES.find((t) => t.id === postType)!;

  // Focus trap for accessibility
  useEffect(() => {
    const focusableSelectors = [
      'button', 'input', 'textarea', '[tabindex]:not([tabindex="-1"])'
    ];
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && modalRef.current) {
        const focusableEls = modalRef.current.querySelectorAll<HTMLElement>(focusableSelectors.join(','));
        const focusable = Array.from(focusableEls).filter(el => !el.hasAttribute('disabled'));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (textareaRef.current) textareaRef.current.focus();
  }, []);

  const handleAddTag = (tag: string) => {
    const clean = tag.trim().replace(/^#/, "");
    if (!clean) return;
    if (tags.includes(clean)) {
      setError("Duplicate tag.");
      return;
    }
    if (tags.length >= 5) {
      setError("Tag limit reached (max 5).");
      return;
    }
    setTags([...tags, clean]);
    setTagInput("");
    setError(null);
  };

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddTag(tagInput);
    }
    if (e.key === "Backspace" && !tagInput && tags.length > 0) {
      setTags(tags.slice(0, -1));
    }
  };

  const validateLink = (link: string) => {
    if (!link) return true;
    try {
      new URL(link);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async () => {
    if (!content.trim()) {
      setError("Content cannot be empty.");
      return;
    }
    if (tags.length > 5) {
      setError("You can only add up to 5 tags.");
      return;
    }
    if (showLink && linkInput && !validateLink(linkInput)) {
      setError("Invalid link format.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await Promise.resolve(onPost({ type: postType, content: content.trim(), tags }));
      toast.success("Post shared! / পোস্ট শেয়ার হয়েছে 🎉");
      onClose();
    } catch (e) {
      setError("Failed to share post. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const autoResize = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="create-post-title">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close modal"
        tabIndex={-1}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative bg-white rounded-t-3xl sm:rounded-2xl w-full sm:max-w-lg shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
        tabIndex={-1}
        aria-labelledby="create-post-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border flex-shrink-0">
          <div>
            <h2 id="create-post-title" className="text-lg font-bold text-heading">Create Post</h2>
            <p className="text-xs text-muted-foreground">
              in <span className="text-highlight-500 font-semibold">{circleName}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-muted transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Close"
          >
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1">
          {/* Post Type Selector */}
          <div className="flex gap-2 px-5 pt-4 pb-3">
            {POST_TYPES.map((type, idx) => (
              <button
                key={type.id}
                onClick={() => setPostType(type.id)}
                className={cn(
                  "flex-1 flex flex-col items-center gap-1 py-3 px-2 rounded-2xl border-2 transition-all duration-150",
                  postType === type.id
                    ? `border-current ${type.color} ${type.bg}`
                    : "border-border text-muted-foreground hover:border-muted-foreground/40"
                )}
                aria-pressed={postType === type.id}
                tabIndex={0}
              >
                <type.icon size={18} />
                <span className="text-xs font-bold leading-none">{type.label}</span>
                <span className="text-[10px] font-bengali opacity-70 leading-none">{type.labelbn}</span>
              </button>
            ))}
          </div>

          {/* Author row */}
          <div className="flex items-center gap-3 px-5 pb-3">
            <img
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&h=80&fit=crop&crop=face"
              alt="You"
              className="w-10 h-10 rounded-full object-cover border-2 border-brand-900/20 flex-shrink-0"
            />
            <div>
              <p className="text-sm font-semibold text-heading">Rahim Uddin</p>
              <div className="flex items-center gap-1">
                <span className="text-xs text-muted-foreground">Posting to</span>
                <span className="text-xs font-medium text-brand-900 bg-brand-900/10 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                  {circleName} <ChevronDown size={10} />
                </span>
              </div>
            </div>
          </div>

          {/* Text area */}
          <div className="px-5">
            <textarea
              ref={textareaRef}
              value={content}
              onChange={autoResize}
              placeholder={activeType.placeholder}
              rows={4}
              className="w-full text-sm text-foreground placeholder:text-muted-foreground outline-none resize-none bg-transparent leading-relaxed min-h-[120px]"
              autoFocus
              maxLength={1000}
              aria-label="Post content"
              required
            />
          </div>

          {/* Link attachment */}
          {showLink && (
            <div className="px-5 pb-3">
              <div className="flex items-center gap-2 bg-muted rounded-xl px-3 py-2.5">
                <Link size={14} className="text-muted-foreground flex-shrink-0" />
                <input
                  type="url"
                  value={linkInput}
                  onChange={(e) => setLinkInput(e.target.value)}
                  placeholder="Paste a link / লিংক পেস্ট করুন"
                  className="flex-1 text-sm bg-transparent outline-none text-heading placeholder:text-muted-foreground"
                  aria-label="Link input"
                />
                {linkInput && (
                  <button onClick={() => setLinkInput("")}>
                    <X size={14} className="text-muted-foreground" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="px-5 pb-3">
            <div className="flex flex-wrap gap-1.5 mb-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 text-xs bg-brand-900/10 text-brand-900 font-semibold px-2.5 py-1 rounded-full"
                >
                  #{tag}
                  <button onClick={() => setTags(tags.filter((t) => t !== tag))}>
                    <X size={10} />
                  </button>
                </span>
              ))}
              {tags.length < 5 && (
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  placeholder={tags.length === 0 ? "Add tags... / ট্যাগ যোগ করুন" : "+ tag"}
                  className="text-xs outline-none bg-transparent text-muted-foreground placeholder:text-muted-foreground/60 min-w-[80px]"
                  aria-label="Add tag"
                />
              )}
            </div>
            {/* Suggested tags */}
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_TAGS.filter((t) => !tags.includes(t)).slice(0, 6).map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleAddTag(tag)}
                  className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full hover:bg-brand-900/10 hover:text-brand-900 transition-colors"
                >
                  +{tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Error display inside body */}
        {error && (
          <div className="px-5 pb-3">
            <p className="text-sm bg-destructive/10 text-destructive border border-destructive/20 rounded-xl px-3 py-2">
              {error}
            </p>
          </div>
        )}
        
        {/* Bottom toolbar */}
        <div className="border-t border-border px-5 py-3 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
                <button
                  onClick={() => setShowLink(!showLink)}
                  className={cn(
                    "p-2.5 rounded-xl transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center",
                    showLink ? "bg-brand-900/10 text-brand-900" : "text-muted-foreground hover:bg-muted"
                  )}
                  title="Add link"
                  aria-pressed={showLink}
                  aria-label={showLink ? "Remove link input" : "Add link input"}
                >
                  <Link size={18} />
                </button>
              <button
                className="p-2.5 rounded-xl text-muted-foreground hover:bg-muted transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                title="Add image"
              >
                <Image size={18} />
              </button>
              <button
                className="p-2.5 rounded-xl text-muted-foreground hover:bg-muted transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                title="Attach file"
              >
                <Paperclip size={18} />
              </button>
              <span className="text-xs text-muted-foreground ml-1">
                {content.length}/1000
              </span>
            </div>
            <button
              onClick={handleSubmit}
              disabled={!content.trim() || loading}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-150 min-h-[44px]",
                content.trim() && !loading
                  ? "bg-brand-900 text-white hover:bg-brand-950 active:scale-95 shadow-sm"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              )}
              aria-busy={loading}
              aria-label="Submit post"
            >
              {loading ? (
                <span className="loader mr-2" aria-label="Loading" />
              ) : (
                <Send size={14} />
              )}
              {loading ? "Posting..." : "Post / পোস্ট করুন"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
