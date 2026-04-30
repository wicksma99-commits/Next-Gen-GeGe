import { createContext, useContext } from "react";
import type { Circle } from "@/types";

interface Message {
  id: string;
  from: "me" | "them";
  text: string;
  timestamp: string;
}

export interface UserContextType {
  joinedCircles: Circle[];
  joinCircle: (circleId: string) => void;
  leaveCircle: (circleId: string) => void;
  isJoined: (circleId: string) => boolean;
  followingIds: string[];
  followUser: (userId: string) => void;
  unfollowUser: (userId: string) => void;
  isFollowing: (userId: string) => boolean;
  getChatThread: (userId: string) => Message[];
  sendMessage: (userId: string, text: string) => void;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within a UserProvider");
  return context;
}
