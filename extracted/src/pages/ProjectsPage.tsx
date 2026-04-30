import { useState } from "react";
import { ExternalLink, Github, Heart, Eye, Star, Plus, Code, Smartphone, Palette, Lightbulb, Rocket } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import { MOCK_PROJECTS } from "@/constants/mockData";

const PROJECT_CATEGORIES = [
  { id: "all", label: "All Projects", icon: null },
  { id: "web_app", label: "Web Apps", icon: Code },
  { id: "mobile_app", label: "Mobile Apps", icon: Smartphone },
  { id: "ai_ml", label: "AI/ML", icon: Lightbulb },
  { id: "design", label: "Design", icon: Palette },
  { id: "startup", label: "Startups", icon: Rocket },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = activeCategory === "all"
    ? MOCK_PROJECTS
    : MOCK_PROJECTS.filter(project => project.category === activeCategory);

  return (
    <div className="page-enter">
      <TopBar title="Projects & Portfolio / প্রজেক্ট" />

      {/* Hero Section */}
      <div className="relative overflow-hidden h-32">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-violet-500" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex items-center px-4">
          <div>
            <h1 className="text-white font-extrabold text-xl">Showcase Your Work</h1>
            <p className="text-purple-100 text-xs">Build your portfolio and inspire others</p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="px-4 py-4 border-b border-border">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
                activeCategory === category.id
                  ? "bg-violet-600 text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category.icon && <category.icon size={16} />}
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="p-4">
        <div className="grid grid-cols-1 gap-4">
          {filteredProjects.map((project) => (
            <div key={project.id} className="gege-card overflow-hidden">
              {/* Project Image */}
              <div className="aspect-video bg-muted relative">
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                {project.featured && (
                  <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Star size={12} />
                    Featured
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-heading text-lg">{project.title}</h3>
                  <div className="flex gap-1">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-muted transition-colors"
                      >
                        <Github size={16} className="text-muted-foreground" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-muted transition-colors"
                      >
                        <ExternalLink size={16} className="text-muted-foreground" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-muted text-xs rounded-full text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Heart size={14} />
                      {project.likes}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye size={14} />
                      {project.views}
                    </div>
                  </div>
                  <span>{project.createdAt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Project */}
        <div className="mt-6">
          <button className="w-full gege-btn-primary py-3 flex items-center justify-center gap-2">
            <Plus size={18} />
            Add New Project
          </button>
        </div>

        {/* Portfolio Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="gege-card p-4 text-center">
            <Code size={24} className="text-violet-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">{MOCK_PROJECTS.length}</div>
            <div className="text-xs text-muted-foreground">Projects</div>
          </div>
          <div className="gege-card p-4 text-center">
            <Heart size={24} className="text-red-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">{MOCK_PROJECTS.reduce((sum, p) => sum + p.likes, 0)}</div>
            <div className="text-xs text-muted-foreground">Total Likes</div>
          </div>
          <div className="gege-card p-4 text-center">
            <Eye size={24} className="text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">{MOCK_PROJECTS.reduce((sum, p) => sum + p.views, 0)}</div>
            <div className="text-xs text-muted-foreground">Total Views</div>
          </div>
        </div>
      </div>
    </div>
  );
}