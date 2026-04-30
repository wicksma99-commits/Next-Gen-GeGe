import { useState } from "react";
import { CheckCircle2, Star, Plus, Award, Code, Palette, Users, Globe, Trophy } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import { MOCK_SKILLS } from "@/constants/mockData";
import { useAuth } from "@/hooks/useAuth";

const SKILL_CATEGORIES = [
  { id: "technical", label: "Technical Skills", icon: Code, color: "text-blue-600" },
  { id: "creative", label: "Creative Skills", icon: Palette, color: "text-purple-600" },
  { id: "soft", label: "Soft Skills", icon: Users, color: "text-green-600" },
  { id: "language", label: "Languages", icon: Globe, color: "text-orange-600" },
  { id: "leadership", label: "Leadership", icon: Trophy, color: "text-red-600" },
];

const SKILL_LEVELS = {
  beginner: { label: "Beginner", color: "bg-gray-100 text-gray-700" },
  intermediate: { label: "Intermediate", color: "bg-blue-100 text-blue-700" },
  advanced: { label: "Advanced", color: "bg-purple-100 text-purple-700" },
  expert: { label: "Expert", color: "bg-green-100 text-green-700" },
};

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { user } = useAuth();

  const filteredSkills = activeCategory === "all"
    ? MOCK_SKILLS
    : MOCK_SKILLS.filter(skill => skill.category === activeCategory);

  return (
    <div className="page-enter">
      <TopBar title="Skills & Endorsements / দক্ষতা" />

      {/* Hero Section */}
      <div className="relative overflow-hidden h-32">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900 to-brand-800" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex items-center px-4">
          <div>
            <h1 className="text-white font-extrabold text-xl">Showcase Your Skills</h1>
            <p className="text-brand-100 text-xs">Build your profile and get endorsed by peers</p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="px-4 py-4 border-b border-border">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === "all"
                ? "bg-brand-900 text-white"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            All Skills
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === category.id
                  ? "bg-brand-900 text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Skills Grid */}
      <div className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSkills.map((skill) => {
            const category = SKILL_CATEGORIES.find(c => c.id === skill.category);
            return (
              <div key={skill.id} className="gege-card p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl bg-muted ${category?.color}`}>
                      {category && <category.icon size={20} />}
                    </div>
                    <div>
                      <h3 className="font-bold text-heading">{skill.name}</h3>
                      <p className="text-xs text-muted-foreground capitalize">{skill.category}</p>
                    </div>
                  </div>
                  {skill.verified && (
                    <CheckCircle2 size={16} className="text-green-600" />
                  )}
                </div>

                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${SKILL_LEVELS[skill.level].color}`}>
                    {SKILL_LEVELS[skill.level].label}
                  </span>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star size={14} className="text-yellow-500" />
                    {skill.endorsements} endorsements
                  </div>
                </div>

                <button className="w-full gege-btn-ghost text-sm py-2">
                  Request Endorsement
                </button>
              </div>
            );
          })}
        </div>

        {/* Add New Skill */}
        <div className="mt-6">
          <button className="w-full gege-btn-primary py-3 flex items-center justify-center gap-2">
            <Plus size={18} />
            Add New Skill
          </button>
        </div>

        {/* Skill Stats */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="gege-card p-4 text-center">
            <Award size={24} className="text-brand-900 mx-auto mb-2" />
            <div className="text-2xl font-bold text-brand-900">{MOCK_SKILLS.filter(s => s.verified).length}</div>
            <div className="text-xs text-muted-foreground">Verified Skills</div>
          </div>
          <div className="gege-card p-4 text-center">
            <Star size={24} className="text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-brand-900">{MOCK_SKILLS.reduce((sum, s) => sum + s.endorsements, 0)}</div>
            <div className="text-xs text-muted-foreground">Total Endorsements</div>
          </div>
        </div>
      </div>
    </div>
  );
}