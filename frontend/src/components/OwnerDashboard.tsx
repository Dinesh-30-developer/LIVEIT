import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Avatar, AvatarContent, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import {
  Plus,
  Home,
  Users,
  MessageCircle,
  Calendar,
  TrendingUp,
  Settings,
  Bell,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Star,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  Clock,
  AlertTriangle,
  IndianRupee,
  Bed,
  Building,
  UserCheck,
  MessageSquare,
  BellRing,
  BarChart3,
  DollarSign,
  Wrench,
  ClipboardList,
  ChevronRight,
  ThumbsUp,
  ThumbsDown,
  Send,
  User
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OwnerDashboardProps {
  userData: any;
  onViewMessages: () => void;
  onLogout: () => void;
  onNavigate: (view: 'createListing' | 'tenantManagement' | 'paymentTracking') => void;
}

interface BookingRequest {
  id: string;
  tenantName: string;
  tenantEmail: string;
  tenantPhone: string;
  tenantAvatar?: string;
  pgName: string;
  roomType: string;
  checkInDate: string;
  duration: number;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'rejected';
  requestDate: string;
  specialRequests?: string;
}

interface ChatConversation {
  id: string;
  tenantName: string;
  tenantAvatar?: string;
  pgName: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  status: 'active' | 'archived';
}

interface PGMaintenance {
  id: string;
  pgName: string;
  totalRooms: number;
  occupiedRooms: number;
  vacantRooms: number;
  totalBeds: number;
  occupiedBeds: number;
  vacantBeds: number;
  monthlyRevenue: number;
  pendingPayments: number;
  overduePayments: number;
  averageRating: number;
  totalReviews: number;
  maintenanceIssues: number;
  lastUpdated: string;
}

interface Feedback {
  id: string;
  tenantName: string;
  pgName: string;
  rating: number;
  comment: string;
  date: string;
  category: 'cleanliness' | 'food' | 'security' | 'maintenance' | 'general';
  status: 'new' | 'responded' | 'resolved';
}

interface NotificationReminder {
  id: string;
  type: 'payment' | 'maintenance' | 'lease_expiry' | 'inspection' | 'document';
  title: string;
  description: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  pgName: string;
  tenantName?: string;
  isCompleted: boolean;
}

export function OwnerDashboard({ userData, onViewMessages, onLogout, onNavigate }: OwnerDashboardProps) {
  const [activeSection, setActiveSection] = useState<'bookings' | 'pg-details'>('bookings');
  const [activeBookingTab, setActiveBookingTab] = useState('overview');
  const [activePGTab, setActivePGTab] = useState('overview');

  // Mock data for bookings section
  const mockBookingRequests: BookingRequest[] = [
    {
      id: '1',
      tenantName: 'Rahul Sharma',
      tenantEmail: 'rahul@example.com',
      tenantPhone: '+91 9876543210',
      tenantAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      pgName: 'Comfort Zone PG',
      roomType: 'Double Sharing',
      checkInDate: '2024-02-15',
      duration: 6,
      totalAmount: 96000,
      status: 'pending',
      requestDate: '2024-01-20',
      specialRequests: 'Vegetarian meals only'
    },
    {
      id: '2',
      tenantName: 'Priya Patel',
      tenantEmail: 'priya@example.com',
      tenantPhone: '+91 8765432109',
      tenantAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      pgName: 'Safe Haven Girls PG',
      roomType: 'Single Occupancy',
      checkInDate: '2024-02-10',
      duration: 12,
      totalAmount: 210000,
      status: 'confirmed',
      requestDate: '2024-01-18'
    }
  ];

  const mockChatConversations: ChatConversation[] = [
    {
      id: '1',
      tenantName: 'Rahul Sharma',
      tenantAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      pgName: 'Comfort Zone PG',
      lastMessage: 'Thank you for confirming my booking!',
      timestamp: '10:30 AM',
      unreadCount: 2,
      status: 'active'
    },
    {
      id: '2',
      tenantName: 'Priya Patel',
      tenantAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      pgName: 'Safe Haven Girls PG',
      lastMessage: 'Is parking available?',
      timestamp: '9:15 AM',
      unreadCount: 0,
      status: 'active'
    }
  ];

  // Mock data for PG details section
  const mockPGMaintenance: PGMaintenance[] = [
    {
      id: '1',
      pgName: 'Comfort Zone PG',
      totalRooms: 20,
      occupiedRooms: 17,
      vacantRooms: 3,
      totalBeds: 35,
      occupiedBeds: 28,
      vacantBeds: 7,
      monthlyRevenue: 204000,
      pendingPayments: 2,
      overduePayments: 1,
      averageRating: 4.5,
      totalReviews: 128,
      maintenanceIssues: 3,
      lastUpdated: '2024-01-20'
    },
    {
      id: '2',
      pgName: 'Safe Haven Girls PG',
      totalRooms: 15,
      occupiedRooms: 12,
      vacantRooms: 3,
      totalBeds: 24,
      occupiedBeds: 18,
      vacantBeds: 6,
      monthlyRevenue: 180000,
      pendingPayments: 1,
      overduePayments: 0,
      averageRating: 4.2,
      totalReviews: 89,
      maintenanceIssues: 1,
      lastUpdated: '2024-01-19'
    }
  ];

  const mockFeedback: Feedback[] = [
    {
      id: '1',
      tenantName: 'Rahul Sharma',
      pgName: 'Comfort Zone PG',
      rating: 5,
      comment: 'Excellent facilities and very clean rooms. The food quality is amazing!',
      date: '2024-01-18',
      category: 'general',
      status: 'new'
    },
    {
      id: '2',
      tenantName: 'Anita Kumar',
      pgName: 'Safe Haven Girls PG',
      rating: 4,
      comment: 'Good security but the WiFi could be faster in common areas.',
      date: '2024-01-17',
      category: 'maintenance',
      status: 'responded'
    }
  ];

  const mockNotificationReminders: NotificationReminder[] = [
    {
      id: '1',
      type: 'payment',
      title: 'Overdue Payment Reminder',
      description: 'Amit Kumar has overdue payment of ₹9,000 for December rent',
      dueDate: '2024-01-15',
      priority: 'high',
      pgName: 'Comfort Zone PG',
      tenantName: 'Amit Kumar',
      isCompleted: false
    },
    {
      id: '2',
      type: 'maintenance',
      title: 'Monthly Inspection Due',
      description: 'Monthly safety inspection for all rooms and common areas',
      dueDate: '2024-01-25',
      priority: 'medium',
      pgName: 'Safe Haven Girls PG',
      isCompleted: false
    },
    {
      id: '3',
      type: 'lease_expiry',
      title: 'Lease Renewal Notice',
      description: 'Priya Patel lease expires in 30 days - send renewal notice',
      dueDate: '2024-02-10',
      priority: 'medium',
      pgName: 'Safe Haven Girls PG',
      tenantName: 'Priya Patel',
      isCompleted: true
    }
  ];

  const [bookingRequests] = useState<BookingRequest[]>(mockBookingRequests);
  const [chatConversations] = useState<ChatConversation[]>(mockChatConversations);
  const [pgMaintenance] = useState<PGMaintenance[]>(mockPGMaintenance);
  const [feedback] = useState<Feedback[]>(mockFeedback);
  const [notificationReminders] = useState<NotificationReminder[]>(mockNotificationReminders);

  const totalRevenue = pgMaintenance.reduce((sum, pg) => sum + pg.monthlyRevenue, 0);
  const totalOccupancy = pgMaintenance.reduce((sum, pg) => sum + pg.occupiedRooms, 0);
  const totalRooms = pgMaintenance.reduce((sum, pg) => sum + pg.totalRooms, 0);
  const occupancyRate = totalRooms > 0 ? Math.round((totalOccupancy / totalRooms) * 100) : 0;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'confirmed':
        return 'bg-green-100 text-green-700';
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'low':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-pink-50/30">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">🏠</span>
                </div>
                <h1 className="bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
                  LIVIT Owner Portal
                </h1>
              </div>
              <Badge className="bg-pink-100 text-pink-700">
                Owner
              </Badge>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={onViewMessages}>
                <MessageCircle className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onLogout}>
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2>Welcome back, {userData?.fullName}!</h2>
          <p className="text-muted-foreground">
            Manage your bookings and property details from your dashboard
          </p>
        </div>

        {/* Main Section Tabs */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
            <button
              onClick={() => setActiveSection('bookings')}
              className={`px-6 py-2 rounded-md transition-all ${
                activeSection === 'bookings'
                  ? 'bg-white shadow-sm text-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Bookings Management
              </div>
            </button>
            <button
              onClick={() => setActiveSection('pg-details')}
              className={`px-6 py-2 rounded-md transition-all ${
                activeSection === 'pg-details'
                  ? 'bg-white shadow-sm text-pink-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4" />
                PG Details & Maintenance
              </div>
            </button>
          </div>
        </div>

        {/* Bookings Management Section */}
        {activeSection === 'bookings' && (
          <div className="space-y-6">
            <Tabs value={activeBookingTab} onValueChange={setActiveBookingTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="bookings">Booking Requests</TabsTrigger>
                <TabsTrigger value="chats">Chat Management</TabsTrigger>
                <TabsTrigger value="confirmations">Confirmations</TabsTrigger>
              </TabsList>

              {/* Bookings Overview */}
              <TabsContent value="overview" className="space-y-6">
                {/* Owner Profile Card */}
                <Card className="border-blue-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <UserCheck className="w-5 h-5 text-blue-600" />
                      Owner Profile
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarFallback className="bg-blue-100 text-blue-700">
                          {userData?.fullName?.split(' ').map(n => n[0]).join('') || 'OM'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-2">
                        <h3>{userData?.fullName}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            <span>{userData?.email}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            <span>{userData?.phone}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-100 text-green-700">Verified Owner</Badge>
                          <Badge className="bg-blue-100 text-blue-700">{userData?.experience || '5+'} Years Experience</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Booking Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Pending Requests</p>
                          <p className="text-2xl font-bold text-yellow-600">
                            {bookingRequests.filter(b => b.status === 'pending').length}
                          </p>
                        </div>
                        <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                          <Clock className="w-5 h-5 text-yellow-600" />
                        </div>
                      </div>
                      <p className="text-xs text-yellow-600 mt-2">Needs attention</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Confirmed Bookings</p>
                          <p className="text-2xl font-bold text-green-600">
                            {bookingRequests.filter(b => b.status === 'confirmed').length}
                          </p>
                        </div>
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                      </div>
                      <p className="text-xs text-green-600 mt-2">This month</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Active Chats</p>
                          <p className="text-2xl font-bold text-blue-600">
                            {chatConversations.filter(c => c.status === 'active').length}
                          </p>
                        </div>
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <MessageCircle className="w-5 h-5 text-blue-600" />
                        </div>
                      </div>
                      <p className="text-xs text-blue-600 mt-2">
                        {chatConversations.reduce((sum, c) => sum + c.unreadCount, 0)} unread
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Booking Requests */}
              <TabsContent value="bookings" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3>Booking Requests</h3>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  {bookingRequests.map((request) => (
                    <Card key={request.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <Avatar className="w-12 h-12">
                              {request.tenantAvatar ? (
                                <ImageWithFallback
                                  src={request.tenantAvatar}
                                  alt={request.tenantName}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <AvatarFallback>
                                  {request.tenantName.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              )}
                            </Avatar>
                            <div className="space-y-2">
                              <div>
                                <h4 className="font-medium">{request.tenantName}</h4>
                                <p className="text-sm text-muted-foreground">{request.pgName} • {request.roomType}</p>
                              </div>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                <div>
                                  <p className="text-muted-foreground">Check-in</p>
                                  <p className="font-medium">{formatDate(request.checkInDate)}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Duration</p>
                                  <p className="font-medium">{request.duration} months</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Amount</p>
                                  <p className="font-medium">₹{request.totalAmount.toLocaleString()}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Contact</p>
                                  <p className="font-medium">{request.tenantPhone}</p>
                                </div>
                              </div>
                              {request.specialRequests && (
                                <div>
                                  <p className="text-sm text-muted-foreground">Special Requests:</p>
                                  <p className="text-sm">{request.specialRequests}</p>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <Badge className={getStatusColor(request.status)}>
                              {request.status}
                            </Badge>
                            {request.status === 'pending' && (
                              <div className="flex gap-2">
                                <Button size="sm" className="bg-green-500 hover:bg-green-600">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Approve
                                </Button>
                                <Button variant="outline" size="sm">
                                  Reject
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Chat Management */}
              <TabsContent value="chats" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3>Active Conversations</h3>
                  <Button className="bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    View All Chats
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {chatConversations.map((chat) => (
                    <Card key={chat.id} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            {chat.tenantAvatar ? (
                              <ImageWithFallback
                                src={chat.tenantAvatar}
                                alt={chat.tenantName}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <AvatarFallback>
                                {chat.tenantName.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            )}
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium truncate">{chat.tenantName}</h4>
                              <div className="flex items-center gap-2">
                                {chat.unreadCount > 0 && (
                                  <Badge className="bg-red-100 text-red-700">
                                    {chat.unreadCount}
                                  </Badge>
                                )}
                                <ChevronRight className="w-4 h-4 text-muted-foreground" />
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground">{chat.pgName}</p>
                            <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                            <p className="text-xs text-muted-foreground mt-1">{chat.timestamp}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Confirmations */}
              <TabsContent value="confirmations" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3>Recent Confirmations</h3>
                  <Button variant="outline">
                    <ClipboardList className="w-4 h-4 mr-2" />
                    View All
                  </Button>
                </div>

                <div className="space-y-4">
                  {bookingRequests.filter(r => r.status === 'confirmed').map((confirmation) => (
                    <Card key={confirmation.id} className="border-green-200">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium">{confirmation.tenantName}</h4>
                            <p className="text-sm text-muted-foreground">
                              Booking confirmed for {confirmation.pgName} • Check-in: {formatDate(confirmation.checkInDate)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-green-600">₹{confirmation.totalAmount.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">{confirmation.duration} months</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}

        {/* PG Details & Maintenance Section */}
        {activeSection === 'pg-details' && (
          <div className="space-y-6">
            <Tabs value={activePGTab} onValueChange={setActivePGTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="occupancy">Room & Bed Status</TabsTrigger>
                <TabsTrigger value="revenue">Revenue & Payments</TabsTrigger>
                <TabsTrigger value="feedback">Feedback</TabsTrigger>
                <TabsTrigger value="reminders">Notifications</TabsTrigger>
              </TabsList>

              {/* PG Overview */}
              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Revenue</p>
                          <p className="text-2xl font-bold text-green-600">₹{totalRevenue.toLocaleString()}</p>
                        </div>
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <IndianRupee className="w-5 h-5 text-green-600" />
                        </div>
                      </div>
                      <p className="text-xs text-green-600 mt-2">Monthly income</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Occupancy Rate</p>
                          <p className="text-2xl font-bold text-blue-600">{occupancyRate}%</p>
                        </div>
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <TrendingUp className="w-5 h-5 text-blue-600" />
                        </div>
                      </div>
                      <p className="text-xs text-blue-600 mt-2">{totalOccupancy}/{totalRooms} rooms</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Active PGs</p>
                          <p className="text-2xl font-bold text-purple-600">{pgMaintenance.length}</p>
                        </div>
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Building className="w-5 h-5 text-purple-600" />
                        </div>
                      </div>
                      <p className="text-xs text-purple-600 mt-2">Properties</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Pending Issues</p>
                          <p className="text-2xl font-bold text-orange-600">
                            {pgMaintenance.reduce((sum, pg) => sum + pg.maintenanceIssues, 0)}
                          </p>
                        </div>
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                          <Wrench className="w-5 h-5 text-orange-600" />
                        </div>
                      </div>
                      <p className="text-xs text-orange-600 mt-2">Maintenance</p>
                    </CardContent>
                  </Card>
                </div>

                {/* PG Management Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => onNavigate('createListing')}>
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Plus className="w-6 h-6 text-blue-600" />
                      </div>
                      <h4>Add New PG</h4>
                      <p className="text-sm text-muted-foreground">Create a new property listing</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => onNavigate('tenantManagement')}>
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Users className="w-6 h-6 text-green-600" />
                      </div>
                      <h4>Manage Tenants</h4>
                      <p className="text-sm text-muted-foreground">View and manage tenant information</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => onNavigate('paymentTracking')}>
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <DollarSign className="w-6 h-6 text-purple-600" />
                      </div>
                      <h4>Payment Tracking</h4>
                      <p className="text-sm text-muted-foreground">Track payments and dues</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Room & Bed Status */}
              <TabsContent value="occupancy" className="space-y-6">
                <h3>Room & Bed Occupancy Status</h3>
                
                <div className="space-y-6">
                  {pgMaintenance.map((pg) => (
                    <Card key={pg.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{pg.pgName}</CardTitle>
                          <Badge className="bg-blue-100 text-blue-700">
                            Last updated: {formatDate(pg.lastUpdated)}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {/* Room Status */}
                          <div className="space-y-4">
                            <h4 className="flex items-center gap-2">
                              <Home className="w-4 h-4" />
                              Room Status
                            </h4>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Total Rooms</span>
                                <span className="font-medium">{pg.totalRooms}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Occupied</span>
                                <span className="font-medium text-green-600">{pg.occupiedRooms}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Vacant</span>
                                <span className="font-medium text-blue-600">{pg.vacantRooms}</span>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span>Occupancy Rate</span>
                                  <span>{Math.round((pg.occupiedRooms / pg.totalRooms) * 100)}%</span>
                                </div>
                                <Progress 
                                  value={(pg.occupiedRooms / pg.totalRooms) * 100} 
                                  className="h-2"
                                />
                              </div>
                            </div>
                          </div>

                          {/* Bed Status */}
                          <div className="space-y-4">
                            <h4 className="flex items-center gap-2">
                              <Bed className="w-4 h-4" />
                              Bed Status
                            </h4>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Total Beds</span>
                                <span className="font-medium">{pg.totalBeds}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Occupied</span>
                                <span className="font-medium text-green-600">{pg.occupiedBeds}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Vacant</span>
                                <span className="font-medium text-blue-600">{pg.vacantBeds}</span>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span>Occupancy Rate</span>
                                  <span>{Math.round((pg.occupiedBeds / pg.totalBeds) * 100)}%</span>
                                </div>
                                <Progress 
                                  value={(pg.occupiedBeds / pg.totalBeds) * 100} 
                                  className="h-2"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Revenue & Payments */}
              <TabsContent value="revenue" className="space-y-6">
                <h3>Revenue & Payment Details</h3>
                
                <div className="space-y-6">
                  {pgMaintenance.map((pg) => (
                    <Card key={pg.id}>
                      <CardHeader>
                        <CardTitle className="text-lg">{pg.pgName}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                              <IndianRupee className="w-5 h-5 text-green-600" />
                            </div>
                            <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                            <p className="font-bold text-green-600">₹{pg.monthlyRevenue.toLocaleString()}</p>
                          </div>
                          
                          <div className="text-center p-4 bg-yellow-50 rounded-lg">
                            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                              <Clock className="w-5 h-5 text-yellow-600" />
                            </div>
                            <p className="text-sm text-muted-foreground">Pending Payments</p>
                            <p className="font-bold text-yellow-600">{pg.pendingPayments}</p>
                          </div>
                          
                          <div className="text-center p-4 bg-red-50 rounded-lg">
                            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                              <AlertTriangle className="w-5 h-5 text-red-600" />
                            </div>
                            <p className="text-sm text-muted-foreground">Overdue Payments</p>
                            <p className="font-bold text-red-600">{pg.overduePayments}</p>
                          </div>
                          
                          <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                              <BarChart3 className="w-5 h-5 text-blue-600" />
                            </div>
                            <p className="text-sm text-muted-foreground">Collection Rate</p>
                            <p className="font-bold text-blue-600">
                              {Math.round(((pg.occupiedRooms - pg.overduePayments) / pg.occupiedRooms) * 100)}%
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Feedback */}
              <TabsContent value="feedback" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3>Tenant Feedback & Reviews</h3>
                  <div className="flex items-center gap-2">
                    <Select defaultValue="all">
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Reviews</SelectItem>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="responded">Responded</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  {feedback.map((review) => (
                    <Card key={review.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start gap-4">
                            <Avatar className="w-10 h-10">
                              <AvatarFallback>
                                {review.tenantName.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="font-medium">{review.tenantName}</h4>
                              <p className="text-sm text-muted-foreground">{review.pgName}</p>
                              <div className="flex items-center gap-1 mt-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < review.rating
                                        ? 'fill-yellow-400 text-yellow-400'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                                <span className="text-sm text-muted-foreground ml-1">
                                  {formatDate(review.date)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Badge className={review.status === 'new' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}>
                            {review.status}
                          </Badge>
                        </div>
                        
                        <p className="text-sm mb-4">{review.comment}</p>
                        
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">
                            {review.category}
                          </Badge>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <ThumbsUp className="w-3 h-3 mr-1" />
                              Helpful
                            </Button>
                            <Button variant="outline" size="sm">
                              <Send className="w-3 h-3 mr-1" />
                              Respond
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Notifications & Reminders */}
              <TabsContent value="reminders" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3>Notification Reminders</h3>
                  <Button className="bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600">
                    <BellRing className="w-4 h-4 mr-2" />
                    Set New Reminder
                  </Button>
                </div>

                <div className="space-y-4">
                  {notificationReminders.map((reminder) => (
                    <Card key={reminder.id} className={`${reminder.isCompleted ? 'opacity-50' : ''} hover:shadow-md transition-all`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              reminder.type === 'payment' ? 'bg-red-100' :
                              reminder.type === 'maintenance' ? 'bg-orange-100' :
                              reminder.type === 'lease_expiry' ? 'bg-blue-100' : 'bg-gray-100'
                            }`}>
                              {reminder.type === 'payment' && <IndianRupee className="w-5 h-5 text-red-600" />}
                              {reminder.type === 'maintenance' && <Wrench className="w-5 h-5 text-orange-600" />}
                              {reminder.type === 'lease_expiry' && <Calendar className="w-5 h-5 text-blue-600" />}
                              {reminder.type === 'inspection' && <Eye className="w-5 h-5 text-purple-600" />}
                              {reminder.type === 'document' && <ClipboardList className="w-5 h-5 text-gray-600" />}
                            </div>
                            <div className="space-y-2">
                              <div>
                                <h4 className="font-medium">{reminder.title}</h4>
                                <p className="text-sm text-muted-foreground">{reminder.description}</p>
                              </div>
                              <div className="flex items-center gap-4 text-sm">
                                <div className="flex items-center gap-1">
                                  <Building className="w-3 h-3" />
                                  <span>{reminder.pgName}</span>
                                </div>
                                {reminder.tenantName && (
                                  <div className="flex items-center gap-1">
                                    <User className="w-3 h-3" />
                                    <span>{reminder.tenantName}</span>
                                  </div>
                                )}
                                <div className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  <span>Due: {formatDate(reminder.dueDate)}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <Badge className={getPriorityColor(reminder.priority)}>
                              {reminder.priority} priority
                            </Badge>
                            {!reminder.isCompleted ? (
                              <Button size="sm" variant="outline">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Mark Complete
                              </Button>
                            ) : (
                              <Badge className="bg-green-100 text-green-700">
                                Completed
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  );
}