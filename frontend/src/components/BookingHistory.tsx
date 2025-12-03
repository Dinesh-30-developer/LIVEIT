import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { 
  Calendar,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Eye,
  MessageCircle,
  Receipt,
  Download,
  RefreshCw
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Booking {
  id: string;
  pgName: string;
  pgImage: string;
  pgLocation: string;
  roomType: string;
  checkInDate: string;
  checkOutDate?: string;
  duration: number;
  monthlyRent: number;
  totalAmount: number;
  securityDeposit: number;
  status: 'confirmed' | 'pending' | 'active' | 'completed' | 'cancelled';
  bookingDate: string;
  paymentStatus: 'paid' | 'pending' | 'failed';
  ownerId: string;
  ownerName: string;
  specialRequests?: string;
}

interface BookingHistoryProps {
  userId: string;
  onViewPG?: (pgId: string) => void;
  onChatWithOwner?: (ownerId: string, pgName: string) => void;
}

export function BookingHistory({ userId, onViewPG, onChatWithOwner }: BookingHistoryProps) {
  const [activeTab, setActiveTab] = useState('all');

  // Mock booking data
  const mockBookings: Booking[] = [
    {
      id: 'BK1234567890',
      pgName: 'Comfort Zone PG',
      pgImage: 'https://images.unsplash.com/photo-1555854877-bab0e460b1e5?w=300&h=200&fit=crop',
      pgLocation: 'Koramangala, Bangalore',
      roomType: 'Double Sharing',
      checkInDate: '2024-02-01',
      duration: 6,
      monthlyRent: 12000,
      totalAmount: 96000,
      securityDeposit: 24000,
      status: 'active',
      bookingDate: '2024-01-20',
      paymentStatus: 'paid',
      ownerId: 'owner-1',
      ownerName: 'Rajesh Kumar',
      specialRequests: 'Vegetarian meals only'
    },
    {
      id: 'BK0987654321',
      pgName: 'Green Valley Residency',
      pgImage: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=300&h=200&fit=crop',
      pgLocation: 'HSR Layout, Bangalore',
      roomType: 'Single Occupancy',
      checkInDate: '2024-01-15',
      checkOutDate: '2024-01-20',
      duration: 3,
      monthlyRent: 15000,
      totalAmount: 75000,
      securityDeposit: 30000,
      status: 'completed',
      bookingDate: '2024-01-10',
      paymentStatus: 'paid',
      ownerId: 'owner-2',
      ownerName: 'Priya Sharma'
    },
    {
      id: 'BK1122334455',
      pgName: 'Urban Stay',
      pgImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&h=200&fit=crop',
      pgLocation: 'Indiranagar, Bangalore',
      roomType: 'Triple Sharing',
      checkInDate: '2024-03-01',
      duration: 12,
      monthlyRent: 9000,
      totalAmount: 126000,
      securityDeposit: 18000,
      status: 'confirmed',
      bookingDate: '2024-01-22',
      paymentStatus: 'pending',
      ownerId: 'owner-3',
      ownerName: 'Amit Patel'
    }
  ];

  const [bookings] = useState<Booking[]>(mockBookings);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-blue-100 text-blue-700 hover:bg-blue-200';
      case 'active':
        return 'bg-green-100 text-green-700 hover:bg-green-200';
      case 'completed':
        return 'bg-gray-100 text-gray-700 hover:bg-gray-200';
      case 'cancelled':
        return 'bg-red-100 text-red-700 hover:bg-red-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 hover:bg-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-4 h-4" />;
      case 'active':
        return <CheckCircle className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'text-green-600';
      case 'pending':
        return 'text-yellow-600';
      case 'failed':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const filterBookings = (filter: string) => {
    switch (filter) {
      case 'active':
        return bookings.filter(b => b.status === 'active');
      case 'upcoming':
        return bookings.filter(b => b.status === 'confirmed');
      case 'completed':
        return bookings.filter(b => b.status === 'completed');
      case 'cancelled':
        return bookings.filter(b => b.status === 'cancelled');
      default:
        return bookings;
    }
  };

  const BookingCard = ({ booking }: { booking: Booking }) => (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="flex">
          {/* Image */}
          <div className="w-32 h-32 flex-shrink-0">
            <ImageWithFallback
              src={booking.pgImage}
              alt={booking.pgName}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Content */}
          <div className="flex-1 p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-medium">{booking.pgName}</h4>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span>{booking.pgLocation}</span>
                </div>
              </div>
              <Badge className={getStatusColor(booking.status)}>
                {getStatusIcon(booking.status)}
                <span className="ml-1 capitalize">{booking.status}</span>
              </Badge>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Booking ID:</span>
                <span className="font-mono">{booking.id}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Room Type:</span>
                <span>{booking.roomType}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Check-in:</span>
                <span>{formatDate(booking.checkInDate)}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Duration:</span>
                <span>{booking.duration} months</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Amount:</span>
                <span className="font-medium">₹{booking.totalAmount.toLocaleString()}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Payment:</span>
                <span className={`font-medium capitalize ${getPaymentStatusColor(booking.paymentStatus)}`}>
                  {booking.paymentStatus}
                </span>
              </div>
            </div>

            <Separator className="my-3" />

            {/* Actions */}
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                View Details
              </Button>
              
              <Button 
                variant="outline" 
                size="sm" 
                className="flex items-center gap-1"
                onClick={() => onChatWithOwner?.(booking.ownerId, booking.pgName)}
              >
                <MessageCircle className="w-3 h-3" />
                Chat Owner
              </Button>
              
              <Button variant="outline" size="sm" className="flex items-center gap-1">
                <Receipt className="w-3 h-3" />
                Invoice
              </Button>
              
              {booking.status === 'pending' && (
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <RefreshCw className="w-3 h-3" />
                  Retry Payment
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            My Bookings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              <BookingList bookings={filterBookings('all')} />
            </TabsContent>
            
            <TabsContent value="active" className="mt-6">
              <BookingList bookings={filterBookings('active')} />
            </TabsContent>
            
            <TabsContent value="upcoming" className="mt-6">
              <BookingList bookings={filterBookings('upcoming')} />
            </TabsContent>
            
            <TabsContent value="completed" className="mt-6">
              <BookingList bookings={filterBookings('completed')} />
            </TabsContent>
            
            <TabsContent value="cancelled" className="mt-6">
              <BookingList bookings={filterBookings('cancelled')} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );

  function BookingList({ bookings }: { bookings: Booking[] }) {
    if (bookings.length === 0) {
      return (
        <div className="text-center py-8">
          <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
          <p className="text-gray-500">You don't have any bookings in this category yet.</p>
        </div>
      );
    }

    return (
      <ScrollArea className="h-[600px]">
        <div className="space-y-4">
          {bookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      </ScrollArea>
    );
  }
}