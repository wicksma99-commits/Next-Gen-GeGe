import { Home, Users, BookOpen, Briefcase, User, TrendingUp, Award, Calendar, UserPlus, Code, Lightbulb, Palette, Globe, MessageCircle, GraduationCap, Handshake } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import logoImg from "@/assets/logo.jpg";
import { MOCK_USER } from "@/constants/mockData";

const NAV_ITEMS = [
  { icon: Home, label: "Home", labelbn: "হোম", path: "/" },
  { icon: Users, label: "Circles", labelbn: "সার্কেল", path: "/circles" },
  { icon: UserPlus, label: "Connections", labelbn: "সংযোগ", path: "/connections" },
  { icon: Globe, label: "Regional Networks", labelbn: "আঞ্চলিক নেটওয়ার্ক", path: "/regional-networks" },
  { icon: MessageCircle, label: "Mentorship", labelbn: "মেন্টরশিপ", path: "/mentorship" },
  { icon: Users, label: "Study Groups", labelbn: "স্টাডি গ্রুপ", path: "/study-groups" },
  { icon: GraduationCap, label: "Alumni Networks", labelbn: "অ্যালামনাই নেটওয়ার্ক", path: "/alumni-networks" },
  { icon: Handshake, label: "Regional Events", labelbn: "আঞ্চলিক ইভেন্ট", path: "/regional-events" },
  { icon: BookOpen, label: "Study & Q&A", labelbn: "পড়াশোনা", path: "/study" },
  { icon: Code, label: "Skills", labelbn: "দক্ষতা", path: "/skills" },
  { icon: Palette, label: "Projects", labelbn: "প্রজেক্ট", path: "/projects" },
  { icon: Lightbulb, label: "Innovation", labelbn: "উদ্ভাবন", path: "/innovation" },
  { icon: Briefcase, label: "Opportunities", labelbn: "সুযোগ", path: "/opportunities" },
  { icon: Calendar, label: "Events", labelbn: "ইভেন্ট", path: "/events" },
  { icon: Award, label: "Scholarships", labelbn: "বৃত্তি", path: "/scholarships" },
  { icon: User, label: "My Profile", labelbn: "প্রোফাইল", path: "/profile" },
];

export default function DesktopSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside 
      style={{ "--sidebar-width": "16rem" } as React.CSSProperties}
      className="group/sidebar-wrapper flex min-h-svh w-[--sidebar-width] flex-col bg-sidebar text-sidebar-foreground has-[[data-variant=inset]]:bg-sidebar p-2 shadow-card-lg border-r border-sidebar-border z-40 hidden lg:flex" 
      role="complementary" 
      aria-label="Desktop navigation sidebar"
    >
      <div className="flex h-full w-[--sidebar-width] flex-col bg-sidebar text-sidebar-foreground p-0">
        {/* Logo Header */}
        <button 
          onClick={() => navigate("/")} 
          className="flex items-center gap-3 px-5 py-4 mb-4 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200 group/logo focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 rounded-xl active:scale-[0.98]"
          aria-label="Go to GeGe home"
        >
          <img 
            src={logoImg} 
            alt="GeGe Logo" 
            className="w-10 h-10 rounded-2xl object-cover shadow-md ring-2 ring-sidebar-border/50 group-hover/logo:scale-105 transition-all duration-200 flex-shrink-0" 
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-xl font-extrabold bg-gradient-to-r from-brand-900 via-brand-800 to-highlight-900 bg-clip-text text-transparent">GeGe</span>
              <span className="text-xs font-bold bg-gradient-to-r from-highlight-500 to-highlight-400 bg-clip-text text-transparent px-1.5 py-0.5 rounded-full border border-highlight-200/50">β</span>
            </div>
            <span className="text-xs text-sidebar-foreground/70 font-bengali leading-tight">বাংলাদেশ স্টুডেন্ট কমিউনিটি</span>
          </div>
        </button>

        {/* Main Navigation */}
        <nav className="flex flex-col gap-1 px-2 flex-1" role="navigation" aria-label="Main navigation">
          {NAV_ITEMS.map(({ icon: Icon, label, labelbn, path }) => {
            const isActive = location.pathname === path;
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={cn(
                  "group/menu-button flex w-full items-center gap-3 overflow-hidden rounded-2xl p-3 text-left text-sm font-semibold outline-none ring-sidebar-ring transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 active:scale-[0.98] min-h-[48px] data-[active=true]:bg-gradient-to-r data-[active=true]:from-brand-500 data-[active=true]:to-brand-600 data-[active=true]:text-white data-[active=true]:shadow-card-lg [&>svg]:size-5 [&>svg]:shrink-0",
                  isActive && "data-[active=true]:hover:shadow-card-lg !ring-brand-400"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon 
                  size={20} 
                  strokeWidth={isActive ? 2.5 : 2.2} 
                  className={cn("flex-shrink-0 transition-all group-hover/menu-button:scale-110", 
                    isActive ? "drop-shadow-sm stroke-white" : "stroke-current opacity-80 group-hover/menu-button:opacity-100"
                  )} 
                />
                <div className="min-w-0 flex-1 text-left">
                  <div className="truncate font-semibold leading-tight">{label}</div>
                  <div className={cn("text-xs font-bengali leading-tight", 
                    isActive ? "text-brand-100" : "text-sidebar-foreground/70 group-hover/menu-button:text-sidebar-accent-foreground/90"
                  )}>{labelbn}</div>
                </div>
                {isActive && (
                  <div className="ml-auto w-2 h-2 bg-highlight-400 rounded-full shadow-sm animate-pulse ring-1 ring-white/50" />
                )}
              </button>
            );
          })}
        </nav>

        {/* User Profile Section */}
        <div className="px-3 mt-auto mb-4 pt-4 border-t border-sidebar-border">
          <button
            onClick={() => navigate("/profile")}
            className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200 group/user focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 active:scale-[0.98] text-sidebar-foreground"
            aria-label={`Go to ${MOCK_USER.name}'s profile`}
          >
            <img
              src={MOCK_USER.avatar}
              alt={MOCK_USER.name}
              className="w-10 h-10 rounded-2xl object-cover border-2 border-sidebar-border group-hover/user:border-brand-500/50 shadow-md hover:shadow-card-hover transition-all duration-200 flex-shrink-0"
              loading="lazy"
            />
            <div className="min-w-0 flex-1 text-left">
              <div className="text-sm font-semibold text-sidebar-foreground truncate group-hover/user:text-sidebar-accent-foreground">{MOCK_USER.name}</div>
              <div className="text-xs text-sidebar-foreground/70 truncate font-bengali">{MOCK_USER.institution}</div>
            </div>
            <div className="w-2 h-2 bg-muted-foreground/50 rounded-full" />
          </button>
        </div>
      </div>
    </aside>
  );
}
