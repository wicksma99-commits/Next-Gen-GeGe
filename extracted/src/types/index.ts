export interface User {
  id: string;
  name: string;
  namebn: string;
  avatar: string;
  institution: string;
  department: string;
  course: string;
  year: string;
  district: string;
  verified: boolean;
  verifiedType: "student_id" | "email" | "unverified";
  followers: number;
  following: number;
  reputation: number;
  bio: string;
  joinedDate: string;
  circles: string[];
}

export interface Circle {
  id: string;
  name: string;
  namebn: string;
  description: string;
  type: "institution" | "department" | "batch" | "district" | "interest" | "exam" | "club" | "project";
  members: number;
  posts: number;
  coverColor: string;
  coverGradient: string;
  icon: string;
  isPrivate: boolean;
  isJoined: boolean;
  tags: string[];
  topContributors: string[];
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorNameBn: string;
  authorAvatar: string;
  authorInstitution: string;
  authorVerified: boolean;
  circleId: string;
  circleName: string;
  content: string;
  type: "text" | "question" | "resource" | "event" | "poll" | "opportunity";
  images?: string[];
  attachments?: { name: string; type: string; size: string }[];
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  isSaved: boolean;
  createdAt: string;
  tags?: string[];
  poll?: { options: { text: string; votes: number }[]; totalVotes: number };
}

export interface Scholarship {
  id: string;
  title: string;
  titlebn: string;
  provider: string;
  amount: string;
  deadline: string;
  level: "school" | "college" | "university" | "all";
  country: "bangladesh" | "abroad" | "both";
  tags: string[];
  saved: boolean;
  applicants: number;
  description: string;
  requirements: string[];
}

export interface Event {
  id: string;
  title: string;
  organizer: string;
  type: "webinar" | "workshop" | "competition" | "campus" | "club";
  date: string;
  time: string;
  mode: "online" | "offline" | "hybrid";
  location?: string;
  registered: number;
  capacity?: number;
  circleId?: string;
  tags: string[];
  registered_user: boolean;
  coverColor: string;
}

export interface Opportunity {
  id: string;
  title: string;
  company: string;
  type: "internship" | "part_time" | "campus_rep" | "volunteer" | "competition";
  location: string;
  skills: string[];
  deadline: string;
  saved: boolean;
  applicants: number;
  verified: boolean;
}

export interface QAPost {
  id: string;
  question: string;
  subject: string;
  level: string;
  authorName: string;
  authorAvatar: string;
  authorVerified: boolean;
  answers: number;
  upvotes: number;
  views: number;
  createdAt: string;
  solved: boolean;
  tags: string[];
}

export interface Skill {
  id: string;
  name: string;
  category: "technical" | "soft" | "language" | "creative" | "leadership";
  level: "beginner" | "intermediate" | "advanced" | "expert";
  endorsements: number;
  verified: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: "web_app" | "mobile_app" | "ai_ml" | "design" | "research" | "open_source" | "startup" | "other";
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  images: string[];
  likes: number;
  views: number;
  createdAt: string;
  featured: boolean;
}

export interface InnovationChallenge {
  id: string;
  title: string;
  description: string;
  organizer: string;
  type: "hackathon" | "competition" | "ideathon" | "startup_challenge";
  startDate: string;
  endDate: string;
  prize: string;
  participants: number;
  maxParticipants?: number;
  tags: string[];
  status: "upcoming" | "ongoing" | "completed";
}

export interface RegionalNetwork {
  id: string;
  name: string;
  type: "district" | "division" | "university" | "department";
  region: string;
  members: number;
  activeMembers: number;
  totalConnections: number;
  topContributors: string[];
  recentActivity: number;
  coverColor: string;
  description: string;
}

export interface MentorshipConnection {
  id: string;
  mentorId: string;
  menteeId: string;
  status: "pending" | "active" | "completed";
  subject: string;
  goals: string[];
  startDate: string;
  lastActivity: string;
  messages: number;
}

export interface StudyGroup {
  id: string;
  name: string;
  subject: string;
  level: string;
  members: number;
  maxMembers: number;
  location: "online" | "offline";
  meetingSchedule?: string;
  description: string;
  tags: string[];
  createdBy: string;
  isJoined: boolean;
}

export interface AlumniNetwork {
  id: string;
  institution: string;
  graduationYear: number;
  members: number;
  industry: string;
  location: string;
  description: string;
  contactPerson: string;
}

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  likes: number;
  replies: number;
  createdAt: string;
  isLiked: boolean;
}

export interface RegionalEvent {
  id: string;
  title: string;
  type: "meetup" | "workshop" | "networking" | "study_session";
  region: string;
  date: string;
  time: string;
  location: string;
  organizer: string;
  attendees: number;
  maxAttendees?: number;
  description: string;
  tags: string[];
}

