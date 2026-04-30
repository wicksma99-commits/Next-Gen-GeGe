import { MoreVertical, Heart } from "lucide-react";
import type { User } from "@/types";

interface MockCommentProps {
  comment: {
    id: string;
    author: Pick<User, "name" | "avatar">;
    content: string;
    createdAt: string;
    likes: number;
  };
}

export default function MockComment({ comment }: MockCommentProps) {
  return (
    <div className="p-3 border rounded-xl bg-muted/30">
      <div className="flex items-start gap-3">
        <img 
          src={comment.author.avatar} 
          alt={comment.author.name}
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="font-semibold text-sm text-heading">{comment.author.name}</span>
            <span className="text-xs text-muted-foreground">· {comment.createdAt}</span>
          </div>
          <p className="text-sm text-foreground leading-relaxed mb-2">{comment.content}</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <button className="flex items-center gap-1 hover:text-brand-900">
              <Heart size={12} className="fill-none" />
              {comment.likes}
            </button>
            <button className="p-1 rounded hover:bg-muted">
              <MoreVertical size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
