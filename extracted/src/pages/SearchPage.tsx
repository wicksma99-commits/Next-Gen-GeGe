import { useMemo, useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { User } from "@/types";
import { MOCK_USER, MOCK_CIRCLES, MOCK_POSTS, MOCK_SCHOLARSHIPS } from "@/constants/mockData";
import { cn } from "@/lib/utils";

const TRENDING_SEARCHES = [
  "BCS preparation", "HSC Physics notes", "IELTS tips", "Dhaka University CSE",
  "Scholarship 2025", "ICPC team", "Web development internship",
];

const SEARCH_TABS = ["All", "Circles", "Posts", "People", "Resources"];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const navigate = useNavigate();
  const queryLower = query.toLowerCase();

  const circleResults = useMemo(
    () =>
      MOCK_CIRCLES.filter((circle) =>
        circle.name.toLowerCase().includes(queryLower) ||
        circle.description.toLowerCase().includes(queryLower) ||
        circle.tags.some((tag) => tag.toLowerCase().includes(queryLower))
      ),
    [queryLower]
  );

  const postResults = useMemo(
    () =>
      MOCK_POSTS.filter((post) =>
        post.content.toLowerCase().includes(queryLower) ||
        post.circleName.toLowerCase().includes(queryLower) ||
        post.authorName.toLowerCase().includes(queryLower) ||
        post.tags?.some((tag) => tag.toLowerCase().includes(queryLower))
      ),
    [queryLower]
  );

  const peopleResults = useMemo(() => {
    const authors = new Map<string, User>();

    MOCK_POSTS.forEach((post) => {
      if (!authors.has(post.authorId)) {
        authors.set(post.authorId, {
          id: post.authorId,
          name: post.authorName,
          namebn: post.authorNameBn,
          avatar: post.authorAvatar,
          institution: post.authorInstitution,
          department: "",
          year: "",
          district: "",
          verified: post.authorVerified,
          verifiedType: "unverified",
          followers: 0,
          following: 0,
          reputation: 0,
          bio: "",
          joinedDate: "",
          circles: [],
        });
      }
    });

    if (
      MOCK_USER.name.toLowerCase().includes(queryLower) ||
      MOCK_USER.namebn.toLowerCase().includes(queryLower)
    ) {
      authors.set(MOCK_USER.id, MOCK_USER);
    }

    return Array.from(authors.values()).filter((person) =>
      person.name.toLowerCase().includes(queryLower) ||
      person.namebn.toLowerCase().includes(queryLower)
    );
  }, [queryLower]);

  const resourceResults = useMemo(
    () =>
      MOCK_SCHOLARSHIPS.filter((scholarship) =>
        scholarship.title.toLowerCase().includes(queryLower) ||
        scholarship.provider.toLowerCase().includes(queryLower) ||
        scholarship.tags.some((tag) => tag.toLowerCase().includes(queryLower))
      ),
    [queryLower]
  );

  return (
    <div className="page-enter min-h-screen bg-background">
      {/* Search Bar Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl hover:bg-muted transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-heading" />
          </button>
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search circles, posts, people... / খুঁজুন"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              className="w-full pl-9 pr-4 py-2.5 bg-muted rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-900/30 transition-all"
            />
          </div>
        </div>

        {query && (
          <div className="flex gap-2 overflow-x-auto scrollbar-none mt-2 pb-1">
            {SEARCH_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all",
                  activeTab === tab ? "bg-brand-900 text-white" : "bg-muted text-muted-foreground"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 mobile-safe-bottom">
        {!query ? (
          <>
            <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3">
              🔥 Trending Searches / ট্রেন্ডিং
            </h2>
            <div className="flex flex-wrap gap-2">
              {TRENDING_SEARCHES.map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="bg-white border border-border rounded-full px-3 py-2 text-sm text-heading hover:bg-muted transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Quick categories */}
            <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mt-6 mb-3">
              Browse / ব্রাউজ করুন
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { emoji: "🔵", label: "Circles", path: "/circles" },
                { emoji: "🎓", label: "Scholarships", path: "/scholarships" },
                { emoji: "💼", label: "Opportunities", path: "/opportunities" },
                { emoji: "📅", label: "Events", path: "/events" },
                { emoji: "📚", label: "Study & Q&A", path: "/study" },
                { emoji: "👤", label: "Students", path: "/profile" },
              ].map((cat) => (
                <button
                  key={cat.label}
                  onClick={() => navigate(cat.path)}
                  className="gege-card p-4 flex items-center gap-3 hover:shadow-card-hover transition-shadow"
                >
                  <span className="text-2xl">{cat.emoji}</span>
                  <span className="font-semibold text-sm text-heading">{cat.label}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {activeTab === "All" && (
              <>
                {circleResults.length > 0 && (
                  <section className="mb-6">
                    <h2 className="section-title mb-3">Circles ({circleResults.length})</h2>
                    <div className="space-y-2">
                      {circleResults.slice(0, 3).map((circle) => (
                        <div key={circle.id} className="gege-card p-3 flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-br ${circle.coverGradient}`}>
                            {circle.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-sm text-heading truncate">{circle.name}</h3>
                            <p className="text-xs text-muted-foreground">{circle.members.toLocaleString()} members</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {postResults.length > 0 && (
                  <section className="mb-6">
                    <h2 className="section-title mb-3">Posts ({postResults.length})</h2>
                    <div className="space-y-2">
                      {postResults.slice(0, 3).map((post) => (
                        <div key={post.id} className="gege-card p-3">
                          <p className="text-sm font-semibold text-heading truncate">{post.circleName}</p>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{post.content}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {peopleResults.length > 0 && (
                  <section className="mb-6">
                    <h2 className="section-title mb-3">People ({peopleResults.length})</h2>
                    <div className="space-y-2">
                      {peopleResults.slice(0, 3).map((person) => (
                        <button
                          key={person.id}
                          className="gege-card p-3 w-full text-left flex items-center gap-3"
                        >
                          <img src={person.avatar} alt={person.name} className="w-10 h-10 rounded-full object-cover border border-border" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1">
                              <span className="font-semibold text-sm text-heading truncate">{person.name}</span>
                              {person.verified && <span className="verified-badge">Verified</span>}
                            </div>
                            <p className="text-xs text-muted-foreground truncate">{person.institution || "Student"}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                {resourceResults.length > 0 && (
                  <section className="mb-6">
                    <h2 className="section-title mb-3">Resources ({resourceResults.length})</h2>
                    <div className="space-y-2">
                      {resourceResults.slice(0, 3).map((resource) => (
                        <div key={resource.id} className="gege-card p-3">
                          <h3 className="font-semibold text-sm text-heading">{resource.title}</h3>
                          <p className="text-xs text-muted-foreground mt-1">{resource.provider} · {resource.amount}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}

            {activeTab === "Circles" && (
              <section>
                <h2 className="section-title mb-3">Circles ({circleResults.length})</h2>
                <div className="space-y-2">
                  {circleResults.map((circle) => (
                    <div key={circle.id} className="gege-card p-3 flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-br ${circle.coverGradient}`}>
                        {circle.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm text-heading truncate">{circle.name}</h3>
                        <p className="text-xs text-muted-foreground">{circle.members.toLocaleString()} members</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeTab === "Posts" && (
              <section>
                <h2 className="section-title mb-3">Posts ({postResults.length})</h2>
                <div className="space-y-2">
                  {postResults.map((post) => (
                    <div key={post.id} className="gege-card p-3">
                      <p className="text-sm font-semibold text-heading truncate">{post.circleName}</p>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{post.content}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeTab === "People" && (
              <section>
                <h2 className="section-title mb-3">People ({peopleResults.length})</h2>
                <div className="space-y-2">
                  {peopleResults.map((person) => (
                    <div key={person.id} className="gege-card p-3 flex items-center gap-3">
                      <img src={person.avatar} alt={person.name} className="w-10 h-10 rounded-full object-cover border border-border" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-heading truncate">{person.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{person.institution || "Student"}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeTab === "Resources" && (
              <section>
                <h2 className="section-title mb-3">Resources ({resourceResults.length})</h2>
                <div className="space-y-2">
                  {resourceResults.map((resource) => (
                    <div key={resource.id} className="gege-card p-3">
                      <h3 className="font-semibold text-sm text-heading">{resource.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{resource.provider} · {resource.amount}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {circleResults.length === 0 && postResults.length === 0 && peopleResults.length === 0 && resourceResults.length === 0 && (
              <div className="text-center py-16">
                <div className="text-4xl mb-3">🔍</div>
                <p className="font-medium text-heading">No results for "{query}"</p>
                <p className="text-sm text-muted-foreground mt-1">Try different keywords</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
