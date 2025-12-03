import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Progress } from './ui/progress';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import {
  ArrowLeft,
  MapPin,
  Star,
  Wifi,
  Car,
  UtensilsCrossed,
  WashingMachine,
  Zap,
  Shield,
  Heart,
  Share2,
  Phone,
  Mail,
  MessageCircle,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Play,
  Users,
  Home,
  Bed,
  Bath,
  Square,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
// Simple date formatting function
const formatDate = (date: Date, formatStr: string) => {
  if (formatStr === 'PPP') {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
  if (formatStr === 'MMM dd, yyyy') {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    });
  }
  return date.toLocaleDateString();
};

interface PGDetailsData {
  id: string;
  name: string;
  location: string;
  fullAddress: string;
  distance: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: string[];
  detailedAmenities: {
    category: string;
    items: { name: string; available: boolean }[];
  }[];
  pgType: 'boys' | 'girls' | 'unisex';
  availability: number;
  totalBeds: number;
  verified: boolean;
  description: string;
  rules: string[];
  nearbyPlaces: { name: string; distance: string; type: string }[];
  owner: {
    name: string;
    avatar: string;
    phone: string;
    email: string;
    responseTime: string;
  };
  reviews: {
    id: string;
    user: { name: string; avatar: string };
    rating: number;
    comment: string;
    date: string;
    helpful: number;
  }[];
  roomTypes: {
    type: string;
    price: number;
    available: number;
    features: string[];
  }[];
}

interface PGDetailsProps {
  pgId: string;
  onBack: () => void;
  onChat: (ownerId: string, pgName: string) => void;
  onStartBooking: (bookingData: {
    pgId: string;
    pgName: string;
    pgLocation: string;
    roomTypes: {
      type: string;
      price: number;
      available: number;
      features: string[];
    }[];
  }) => void;
}

