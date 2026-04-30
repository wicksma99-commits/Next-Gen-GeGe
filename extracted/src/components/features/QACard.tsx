import { ThumbsUp, MessageSquare, Eye, CheckCircle2, CheckCircle } from "lucide-react";
import type { QAPost } from "@/types";
import { cn, formatNumber } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

interface QACardProps {
  qa: QAPost;
}

export default function QACard({ qa }: QACardProps) {
  const navigate = useNavigate();
  return (
    <div className="gege-card-interactive p-4" onClick={() => navigate(`/study/qa/${qa.id}`)}>
      <div className="flex items-start gap-3">
<img
          src={qa.authorAvatar}
          alt={qa.authorName}
          className="w-9 h-9 rounded-full object-cover flex-shrink-0"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-sm font-semibold text-heading dark:text-brand-50">{qa.authorName}</span>
            {qa.authorVerified && <CheckCircle2 size={13} className="text-brand-900 dark:text-brand-300" />}
            <span className="text-xs text-muted-foreground dark:text-muted-foreground">· {qa.createdAt}</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 mb-2">
            <span className="text-xs bg-brand-900/10 text-brand-900 dark:bg-brand-900/30 dark:text-brand-200 font-medium px-2 py-0.5 rounded-full">{qa.subject}</span>
            <span className="text-xs bg-muted text-muted-foreground dark:bg-brand-900/20 dark:text-muted-foreground px-2 py-0.5 rounded-full">{qa.level}</span>
            {qa.solved && (
              <span className="text-xs bg-success-600/10 text-success-600 dark:bg-success-900/30 dark:text-success-300 font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle size={10} /> Solved
              </span>
            )}
          </div>
          <p className="text-sm text-foreground dark:text-brand-50 leading-relaxed mb-3">{qa.question}</p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {qa.tags.map((tag) => (
              <span key={tag} className="text-xs bg-muted text-muted-foreground dark:bg-brand-900/20 dark:text-muted-foreground px-2 py-0.5 rounded-full">#{tag}</span>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground dark:text-muted-foreground">
            <span className="flex items-center gap-1">
              <ThumbsUp size={13} />
              {formatNumber(qa.upvotes)}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare size={13} />
              {qa.answers} answers
            </span>
            <span className="flex items-center gap-1">
              <Eye size={13} />
              {formatNumber(qa.views)} views
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
