import { useState } from "react";
import { GraduationCap, Users, MapPin, Briefcase, MessageCircle, UserPlus, Building, Calendar } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import { MOCK_ALUMNI_NETWORKS } from "@/constants/mockData";

const INDUSTRY_FILTERS = [
  { id: "all", label: "All Industries" },
  { id: "technology", label: "Technology" },
  { id: "business", label: "Business & Finance" },
  { id: "engineering", label: "Engineering" },
  { id: "education", label: "Education" },
  { id: "healthcare", label: "Healthcare" },
  { id: "other", label: "Other" },
];

export default function AlumniNetworksPage() {
  const [activeIndustry, setActiveIndustry] = useState("all");

  const filteredNetworks = activeIndustry === "all"
    ? MOCK_ALUMNI_NETWORKS
    : MOCK_ALUMNI_NETWORKS.filter(network => network.industry.toLowerCase().includes(activeIndustry));

  return (
    <div className="page-enter">
      <TopBar title="Alumni Networks / অ্যালামনাই নেটওয়ার্ক" />

      {/* Hero Section */}
      <div className="relative overflow-hidden h-32">
        <div className="absolute inset-0 bg-gradient-to-r from-highlight-500 to-highlight-600" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex items-center px-4">
          <div>
            <h1 className="text-white font-extrabold text-xl">Connect with Alumni</h1>
            <p className="text-orange-100 text-xs">Learn from graduates and build your network</p>
          </div>
        </div>
      </div>

      {/* Industry Filter */}
      <div className="px-4 py-4 border-b border-border">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {INDUSTRY_FILTERS.map((industry) => (
            <button
              key={industry.id}
              onClick={() => setActiveIndustry(industry.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeIndustry === industry.id
                  ? "bg-highlight-500 text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
            >
              {industry.label}
            </button>
          ))}
        </div>
      </div>

      {/* Networks List */}
      <div className="p-4">
        <div className="space-y-4">
          {filteredNetworks.map((network) => (
            <div key={network.id} className="gege-card p-4">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-heading text-lg">{network.institution}</h3>
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                      Class of {network.graduationYear}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{network.industry} • {network.location}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm">
                    <Users size={16} className="text-muted-foreground" />
                    <span className="font-medium">{network.members}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">members</div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4">
                {network.description}
              </p>

              {/* Contact */}
              <div className="flex items-center gap-2 mb-4 text-sm">
                <UserPlus size={16} className="text-muted-foreground" />
                <span>Contact: {network.contactPerson}</span>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 gege-btn-primary text-sm py-2">
                  Join Network
                </button>
                <button className="px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors">
                  View Members
                </button>
                <button className="px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors">
                  <MessageCircle size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Join Alumni Network */}
        <div className="mt-6">
          <div className="gege-card p-4 bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
            <div className="text-center">
              <GraduationCap size={32} className="text-orange-600 mx-auto mb-2" />
              <h3 className="font-bold text-heading mb-2">Can't Find Your Network?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Help us build more alumni networks for your institution and batch
              </p>
              <button className="gege-btn-primary">
                Suggest New Network
              </button>
            </div>
          </div>
        </div>

        {/* Alumni Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="gege-card p-4 text-center">
            <GraduationCap size={24} className="text-highlight-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">{MOCK_ALUMNI_NETWORKS.length}</div>
            <div className="text-xs text-muted-foreground">Networks</div>
          </div>
          <div className="gege-card p-4 text-center">
            <Users size={24} className="text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">
              {MOCK_ALUMNI_NETWORKS.reduce((sum, n) => sum + n.members, 0).toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">Alumni</div>
          </div>
          <div className="gege-card p-4 text-center">
            <Briefcase size={24} className="text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">
              {new Set(MOCK_ALUMNI_NETWORKS.map(n => n.industry)).size}
            </div>
            <div className="text-xs text-muted-foreground">Industries</div>
          </div>
        </div>
      </div>
    </div>
  );
}