import { useState } from "react";
import { Bell, X, Circle, CheckCircle2, Users, Award, BookOpen, DollarSign } from "lucide-react";
import { type Notification, useNotifications } from "@/contexts/notificationsCore";
import { formatDistanceToNow } from "date-fns";
import { useNavigate } from "react-router-dom";

const NOTIFICATION_ICONS = {
  circle: Users,
  scholarship: DollarSign,
  post: BookOpen,
  achievement: Award,
  system: Bell,
};

export default function NotificationsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotification } = useNotifications();
  const navigate = useNavigate();

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    if (notification.actionUrl) {
      navigate(notification.actionUrl);
      setIsOpen(false);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl hover:bg-muted transition-colors duration-150 min-h-[40px] min-w-[40px] flex items-center justify-center dark:hover:bg-brand-900/30"
      >
        <Bell size={18} className="text-heading dark:text-brand-100" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-highlight-500 text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center shadow-sm dark:shadow-none">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-12 w-80 max-h-96 bg-white rounded-2xl shadow-card-lg border border-border z-50 overflow-hidden dark:bg-card dark:border-border dark:shadow-lg">
            <div className="p-4 border-b border-border dark:border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-heading dark:text-brand-50">Notifications</h3>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-xs text-highlight-500 font-semibold hover:underline transition-colors dark:text-highlight-400"
                  >
                    Mark all read
                  </button>
                )}
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto scrollbar-none">
              {notifications.length === 0 ? (
                <div className="p-6 text-center">
                  <Bell size={32} className="mx-auto text-muted-foreground mb-2 dark:text-muted-foreground" />
                  <p className="text-sm text-muted-foreground dark:text-muted-foreground">No notifications yet</p>
                </div>
              ) : (
                notifications.map((notification) => {
                  const Icon = NOTIFICATION_ICONS[notification.type];
                  return (
                    <div
                      key={notification.id}
                      className={`p-4 border-b border-border/50 hover:bg-muted/50 dark:hover:bg-brand-900/30 cursor-pointer transition-colors ${
                        !notification.read ? "bg-highlight-500/5 dark:bg-highlight-900/10" : ""
                      }`}
                      onClick={() => handleNotificationClick(notification)}
                    >
                      <div className="flex gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          notification.type === "achievement" ? "bg-highlight-500/10 text-highlight-500 dark:bg-highlight-900/30 dark:text-highlight-300" :
                          notification.type === "circle" ? "bg-brand-900/10 text-brand-900 dark:bg-brand-900/30 dark:text-brand-200" :
                          notification.type === "scholarship" ? "bg-emerald-500/10 text-emerald-500 dark:bg-emerald-900/30 dark:text-emerald-300" :
                          "bg-muted text-muted-foreground dark:bg-brand-900/20"
                        }`}>
                          <Icon size={16} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-heading dark:text-brand-50 leading-tight">
                            {notification.title}
                          </p>
                          <p className="text-xs text-muted-foreground dark:text-muted-foreground mt-0.5 leading-relaxed">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground/70 dark:text-muted-foreground/60 mt-1">
                            {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          {!notification.read && (
                            <Circle size={8} className="text-highlight-500 fill-current" />
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              clearNotification(notification.id);
                            }}
                            className="p-1 rounded hover:bg-muted/50 dark:hover:bg-brand-900/40 transition-colors"
                          >
                            <X size={12} className="text-muted-foreground dark:text-muted-foreground" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}