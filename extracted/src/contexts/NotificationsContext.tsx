
import { useState, ReactNode, useEffect } from "react";
import { NotificationsContext, Notification } from "./notificationsCore";

const STORAGE_KEY = "gege_notifications";

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        type StoredNotification = Omit<Notification, "timestamp"> & { timestamp: string };
        const parsed = JSON.parse(stored) as StoredNotification[];
        return parsed.map((n) => ({ ...n, timestamp: new Date(n.timestamp) }));
      } catch {
        return [];
      }
    }
    // Add welcome notifications for new users
    const welcomeNotifications: Notification[] = [
      {
        id: "welcome-1",
        type: "system",
        title: "Welcome to GeGe! 🎉",
        message: "Thanks for joining Bangladesh's largest student community. Start by exploring circles and opportunities.",
        timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
        read: false,
      },
      {
        id: "welcome-2",
        type: "achievement",
        title: "First Steps Unlocked! 🏆",
        message: "You've earned your first achievement: Welcome Badge. Keep exploring to unlock more!",
        timestamp: new Date(Date.now() - 1000 * 60 * 2), // 2 minutes ago
        read: false,
        actionUrl: "/profile",
      },
    ];
    return welcomeNotifications;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  }, [notifications]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const addNotification = (notification: Omit<Notification, "id" | "timestamp" | "read">) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };
  return (
    <NotificationsContext.Provider value={{
      notifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      clearNotification,
    }}>
      {children}
    </NotificationsContext.Provider>
  );
}