export function PGDetails({ pgId, onBack, onChat, onStartBooking }: PGDetailsProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [isBooking, setIsBooking] = useState(false);

  // Mock detailed PG data
  const pgData: PGDetailsData = {
    id: pgId,
    name: 'Comfort Zone PG',
    location: 'Koramangala, Bangalore',
    fullAddress: '123, 4th Cross, Koramangala 4th Block, Bangalore - 560034',
    distance: '2.3 km from you',
    price: 12000,
    rating: 4.5,
    reviewCount: 128,
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e460b1e5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&h=600&fit=crop'
    ],
    amenities: ['wifi', 'meals', 'laundry', 'security', 'parking', 'power', 'gym', 'ac'],
    detailedAmenities: [
      {
        category: 'Basic Facilities',
        items: [
          { name: 'High-Speed WiFi', available: true },
          { name: '24/7 Power Backup', available: true },
          { name: 'Daily Housekeeping', available: true },
          { name: 'Laundry Service', available: true }
        ]
      },
      {
        category: 'Meals & Kitchen',
        items: [
          { name: 'Home-cooked Meals', available: true },
          { name: 'Separate Kitchen Access', available: false },
          { name: 'Refrigerator', available: true },
          { name: 'RO Water', available: true }
        ]
      },
      {
        category: 'Security & Safety',
        items: [
          { name: '24/7 Security Guard', available: true },
          { name: 'CCTV Surveillance', available: true },
          { name: 'Biometric Access', available: true },
          { name: 'Fire Safety Equipment', available: true }
        ]
      },
      {
        category: 'Recreation',
        items: [
          { name: 'Gym/Fitness Center', available: true },
          { name: 'TV Lounge', available: true },
          { name: 'Terrace Garden', available: false },
          { name: 'Game Room', available: false }
        ]
      }
    ],
    pgType: 'boys',
    availability: 3,
    totalBeds: 20,
    verified: true,
    description: 'A comfortable and secure PG accommodation in the heart of Koramangala. Perfect for working professionals and students. We provide a homely atmosphere with all modern amenities.',
    rules: [
      'No visitors after 9 PM',
      'No smoking or alcohol inside premises',
      'Maintain cleanliness in common areas',
      'No loud music after 10 PM',
      'Advance notice required for leaves'
    ],
    nearbyPlaces: [
      { name: 'Forum Mall', distance: '0.5 km', type: 'shopping' },
      { name: 'Koramangala Metro', distance: '0.8 km', type: 'transport' },
      { name: 'Apollo Hospital', distance: '1.2 km', type: 'healthcare' },
      { name: 'Christ University', distance: '2.1 km', type: 'education' }
    ],
    owner: {
      name: 'Rajesh Kumar',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      phone: '+91 9876543210',
      email: 'rajesh.kumar@gmail.com',
      responseTime: 'Usually responds within 2 hours'
    },
    reviews: [
      {
        id: '1',
        user: { name: 'Amit Sharma', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
        rating: 5,
        comment: 'Excellent PG with great facilities. The owner is very cooperative and the food is amazing!',
        date: '2024-01-15',
        helpful: 12
      },
      {
        id: '2',
        user: { name: 'Priya Patel', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' },
        rating: 4,
        comment: 'Good location and clean rooms. WiFi speed could be better but overall satisfied.',
        date: '2024-01-10',
        helpful: 8
      },
      {
        id: '3',
        user: { name: 'Rohit Singh', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face' },
        rating: 4,
        comment: 'Safe and secure place. Great for working professionals. Highly recommend!',
        date: '2024-01-05',
        helpful: 15
      }
    ],
    roomTypes: [
      { type: 'Single Occupancy', price: 15000, available: 1, features: ['AC', 'Attached Bathroom', 'Study Table', 'Wardrobe'] },
      { type: 'Double Sharing', price: 12000, available: 2, features: ['AC', 'Shared Bathroom', 'Study Table', 'Wardrobe'] },
      { type: 'Triple Sharing', price: 9000, available: 0, features: ['Fan', 'Shared Bathroom', 'Study Table', 'Wardrobe'] }
    ]
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % pgData.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + pgData.images.length) % pgData.images.length);
  };

  const handleBooking = () => {
    onStartBooking({
      pgId: pgData.id,
      pgName: pgData.name,
      pgLocation: pgData.location,
      roomTypes: pgData.roomTypes
    });
  };

  const ratingBreakdown = [
    { stars: 5, count: 65, percentage: 51 },
    { stars: 4, count: 40, percentage: 31 },
    { stars: 3, count: 15, percentage: 12 },
    { stars: 2, count: 5, percentage: 4 },
    { stars: 1, count: 3, percentage: 2 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-pink-50/30">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Heart className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <Card className="overflow-hidden">
              <div className="relative">
                <div className="aspect-[16/10] relative overflow-hidden">
                  <ImageWithFallback
                    src={pgData.images[currentImageIndex]}
                    alt={`${pgData.name} - Image ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  
                  {/* Navigation */}
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 p-0 bg-white/90 hover:bg-white"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 p-0 bg-white/90 hover:bg-white"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {pgData.images.length}
                  </div>
                </div>
                
                {/* Thumbnails */}
                <div className="p-4 bg-gray-50">
                  <div className="flex gap-2 overflow-x-auto">
                    {pgData.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                          index === currentImageIndex ? 'border-blue-500' : 'border-transparent'
                        }`}
                      >
                        <ImageWithFallback
                          src={image}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Basic Info */}
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h1>{pgData.name}</h1>
                      {pgData.verified && (
                        <Badge className="bg-green-500 hover:bg-green-600">
                          <Shield className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                      <Badge className="bg-blue-100 text-blue-700">
                        {pgData.pgType.charAt(0).toUpperCase() + pgData.pgType.slice(1)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{pgData.location} • {pgData.distance}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        <span>{pgData.rating}</span>
                        <span className="text-muted-foreground">({pgData.reviewCount} reviews)</span>
                      </div>
                      <div className="flex items-center gap-1 text-green-600">
                        <Bed className="w-4 h-4" />
                        <span>{pgData.availability} beds available</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-semibold">₹{pgData.price.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">per month</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{pgData.description}</p>
              </CardContent>
            </Card>

            {/* Room Types */}
            <Card>
              <CardHeader>
                <CardTitle>Room Types & Pricing</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pgData.roomTypes.map((room, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <h4>{room.type}</h4>
                        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                          {room.features.map((feature, idx) => (
                            <span key={idx} className="flex items-center gap-1">
                              <CheckCircle className="w-3 h-3 text-green-500" />
                              {feature}
                            </span>
                          ))}
                        </div>
                        <div className="text-sm">
                          {room.available > 0 ? (
                            <span className="text-green-600">{room.available} rooms available</span>
                          ) : (
                            <span className="text-red-600">Currently unavailable</span>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold">₹{room.price.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">per month</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card>
              <CardHeader>
                <CardTitle>Amenities & Facilities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {pgData.detailedAmenities.map((category, index) => (
                    <div key={index}>
                      <h4 className="mb-3">{category.category}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {category.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            {item.available ? (
                              <CheckCircle className="w-4 h-4 text-green-500" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-red-500" />
                            )}
                            <span className={item.available ? '' : 'text-muted-foreground line-through'}>
                              {item.name}
                            </span>
                          </div>
                        ))}
                      </div>
                      {index < pgData.detailedAmenities.length - 1 && <Separator className="mt-6" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Rules */}
            <Card>
              <CardHeader>
                <CardTitle>House Rules</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-3">
                  {pgData.rules.map((rule, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                      <span>{rule}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader>
                <CardTitle>Reviews & Ratings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Rating Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-600">{pgData.rating}</div>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-5 h-5 ${
                              star <= Math.round(pgData.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        Based on {pgData.reviewCount} reviews
                      </div>
                    </div>
                    <div className="space-y-2">
                      {ratingBreakdown.map((item) => (
                        <div key={item.stars} className="flex items-center gap-2">
                          <span className="text-sm w-6">{item.stars}★</span>
                          <Progress value={item.percentage} className="flex-1" />
                          <span className="text-sm text-muted-foreground w-8">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Individual Reviews */}
                  <div className="space-y-6">
                    {pgData.reviews.slice(0, showAllReviews ? undefined : 3).map((review) => (
                      <div key={review.id} className="space-y-3">
                        <div className="flex items-start gap-3">
                          <Avatar>
                            <AvatarImage src={review.user.avatar} alt={review.user.name} />
                            <AvatarFallback>{review.user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{review.user.name}</span>
                              <div className="flex items-center">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={`w-4 h-4 ${
                                      star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-muted-foreground">
                                {formatDate(new Date(review.date), 'MMM dd, yyyy')}
                              </span>
                            </div>
                            <p className="text-sm">{review.comment}</p>
                            <div className="flex items-center gap-4 mt-2">
                              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
                                👍 Helpful ({review.helpful})
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {pgData.reviews.length > 3 && (
                    <Button
                      variant="outline"
                      onClick={() => setShowAllReviews(!showAllReviews)}
                      className="w-full"
                    >
                      {showAllReviews ? 'Show Less' : `Show All ${pgData.reviews.length} Reviews`}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact & Booking */}
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Contact Owner</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={pgData.owner.avatar} alt={pgData.owner.name} />
                    <AvatarFallback>{pgData.owner.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{pgData.owner.name}</div>
                    <div className="text-sm text-muted-foreground">{pgData.owner.responseTime}</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call
                  </Button>
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </Button>
                </div>

                <Button
                  onClick={() => onChat(pgData.owner.name, pgData.name)}
                  className="w-full bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Start Chat
                </Button>

                <Separator />

                {/* Quick Booking */}
                <div className="space-y-3">
                  <h4>Quick Booking</h4>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start">
                        <CalendarIcon className="w-4 h-4 mr-2" />
                        {selectedDate ? formatDate(selectedDate, 'PPP') : 'Select move-in date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  
                  <Button
                    onClick={handleBooking}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                  >
                    Book Now
                  </Button>
                  
                  <p className="text-xs text-center text-muted-foreground">
                    No booking fees. Pay directly to owner.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Nearby Places */}
            <Card>
              <CardHeader>
                <CardTitle>Nearby Places</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pgData.nearbyPlaces.map((place, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-blue-500" />
                        <span>{place.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{place.distance}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}