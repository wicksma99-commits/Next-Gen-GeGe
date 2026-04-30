import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { MOCK_CIRCLES } from "@/constants/mockData";
import { useState, ReactNode, useEffect } from "react";
import { MOCK_CIRCLES } from "@/constants/mockData";
import type { Circle } from "@/types";
import { UserContext } from "./userCore";

const CIRCLE_STORAGE_KEY = "gege_joined_circles";
const FOLLOW_STORAGE_KEY = "gege_following_ids";
const MESSAGES_STORAGE_KEY = "gege_message_threads";

const initialAutoThreads: Record<string, { id: string; from: "me" | "them"; text: string; timestamp: string }[]> = {
  u3: [
    {
      id: "u3-1",
      from: "them",
      text: "Hi Rahim! I saw you're in CSE at DU too. Want to discuss our OS assignment?",
      timestamp: "2025-04-20T10:15:00.000Z",
    },
  ],
  u4: [
    {
      id: "u4-1",
      from: "them",
      text: "Hi! I am from RU CSE and would love to exchange notes on web development.",
      timestamp: "2025-04-21T14:02:00.000Z",
    },
  ],
};

export function UserProvider({ children }: { children: ReactNode }) {
  const [joinedCircleIds, setJoinedCircleIds] = useState<string[]>(() => {
    const stored = localStorage.getItem(CIRCLE_STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return MOCK_CIRCLES.filter(c => c.isJoined).map(c => c.id);
      }
    }
    return MOCK_CIRCLES.filter(c => c.isJoined).map(c => c.id);
  });

  const [followingIds, setFollowingIds] = useState<string[]>(() => {
    const stored = localStorage.getItem(FOLLOW_STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [messageThreads, setMessageThreads] = useState<Record<string, { id: string; from: "me" | "them"; text: string; timestamp: string }[]>>(() => {
    const stored = localStorage.getItem(MESSAGES_STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return initialAutoThreads;
      }
    }
    return initialAutoThreads;
  });

  useEffect(() => {
    localStorage.setItem(CIRCLE_STORAGE_KEY, JSON.stringify(joinedCircleIds));
  }, [joinedCircleIds]);

  useEffect(() => {
    localStorage.setItem(FOLLOW_STORAGE_KEY, JSON.stringify(followingIds));
  }, [followingIds]);

  useEffect(() => {
    localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messageThreads));
  }, [messageThreads]);

  const joinedCircles = MOCK_CIRCLES.filter(c => joinedCircleIds.includes(c.id));

  const joinCircle = (circleId: string) => {
    setJoinedCircleIds(prev => (prev.includes(circleId) ? prev : [...prev, circleId]));
  };

  const leaveCircle = (circleId: string) => {
    setJoinedCircleIds(prev => prev.filter(id => id !== circleId));
  };

  const isJoined = (circleId: string) => joinedCircleIds.includes(circleId);

  const followUser = (userId: string) => {
    setFollowingIds(prev => (prev.includes(userId) ? prev : [...prev, userId]));
  };

  const unfollowUser = (userId: string) => {
    setFollowingIds(prev => prev.filter(id => id !== userId));
  };

  const isFollowing = (userId: string) => followingIds.includes(userId);

  const getChatThread = (userId: string) => messageThreads[userId] ?? [];

  const sendMessage = (userId: string, text: string) => {
    const timestamp = new Date().toISOString();
    const newMessage = {
      id: `${userId}-${timestamp}`,
      from: "me" as const,
      text,
      timestamp,
    };

    setMessageThreads(prev => {
      const existing = prev[userId] ?? [];
      return { ...prev, [userId]: [...existing, newMessage] };
    });

    window.setTimeout(() => {
      const reply = {
        id: `${userId}-reply-${Date.now()}`,
        from: "them" as const,
        text: "Thanks for reaching out! Let's chat about our project plan and study together.",
        timestamp: new Date().toISOString(),
      };

      setMessageThreads(prev => {
        const existing = prev[userId] ?? [];
        return { ...prev, [userId]: [...existing, reply] };
      });
    }, 900);
  };

  return (
    <UserContext.Provider
      value={{
        joinedCircles,
        joinCircle,
        leaveCircle,
        isJoined,
        followingIds,
        followUser,
        unfollowUser,
        isFollowing,
        getChatThread,
        sendMessage,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}