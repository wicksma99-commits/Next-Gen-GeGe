import { useState } from "react";
import { MapPin, Users, TrendingUp, Star, Globe, Building, GraduationCap, Award } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import { MOCK_REGIONAL_NETWORKS } from "@/constants/mockData";

const NETWORK_TYPES = [
  { id: "all", label: "All Networks", icon: Globe },
  { id: "university", label: "Universities", icon: GraduationCap },
  { id: "district", label: "Districts", icon: MapPin },
  { id: "division", label: Building },
  { id: "department", label: Award },
];

export default function RegionalNetworksPage() {
  const [activeType, setActiveType] = useState("all");

  const filteredNetworks = activeType === "all"
    ? MOCK_REGIONAL_NETWORKS
    : MOCK_REGIONAL_NETWORKS.filter(network => network.type === activeType);

  return (
    <div className="page-enter">
      <TopBar title="Regional Networks / আঞ্চলিক নেটওয়ার্ক" />

      {/* Hero Section */}
      <div className="relative overflow-hidden h-32">
        <div className="absolute inset-0 bg-gradient-to-r from-success-600 to-success-500" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex items-center px-4">
          <div>
            <h1 className="text-white font-extrabold text-xl">Connect Nationally</h1>
            <p className="text-green-100 text-xs">Join regional communities across Bangladesh</p>
          </div>
        </div>
      </div>

      {/* Type Filter */}
      <div className="px-4 py-4 border-b border-border">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {NETWORK_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${activeType === type.id
                ? "bg-success-600 text-white"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
            >
              <type.icon size={16} />
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Networks Grid */}
      <div className="p-4">
        <div className="space-y-4">
          {filteredNetworks.map((network) => {
            const avatarBg = network.coverColor && !network.coverColor.startsWith('#')
              ? `rgb(var(--c-${network.coverColor}-rgb) / 1)`
              : (network.coverColor || 'transparent');

            return (
              <div key={network.id} className="gege-card p-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-heading text-lg">{network.name}</h3>
                      <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full capitalize">
                        {network.type}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{network.region}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl`}
                    style={{ backgroundColor: avatarBg }}>
                    {network.type === 'university' && <GraduationCap size={24} />}
                    {network.type === 'district' && <MapPin size={24} />}
                    {network.type === 'division' && <Building size={24} />}
                    {network.type === 'department' && <Award size={24} />}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4">
                  {network.description}
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-heading">{network.members.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Total Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">{network.activeMembers.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Active Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">{network.totalConnections.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Connections</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-orange-600">{network.recentActivity}</div>
                    <div className="text-xs text-muted-foreground">Recent Activity</div>
                  </div>
                </div>

                {/* Top Contributors */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Star size={16} className="text-yellow-500" />
                    <span className="text-sm font-medium text-heading">Top Contributors</span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {network.topContributors.map((contributor) => (
                      <span key={contributor} className="text-xs bg-yellow-50 text-yellow-700 px-2 py-1 rounded-full">
                        {contributor}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button className="flex-1 gege-btn-primary text-sm py-2">
                    Join Network
                  </button>
                  <button className="px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Network Stats */}
        <div className="mt-6 grid grid-cols-4 gap-4">
          <div className="gege-card p-4 text-center">
            <Globe size={24} className="text-success-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">{MOCK_REGIONAL_NETWORKS.length}</div>
            <div className="text-xs text-muted-foreground">Networks</div>
          </div>
          <div className="gege-card p-4 text-center">
            <Users size={24} className="text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">
              {MOCK_REGIONAL_NETWORKS.reduce((sum, n) => sum + n.members, 0).toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">Total Members</div>
          </div>
          <div className="gege-card p-4 text-center">
            <TrendingUp size={24} className="text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">
              {MOCK_REGIONAL_NETWORKS.reduce((sum, n) => sum + n.activeMembers, 0).toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">Active</div>
          </div>
          <div className="gege-card p-4 text-center">
            <MapPin size={24} className="text-orange-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-heading">8</div>
            <div className="text-xs text-muted-foreground">Divisions</div>
          </div>
        </div>
      </div>
    </div>
  );
}