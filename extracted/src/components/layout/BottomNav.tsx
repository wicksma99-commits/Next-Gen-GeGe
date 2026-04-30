import { Home, Users, BookOpen, User, PlusCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { icon: Home, label: "Home", labelbn: "হোম", path: "/" },
  { icon: Users, label: "Circles", labelbn: "সার্কেল", path: "/circles" },
  { icon: PlusCircle, label: "Create", labelbn: "তৈরি", path: "/create-post" },
  { icon: BookOpen, label: "Study", labelbn: "পড়াশোনা", path: "/study" },
  { icon: User, label: "Profile", labelbn: "প্রোফাইল", path: "/profile" },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNav = (path: string) => {
    navigate(path);
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  };

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-t border-border shadow-2xl safe-bottom-padded lg:hidden dark:bg-card/95 dark:border-border dark:shadow-black/20 supports-[backdrop-filter:blur(20px)]:bg-background/95" 
      role="navigation" 
      aria-label="Mobile bottom navigation"
    >
      <div className="flex items-center justify-around py-2.5 px-2 pb-safe-bottom">
        {NAV_ITEMS.map(({ icon: Icon, label, labelbn, path }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => handleNav(path)}
              className={cn(
                "relative flex flex-col items-center gap-0.5 p-2 min-w-[64px] flex-1 rounded-2xl transition-all duration-200 hover:bg-accent active:scale-[0.96] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background group",
                isActive 
                  ? "bg-gradient-to-b from-brand-500 to-brand-600 text-white shadow-card-lg hover:shadow-card-lg active:shadow-card" 
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/80 dark:hover:bg-accent/70 hover:shadow-md"
              )}
              aria-current={isActive ? "page" : undefined}
              aria-label={`${label} (${labelbn})`}
            >
              <div className={cn("relative z-10 transition-all", isActive && "scale-110")}>
                <Icon
                  size={24}
                  strokeWidth={isActive ? 2.8 : 2}
                  className={cn(
                    "transition-all duration-200 drop-shadow-sm",
                    isActive ? "stroke-white drop-shadow-lg" : "stroke-current group-hover:scale-105"
                  )}
                />
              </div>
              {/* Active gradient overlay */}
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-t from-highlight-400/20 to-brand-500/20 rounded-2xl animate-in slide-in-up-50 blur-sm" />
              )}
              <span className={cn(
                "text-[10px] font-semibold leading-tight relative z-10 mt-0.5 px-1",
                isActive ? "bg-gradient-to-r from-white/90 to-white bg-clip-text text-transparent drop-shadow-sm" : "text-muted-foreground/90 group-hover:text-foreground/95"
              )}>
                {labelbn}
              </span>
              {/* Active indicator */}
              {isActive && (
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-highlight-400 rounded-full shadow-lg ring-2 ring-background animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
