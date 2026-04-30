import { Search, Menu, Home, Users, BookOpen, Briefcase, User, TrendingUp, Award, Calendar, UserPlus } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import logoImg from "@/assets/logo.jpg";
import NotificationsPanel from "@/components/NotificationsPanel";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { icon: Home, label: "Home", labelbn: "হোম", path: "/" },
  { icon: Users, label: "Circles", labelbn: "সার্কেল", path: "/circles" },
  { icon: UserPlus, label: "Connections", labelbn: "সংযোগ", path: "/connections" },
  { icon: BookOpen, label: "Study & Q&A", labelbn: "পড়াশোনা", path: "/study" },
  { icon: Briefcase, label: "Opportunities", labelbn: "সুযোগ", path: "/opportunities" },
  { icon: Calendar, label: "Events", labelbn: "ইভেন্ট", path: "/events" },
  { icon: Award, label: "Scholarships", labelbn: "বৃত্তি", path: "/scholarships" },
  { icon: User, label: "My Profile", labelbn: "প্রোফাইল", path: "/profile" },
];

interface TopBarProps {
  title?: string;
  showSearch?: boolean;
  showLogo?: boolean;
}

export default function TopBar({ title, showSearch = true, showLogo = false }: TopBarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border shadow-sm supports-[backdrop-filter:blur(20px)]:bg-background/95" role="banner">
      <div className="flex items-center gap-3 px-4 h-14">
        {showLogo ? (
          <button 
            onClick={() => navigate("/")} 
            className="flex items-center gap-2 p-2 rounded-xl hover:bg-muted transition-all duration-200 group active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            aria-label="Go to GeGe home"
          >
            <img 
              src={logoImg} 
              alt="GeGe Logo" 
              className="w-8 h-8 object-contain flex-shrink-0 group-hover:scale-105 transition-transform duration-200" 
            />
            <span className="text-lg font-extrabold bg-gradient-to-r from-brand-900 via-brand-800 to-brand-900 bg-clip-text text-transparent tracking-tight hidden sm:inline">GeGe</span>
            <span className="text-xs font-bold bg-gradient-to-r from-highlight-500 to-highlight-400 bg-clip-text text-transparent px-1.5 py-0.5 rounded-full border border-highlight-200">β</span>
          </button>
        ) : (
          <h1 className="text-lg font-bold text-heading flex-1 sr-only sm:not-sr-only">{title}</h1>
        )}

        <div className="flex-1" />

        {showSearch && (
          <button
            onClick={() => navigate("/search")}
            className="gege-input flex-1 max-w-[200px] flex items-center gap-2.5 text-sm cursor-pointer group p-2.5 rounded-xl hover:shadow-card-hover hover:bg-accent hover:shadow-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 active:scale-[0.98]"
            aria-label="Open search"
          >
            <Search size={16} className="text-muted-foreground group-hover:text-foreground shrink-0 transition-colors" />
            <span className="truncate text-muted-foreground/90 group-hover:text-foreground font-bengali">Search GeGe / জিজি খুঁজুন</span>
            {/* Search shortcut hint */}
            <kbd className="hidden sm:flex items-center gap-0.5 ml-auto text-[10px] bg-muted px-1.5 py-0.5 rounded text-muted-foreground/70">
              <span>⌘</span><span>K</span>
            </kbd>
          </button>
        )}

        {/* Mobile Menu */}
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger asChild>
            <button 
              className="flex items-center justify-center w-10 h-10 rounded-xl hover:bg-accent hover:shadow-md transition-all duration-200 lg:hidden focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 p-2 active:scale-[0.97]" 
              aria-label="Open navigation menu"
            >
              <Menu size={20} className="transition-transform active:rotate-90" />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 p-0 border-r-brand-200 bg-background shadow-2xl">
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-3 p-6 border-b border-border bg-gradient-to-r from-brand-50 to-highlight-50">
                <img src={logoImg} alt="" className="w-10 h-10 rounded-2xl object-cover shadow-lg ring-2 ring-brand-200" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-extrabold bg-gradient-to-r from-brand-900 to-brand-700 bg-clip-text text-transparent">GeGe</span>
                    <span className="text-xs font-bold bg-gradient-to-r from-highlight-400 to-highlight-500 bg-clip-text text-transparent px-2 py-0.5 rounded-full border border-highlight-200">β</span>
                  </div>
                  <span className="text-xs text-muted-foreground font-bengali mt-0.5 block leading-tight">বাংলাদেশের স্টুডেন্ট কমিউনিটি</span>
                </div>
              </div>

              <nav className="flex flex-col gap-1 p-4 flex-1" role="navigation" aria-label="Main navigation">
                {NAV_ITEMS.map(({ icon: Icon, label, labelbn, path }) => {
                  const isActive = location.pathname === path;
                  return (
                    <button
                      key={path}
                      onClick={() => {
                        navigate(path);
                        setIsMenuOpen(false);
                      }}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 min-h-[48px] hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]",
                        isActive
                          ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-card-lg hover:shadow-card-lg dark:from-brand-400 dark:to-brand-500" 
                          : "text-foreground/80 hover:text-foreground hover:bg-gradient-to-r hover:from-brand-50 hover:to-highlight-50 dark:hover:from-brand-950/50 dark:hover:to-highlight-950/50"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <Icon size={20} className={cn("flex-shrink-0 transition-all", isActive ? "stroke-white drop-shadow-sm" : "stroke-current")} strokeWidth={isActive ? 2.5 : 2} />
                      <div className="text-left min-w-0 flex-1">
                        <div className="truncate font-semibold leading-tight">{label}</div>
                        <div className="text-xs opacity-80 font-bengali leading-tight">{labelbn}</div>
                      </div>
                      {isActive && <div className="w-2 h-2 bg-highlight-400 rounded-full" />}
                    </button>
                  );
                })}
              </nav>
            </div>
          </SheetContent>
        </Sheet>

        <NotificationsPanel />
      </div>
    </header>
  );
}
