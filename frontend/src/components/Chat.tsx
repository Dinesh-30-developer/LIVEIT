import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import {
  ArrowLeft,
  Send,
  Paperclip,
  Phone,
  Video,
  MoreVertical,
  Clock,
  CheckCheck,
  Image as ImageIcon,
  MapPin,
  Calendar,
  Star
} from 'lucide-react';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'booking' | 'location';
  status: 'sent' | 'delivered' | 'read';
  attachments?: {
    type: string;
    url: string;
    name: string;
  }[];
}

interface ChatProps {
  ownerId: string;
  ownerName: string;
  pgName: string;
  currentUserId: string;
  onBack: () => void;
}

export function Chat({ ownerId, ownerName, pgName, currentUserId, onBack }: ChatProps) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Mock initial messages
  const initialMessages: Message[] = [
    {
      id: '1',
      senderId: ownerId,
      senderName: ownerName,
      senderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      content: `Hello! Thank you for your interest in ${pgName}. How can I help you today?`,
      timestamp: '2024-01-20T10:00:00Z',
      type: 'text',
      status: 'read'
    },
    {
      id: '2',
      senderId: currentUserId,
      senderName: 'You',
      senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      content: 'Hi! I\'m interested in the double sharing room. Is it still available?',
      timestamp: '2024-01-20T10:02:00Z',
      type: 'text',
      status: 'read'
    },
    {
      id: '3',
      senderId: ownerId,
      senderName: ownerName,
      senderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      content: 'Yes, we have 2 double sharing rooms available. Would you like to schedule a visit?',
      timestamp: '2024-01-20T10:05:00Z',
      type: 'text',
      status: 'read'
    }
  ];

  useEffect(() => {
    setMessages(initialMessages);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUserId,
      senderName: 'You',
      senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      content: message.trim(),
      timestamp: new Date().toISOString(),
      type: 'text',
      status: 'sent'
    };

    setMessages(prev => [...prev, newMessage]);
    setMessage('');

    // Simulate owner typing and response
    setTimeout(() => {
      setIsTyping(true);
    }, 500);

    setTimeout(() => {
      setIsTyping(false);
      const ownerResponse: Message = {
        id: (Date.now() + 1).toString(),
        senderId: ownerId,
        senderName: ownerName,
        senderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        content: getOwnerResponse(message.trim()),
        timestamp: new Date().toISOString(),
        type: 'text',
        status: 'sent'
      };
      setMessages(prev => [...prev, ownerResponse]);
    }, 2000);

    // Update message status
    setTimeout(() => {
      setMessages(prev => prev.map(msg => 
        msg.id === newMessage.id ? { ...msg, status: 'delivered' as const } : msg
      ));
    }, 1000);
  };

  const getOwnerResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('visit') || lowerMessage.includes('see')) {
      return 'Absolutely! I can arrange a visit for you. What time works best for you? We\'re available for visits between 10 AM to 7 PM.';
    } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('rent')) {
      return 'The double sharing room is ₹12,000 per month including meals. Security deposit is ₹24,000 (refundable). No hidden charges!';
    } else if (lowerMessage.includes('food') || lowerMessage.includes('meal')) {
      return 'We provide fresh home-cooked vegetarian meals - breakfast, lunch, and dinner. Our cook has been with us for 5 years and residents love the food!';
    } else if (lowerMessage.includes('rules') || lowerMessage.includes('timing')) {
      return 'We have flexible timings - entry till 11 PM on weekdays and 12 AM on weekends. No visitors after 9 PM. We maintain a peaceful environment for study and rest.';
    } else if (lowerMessage.includes('wifi') || lowerMessage.includes('internet')) {
      return 'We have high-speed fiber internet with 100 Mbps speed. WiFi is available in all rooms and common areas. Perfect for work from home!';
    } else {
      return 'That\'s a great question! Let me help you with that. Feel free to ask anything about the accommodation, facilities, or if you\'d like to schedule a visit.';
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const sendQuickMessage = (text: string) => {
    setMessage(text);
    inputRef.current?.focus();
  };

  const quickMessages = [
    "When can I visit?",
    "What's included in rent?",
    "Is WiFi available?",
    "What are the house rules?"
  ];

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-blue-50/30 via-white to-pink-50/30">
      {/* Header */}
      <div className="bg-white border-b border-blue-100 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Avatar className="h-10 w-10">
              <AvatarImage 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" 
                alt={ownerName} 
              />
              <AvatarFallback>{ownerName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-medium">{ownerName}</div>
              <div className="text-sm text-muted-foreground">
                Owner of {pgName}
                {isTyping && (
                  <span className="ml-2 text-green-600">
                    typing...
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Phone className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Video className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4 max-w-4xl mx-auto">
          {/* PG Info Card */}
          <Card className="p-4 bg-gradient-to-r from-blue-50 to-pink-50 border-blue-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">🏠</span>
              </div>
              <div>
                <div className="font-medium">{pgName}</div>
                <div className="text-sm text-muted-foreground flex items-center gap-2">
                  <MapPin className="w-3 h-3" />
                  Koramangala, Bangalore
                  <span>•</span>
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  4.5 (128 reviews)
                </div>
              </div>
            </div>
          </Card>

          {/* Chat Messages */}
          {messages.map((msg, index) => {
            const isCurrentUser = msg.senderId === currentUserId;
            const showAvatar = index === 0 || messages[index - 1].senderId !== msg.senderId;
            
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isCurrentUser && (
                  <Avatar className={`h-8 w-8 ${showAvatar ? '' : 'invisible'}`}>
                    <AvatarImage src={msg.senderAvatar} alt={msg.senderName} />
                    <AvatarFallback>{msg.senderName.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                
                <div className={`max-w-[70%] ${isCurrentUser ? 'order-first' : ''}`}>
                  <div
                    className={`rounded-2xl px-4 py-2 ${
                      isCurrentUser
                        ? 'bg-gradient-to-r from-blue-500 to-pink-500 text-white'
                        : 'bg-white border border-gray-200'
                    }`}
                  >
                    <p className="break-words">{msg.content}</p>
                  </div>
                  <div className={`flex items-center gap-1 mt-1 text-xs text-muted-foreground ${
                    isCurrentUser ? 'justify-end' : ''
                  }`}>
                    <Clock className="w-3 h-3" />
                    <span>{formatTime(msg.timestamp)}</span>
                    {isCurrentUser && (
                      <CheckCheck className={`w-3 h-3 ${
                        msg.status === 'read' ? 'text-blue-500' : ''
                      }`} />
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" 
                  alt={ownerName} 
                />
                <AvatarFallback>{ownerName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="bg-white border border-gray-200 rounded-2xl px-4 py-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Quick Messages */}
      <div className="px-4 py-2 bg-white border-t border-gray-100">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {quickMessages.map((text, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={() => sendQuickMessage(text)}
              className="whitespace-nowrap text-xs"
            >
              {text}
            </Button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-100 p-4">
        <div className="flex items-center gap-2 max-w-4xl mx-auto">
          <Button variant="ghost" size="sm" className="flex-shrink-0">
            <Paperclip className="w-4 h-4" />
          </Button>
          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="pr-12 rounded-full"
            />
            <Button
              onClick={sendMessage}
              size="sm"
              disabled={!message.trim()}
              className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 p-0 rounded-full bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}