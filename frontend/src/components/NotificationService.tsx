import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { 
  Bell, 
  BellRing, 
  X, 
  MessageCircle, 
  Calendar, 
  CheckCircle, 
  AlertTriangle,
  Settings,
  Volume2,
  VolumeX
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Notification {
  id: string;
  type: 'message' | 'booking' | 'payment' | 'reminder';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  data?: any;
}

interface NotificationServiceProps {
  userId: string;
  onNotificationClick?: (notification: Notification) => void;
}

export function NotificationService({ userId, onNotificationClick }: NotificationServiceProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
      
      if (Notification.permission === 'default') {
        Notification.requestPermission().then((result) => {
          setPermission(result);
        });
      }
    }
  }, []);

  // Simulate real-time notifications
  useEffect(() => {
    const simulateNotifications = () => {
      const mockNotifications = [
        {
          id: '1',
          type: 'message' as const,
          title: 'New Message',
          message: 'Rajesh Kumar sent you a message about room availability',
          timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
          read: false,
          data: { senderId: 'owner-1', pgName: 'Comfort Zone PG' }
        },
        {
          id: '2',
          type: 'booking' as const,
          title: 'Booking Confirmed',
          message: 'Your booking for Comfort Zone PG has been confirmed',
          timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
          read: false,
          data: { bookingId: 'BK123456', pgName: 'Comfort Zone PG' }
        },
        {
          id: '3',
          type: 'reminder' as const,
          title: 'Check-in Reminder',
          message: 'Your check-in date is tomorrow at Comfort Zone PG',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          read: true,
          data: { checkInDate: '2024-01-21', pgName: 'Comfort Zone PG' }
        }
      ];

      setNotifications(mockNotifications);
    };

    simulateNotifications();

    // Simulate new notifications periodically
    const interval = setInterval(() => {
      const newNotification: Notification = {
        id: Date.now().toString(),
        type: Math.random() > 0.5 ? 'message' : 'booking',
        title: Math.random() > 0.5 ? 'New Message' : 'Booking Update',
        message: Math.random() > 0.5 
          ? 'You have a new message from a PG owner' 
          : 'Your booking status has been updated',
        timestamp: new Date(),
        read: false,
        data: {}
      };

      setNotifications(prev => [newNotification, ...prev]);
      
      // Show browser notification
      showBrowserNotification(newNotification);
      
      // Show toast notification
      toast(newNotification.title, {
        description: newNotification.message,
        action: {
          label: 'View',
          onClick: () => handleNotificationClick(newNotification)
        }
      });

      // Play notification sound
      if (soundEnabled) {
        playNotificationSound();
      }
    }, 30000); // Every 30 seconds for demo

    return () => clearInterval(interval);
  }, [soundEnabled]);

  const showBrowserNotification = (notification: Notification) => {
    if (permission === 'granted') {
      const browserNotification = new Notification(notification.title, {
        body: notification.message,
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        tag: notification.id,
        requireInteraction: true
      });

      browserNotification.onclick = () => {
        handleNotificationClick(notification);
        browserNotification.close();
        window.focus();
      };

      // Auto close after 5 seconds
      setTimeout(() => {
        browserNotification.close();
      }, 5000);
    }
  };

  const playNotificationSound = () => {
    try {
      // Create a simple notification sound using AudioContext
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (error) {
      console.log('Could not play notification sound:', error);
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    // Mark as read
    setNotifications(prev => 
      prev.map(n => 
        n.id === notification.id ? { ...n, read: true } : n
      )
    );

    // Call external handler
    if (onNotificationClick) {
      onNotificationClick(notification);
    }

    setIsOpen(false);
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'message':
        return <MessageCircle className="w-4 h-4 text-blue-500" />;
      case 'booking':
        return <Calendar className="w-4 h-4 text-green-500" />;
      case 'payment':
        return <CheckCircle className="w-4 h-4 text-purple-500" />;
      case 'reminder':
        return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      default:
        return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return timestamp.toLocaleDateString();
  };

  return (
    <div className="relative">
      {/* Notification Bell */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="relative"
      >
        {unreadCount > 0 ? (
          <BellRing className="w-5 h-5" />
        ) : (
          <Bell className="w-5 h-5" />
        )}
        
        {unreadCount > 0 && (
          <Badge 
            variant="destructive" 
            className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
          >
            {unreadCount > 99 ? '99+' : unreadCount}
          </Badge>
        )}
      </Button>

      {/* Notification Panel */}
      {isOpen && (
        <Card className="absolute right-0 top-12 w-80 max-h-96 shadow-lg z-50 border border-blue-200">
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              <h3>Notifications</h3>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="p-1"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="p-1"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            {unreadCount > 0 && (
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm text-muted-foreground">
                  {unreadCount} unread
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={markAllAsRead}
                  className="text-xs p-1 h-auto"
                >
                  Mark all read
                </Button>
              </div>
            )}
          </div>

          {notifications.length > 0 ? (
            <ScrollArea className="max-h-64">
              <div className="p-2">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
                      !notification.read ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                    }`}
                    onClick={() => handleNotificationClick(notification)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium truncate">
                            {notification.title}
                          </p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              clearNotification(notification.id);
                            }}
                            className="p-1 h-auto opacity-0 group-hover:opacity-100"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatTimestamp(notification.timestamp)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          ) : (
            <div className="p-8 text-center">
              <Bell className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No notifications</p>
            </div>
          )}

          {notifications.length > 0 && (
            <div className="p-3 border-t">
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllNotifications}
                className="w-full text-xs"
              >
                Clear All
              </Button>
            </div>
          )}
        </Card>
      )}

      {/* Permission Request */}
      {permission === 'default' && (
        <Card className="absolute right-0 top-12 w-80 shadow-lg z-50 border border-orange-200 bg-orange-50">
          <div className="p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-orange-800">
                  Enable Notifications
                </h4>
                <p className="text-xs text-orange-700 mt-1">
                  Get notified about new messages and booking updates
                </p>
                <Button
                  size="sm"
                  onClick={() => {
                    Notification.requestPermission().then((result) => {
                      setPermission(result);
                    });
                  }}
                  className="mt-2 bg-orange-500 hover:bg-orange-600 text-white"
                >
                  Allow Notifications
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

// Hook to use notifications in other components
export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date()
    };

    setNotifications(prev => [newNotification, ...prev]);

    // Show toast
    toast(notification.title, {
      description: notification.message
    });

    return newNotification.id;
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  return {
    notifications,
    addNotification,
    removeNotification,
    markAsRead
  };
}