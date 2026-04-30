import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import BottomNav from "@/components/layout/BottomNav";
import DesktopSidebar from "@/components/layout/DesktopSidebar";
import HomePage from "@/pages/HomePage";
import CirclesPage from "@/pages/CirclesPage";
import StudyPage from "@/pages/StudyPage";
import OpportunitiesPage from "@/pages/OpportunitiesPage";
import ScholarshipsPage from "@/pages/ScholarshipsPage";
import EventsPage from "@/pages/EventsPage";
import ProfilePage from "@/pages/ProfilePage";
import SearchPage from "@/pages/SearchPage";
import CreatePostPage from "@/pages/CreatePostPage";
import CircleDetailPage from "@/pages/CircleDetailPage";
import QADetailPage from "@/pages/QADetailPage";
import ConnectionsPage from "@/pages/ConnectionsPage";
import SkillsPage from "@/pages/SkillsPage";
import ProjectsPage from "@/pages/ProjectsPage";
import InnovationPage from "@/pages/InnovationPage";
import RegionalNetworksPage from "@/pages/RegionalNetworksPage";
import MentorshipPage from "@/pages/MentorshipPage";
import StudyGroupsPage from "@/pages/StudyGroupsPage";
import AlumniNetworksPage from "@/pages/AlumniNetworksPage";
import RegionalEventsPage from "@/pages/RegionalEventsPage";
import GigsPage from "@/pages/GigsPage";
import NotFound from "@/pages/NotFound";
import { UserProvider } from "@/contexts/UserContext";
import { NotificationsProvider } from "@/contexts/NotificationsContext";
import OnboardingModal from "@/components/OnboardingModal";

export default function App() {
  return (
    <UserProvider>
      <NotificationsProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-background">
            <DesktopSidebar />

            {/* Main content area */}
            <div className="lg:ml-64">
              <div className="max-w-2xl mx-auto lg:max-w-none">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/circles" element={<CirclesPage />} />
                  <Route path="/circles/:id" element={<CircleDetailPage />} />
                  <Route path="/study" element={<StudyPage />} />
                  <Route path="/opportunities" element={<OpportunitiesPage />} />
                  <Route path="/scholarships" element={<ScholarshipsPage />} />
                  <Route path="/events" element={<EventsPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/connections" element={<ConnectionsPage />} />
                  <Route path="/create-post" element={<CreatePostPage />} />
                  <Route path="/study/qa/:id" element={<QADetailPage />} />
                  <Route path="/skills" element={<SkillsPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/innovation" element={<InnovationPage />} />
                  <Route path="/regional-networks" element={<RegionalNetworksPage />} />
                  <Route path="/mentorship" element={<MentorshipPage />} />
                  <Route path="/study-groups" element={<StudyGroupsPage />} />
                  <Route path="/alumni-networks" element={<AlumniNetworksPage />} />
                  <Route path="/regional-events" element={<RegionalEventsPage />} />
                  <Route path="/gigs" element={<GigsPage />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </div>
            </div>

            <BottomNav />
          </div>

          <Toaster position="top-center" richColors />
          <OnboardingModal />
        </BrowserRouter>
      </NotificationsProvider>
    </UserProvider>
  );
}
