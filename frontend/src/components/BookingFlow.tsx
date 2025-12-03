import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import {
  ArrowLeft,
  ArrowRight,
  Calendar as CalendarIcon,
  CreditCard,
  Shield,
  CheckCircle,
  AlertTriangle,
  Clock,
  MapPin,
  User,
  Phone,
  Mail,
  Home,
  Bed,
  Calendar as CalIcon,
  Receipt,
  Lock,
  Smartphone
} from 'lucide-react';

interface BookingFlowProps {
  pgId: string;
  pgName: string;
  pgLocation: string;
  roomTypes: {
    type: string;
    price: number;
    available: number;
    features: string[];
  }[];
  onBack: () => void;
  onBookingComplete: (bookingId: string) => void;
}

interface BookingData {
  roomType: string;
  checkInDate: Date | null;
  duration: number; // in months
  personalDetails: {
    fullName: string;
    email: string;
    phone: string;
    emergencyContact: string;
    occupation: string;
    company: string;
    idType: string;
    idNumber: string;
  };
  preferences: {
    foodPreference: string;
    specialRequests: string;
    hasVehicle: boolean;
    petFriendly: boolean;
  };
  payment: {
    method: string;
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    nameOnCard: string;
    upiId: string;
  };
}

type BookingStep = 'selection' | 'details' | 'payment' | 'confirmation';

export function BookingFlow({ pgId, pgName, pgLocation, roomTypes, onBack, onBookingComplete }: BookingFlowProps) {
  const [currentStep, setCurrentStep] = useState<BookingStep>('selection');
  const [bookingData, setBookingData] = useState<BookingData>({
    roomType: '',
    checkInDate: null,
    duration: 1,
    personalDetails: {
      fullName: '',
      email: '',
      phone: '',
      emergencyContact: '',
      occupation: '',
      company: '',
      idType: '',
      idNumber: '',
    },
    preferences: {
      foodPreference: 'veg',
      specialRequests: '',
      hasVehicle: false,
      petFriendly: false,
    },
    payment: {
      method: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      nameOnCard: '',
      upiId: '',
    },
  });
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = [
    { key: 'selection', title: 'Room & Dates', icon: Bed },
    { key: 'details', title: 'Personal Details', icon: User },
    { key: 'payment', title: 'Payment', icon: CreditCard },
    { key: 'confirmation', title: 'Confirmation', icon: CheckCircle },
  ];

  const currentStepIndex = steps.findIndex(step => step.key === currentStep);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  // Calculate pricing
  const selectedRoom = roomTypes.find(room => room.type === bookingData.roomType);
  const monthlyRent = selectedRoom?.price || 0;
  const securityDeposit = monthlyRent * 2;
  const totalAmount = (monthlyRent * bookingData.duration) + securityDeposit;

  // Mock available dates (in real app, this would come from API)
  const unavailableDates = [
    new Date(2024, 1, 15),
    new Date(2024, 1, 16),
    new Date(2024, 1, 20),
  ];

  const validateStep = (step: BookingStep): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 'selection':
        if (!bookingData.roomType) newErrors.roomType = 'Please select a room type';
        if (!bookingData.checkInDate) newErrors.checkInDate = 'Please select check-in date';
        break;
      
      case 'details':
        if (!bookingData.personalDetails.fullName) newErrors.fullName = 'Full name is required';
        if (!bookingData.personalDetails.email) newErrors.email = 'Email is required';
        if (!bookingData.personalDetails.phone) newErrors.phone = 'Phone number is required';
        if (!bookingData.personalDetails.idType) newErrors.idType = 'ID type is required';
        if (!bookingData.personalDetails.idNumber) newErrors.idNumber = 'ID number is required';
        break;
      
      case 'payment':
        if (!bookingData.payment.method) newErrors.paymentMethod = 'Please select payment method';
        if (bookingData.payment.method === 'card') {
          if (!bookingData.payment.cardNumber) newErrors.cardNumber = 'Card number is required';
          if (!bookingData.payment.expiryDate) newErrors.expiryDate = 'Expiry date is required';
          if (!bookingData.payment.cvv) newErrors.cvv = 'CVV is required';
          if (!bookingData.payment.nameOnCard) newErrors.nameOnCard = 'Name on card is required';
        }
        if (bookingData.payment.method === 'upi' && !bookingData.payment.upiId) {
          newErrors.upiId = 'UPI ID is required';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      const stepOrder: BookingStep[] = ['selection', 'details', 'payment', 'confirmation'];
      const currentIndex = stepOrder.indexOf(currentStep);
      if (currentIndex < stepOrder.length - 1) {
        setCurrentStep(stepOrder[currentIndex + 1]);
      }
    }
  };

  const prevStep = () => {
    const stepOrder: BookingStep[] = ['selection', 'details', 'payment', 'confirmation'];
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1]);
    }
  };

  const processPayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Generate booking ID
      const bookingId = `BK${Date.now()}`;
      
      // Show notification
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Booking Confirmed!', {
          body: `Your booking for ${pgName} has been confirmed. Booking ID: ${bookingId}`,
          icon: '/favicon.ico'
        });
      }
      
      onBookingComplete(bookingId);
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-pink-50/30">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <div className="text-center">
              <div className="font-medium">Book Your Stay</div>
              <div className="text-sm text-muted-foreground">{pgName}</div>
            </div>
            <div className="w-16" /> {/* Placeholder for symmetry */}
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Progress Steps */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = step.key === currentStep;
                const isCompleted = index < currentStepIndex;
                
                return (
                  <div key={step.key} className="flex items-center">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                      isCompleted 
                        ? 'bg-green-500 border-green-500 text-white' 
                        : isActive 
                        ? 'bg-blue-500 border-blue-500 text-white' 
                        : 'bg-white border-gray-300 text-gray-400'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <Icon className="w-5 h-5" />
                      )}
                    </div>
                    <div className={`ml-3 ${index < steps.length - 1 ? 'mr-8' : ''}`}>
                      <div className={`text-sm font-medium ${
                        isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                      }`}>
                        {step.title}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step 1: Room Selection & Dates */}
            {currentStep === 'selection' && (
              <Card>
                <CardHeader>
                  <CardTitle>Select Room & Check-in Date</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Room Selection */}
                  <div>
                    <Label>Choose Room Type</Label>
                    <div className="grid gap-4 mt-2">
                      {roomTypes.map((room) => (
                        <div
                          key={room.type}
                          className={`p-4 border rounded-lg cursor-pointer transition-all ${
                            bookingData.roomType === room.type
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          } ${room.available === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                          onClick={() => room.available > 0 && setBookingData({
                            ...bookingData,
                            roomType: room.type
                          })}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h4>{room.type}</h4>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {room.features.map((feature, idx) => (
                                  <Badge key={idx} variant="secondary" className="text-xs">
                                    {feature}
                                  </Badge>
                                ))}
                              </div>
                              <div className="text-sm text-muted-foreground mt-2">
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
                        </div>
                      ))}
                    </div>
                    {errors.roomType && (
                      <p className="text-sm text-red-500 mt-1">{errors.roomType}</p>
                    )}
                  </div>

                  {/* Check-in Date */}
                  <div>
                    <Label>Check-in Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start mt-2">
                          <CalendarIcon className="w-4 h-4 mr-2" />
                          {bookingData.checkInDate ? formatDate(bookingData.checkInDate) : 'Select date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={bookingData.checkInDate || undefined}
                          onSelect={(date) => setBookingData({
                            ...bookingData,
                            checkInDate: date || null
                          })}
                          disabled={(date) => 
                            date < new Date() || 
                            unavailableDates.some(unavailable => 
                              date.toDateString() === unavailable.toDateString()
                            )
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    {errors.checkInDate && (
                      <p className="text-sm text-red-500 mt-1">{errors.checkInDate}</p>
                    )}
                  </div>

                  {/* Duration */}
                  <div>
                    <Label>Minimum Stay Duration</Label>
                    <Select
                      value={bookingData.duration.toString()}
                      onValueChange={(value) => setBookingData({
                        ...bookingData,
                        duration: parseInt(value)
                      })}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 month</SelectItem>
                        <SelectItem value="3">3 months</SelectItem>
                        <SelectItem value="6">6 months</SelectItem>
                        <SelectItem value="12">12 months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Personal Details */}
            {currentStep === 'details' && (
              <Card>
                <CardHeader>
                  <CardTitle>Personal Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        value={bookingData.personalDetails.fullName}
                        onChange={(e) => setBookingData({
                          ...bookingData,
                          personalDetails: {
                            ...bookingData.personalDetails,
                            fullName: e.target.value
                          }
                        })}
                        className="mt-1"
                      />
                      {errors.fullName && (
                        <p className="text-sm text-red-500 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={bookingData.personalDetails.email}
                        onChange={(e) => setBookingData({
                          ...bookingData,
                          personalDetails: {
                            ...bookingData.personalDetails,
                            email: e.target.value
                          }
                        })}
                        className="mt-1"
                      />
                      {errors.email && (
                        <p className="text-sm text-red-500 mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={bookingData.personalDetails.phone}
                        onChange={(e) => setBookingData({
                          ...bookingData,
                          personalDetails: {
                            ...bookingData.personalDetails,
                            phone: e.target.value
                          }
                        })}
                        className="mt-1"
                      />
                      {errors.phone && (
                        <p className="text-sm text-red-500 mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="emergency">Emergency Contact</Label>
                      <Input
                        id="emergency"
                        value={bookingData.personalDetails.emergencyContact}
                        onChange={(e) => setBookingData({
                          ...bookingData,
                          personalDetails: {
                            ...bookingData.personalDetails,
                            emergencyContact: e.target.value
                          }
                        })}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="occupation">Occupation</Label>
                      <Input
                        id="occupation"
                        value={bookingData.personalDetails.occupation}
                        onChange={(e) => setBookingData({
                          ...bookingData,
                          personalDetails: {
                            ...bookingData.personalDetails,
                            occupation: e.target.value
                          }
                        })}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="company">Company/College</Label>
                      <Input
                        id="company"
                        value={bookingData.personalDetails.company}
                        onChange={(e) => setBookingData({
                          ...bookingData,
                          personalDetails: {
                            ...bookingData.personalDetails,
                            company: e.target.value
                          }
                        })}
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="mb-3">Identity Verification</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>ID Type *</Label>
                        <Select
                          value={bookingData.personalDetails.idType}
                          onValueChange={(value) => setBookingData({
                            ...bookingData,
                            personalDetails: {
                              ...bookingData.personalDetails,
                              idType: value
                            }
                          })}
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select ID type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="aadhar">Aadhar Card</SelectItem>
                            <SelectItem value="pan">PAN Card</SelectItem>
                            <SelectItem value="driving">Driving License</SelectItem>
                            <SelectItem value="passport">Passport</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.idType && (
                          <p className="text-sm text-red-500 mt-1">{errors.idType}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="idNumber">ID Number *</Label>
                        <Input
                          id="idNumber"
                          value={bookingData.personalDetails.idNumber}
                          onChange={(e) => setBookingData({
                            ...bookingData,
                            personalDetails: {
                              ...bookingData.personalDetails,
                              idNumber: e.target.value
                            }
                          })}
                          className="mt-1"
                        />
                        {errors.idNumber && (
                          <p className="text-sm text-red-500 mt-1">{errors.idNumber}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="mb-3">Preferences</h4>
                    <div className="space-y-4">
                      <div>
                        <Label>Food Preference</Label>
                        <RadioGroup
                          value={bookingData.preferences.foodPreference}
                          onValueChange={(value) => setBookingData({
                            ...bookingData,
                            preferences: {
                              ...bookingData.preferences,
                              foodPreference: value
                            }
                          })}
                          className="flex gap-6 mt-2"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="veg" id="veg" />
                            <Label htmlFor="veg">Vegetarian</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="non-veg" id="non-veg" />
                            <Label htmlFor="non-veg">Non-Vegetarian</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="vegan" id="vegan" />
                            <Label htmlFor="vegan">Vegan</Label>
                          </div>
                        </RadioGroup>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="vehicle"
                          checked={bookingData.preferences.hasVehicle}
                          onCheckedChange={(checked) => setBookingData({
                            ...bookingData,
                            preferences: {
                              ...bookingData.preferences,
                              hasVehicle: checked as boolean
                            }
                          })}
                        />
                        <Label htmlFor="vehicle">I have a vehicle (car/bike)</Label>
                      </div>

                      <div>
                        <Label htmlFor="requests">Special Requests</Label>
                        <Textarea
                          id="requests"
                          value={bookingData.preferences.specialRequests}
                          onChange={(e) => setBookingData({
                            ...bookingData,
                            preferences: {
                              ...bookingData.preferences,
                              specialRequests: e.target.value
                            }
                          })}
                          placeholder="Any special requests or requirements..."
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Payment */}
            {currentStep === 'payment' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="w-5 h-5 text-green-500" />
                    Secure Payment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Payment Method Selection */}
                  <div>
                    <Label>Payment Method</Label>
                    <RadioGroup
                      value={bookingData.payment.method}
                      onValueChange={(value) => setBookingData({
                        ...bookingData,
                        payment: {
                          ...bookingData.payment,
                          method: value
                        }
                      })}
                      className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2"
                    >
                      <div className="flex items-center space-x-2 p-4 border rounded-lg">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="flex items-center gap-2">
                          <CreditCard className="w-4 h-4" />
                          Credit/Debit Card
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-4 border rounded-lg">
                        <RadioGroupItem value="upi" id="upi" />
                        <Label htmlFor="upi" className="flex items-center gap-2">
                          <Smartphone className="w-4 h-4" />
                          UPI
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-4 border rounded-lg">
                        <RadioGroupItem value="netbanking" id="netbanking" />
                        <Label htmlFor="netbanking" className="flex items-center gap-2">
                          <Shield className="w-4 h-4" />
                          Net Banking
                        </Label>
                      </div>
                    </RadioGroup>
                    {errors.paymentMethod && (
                      <p className="text-sm text-red-500 mt-1">{errors.paymentMethod}</p>
                    )}
                  </div>

                  {/* Card Payment Details */}
                  {bookingData.payment.method === 'card' && (
                    <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                      <div>
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input
                          id="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          value={bookingData.payment.cardNumber}
                          onChange={(e) => setBookingData({
                            ...bookingData,
                            payment: {
                              ...bookingData.payment,
                              cardNumber: e.target.value
                            }
                          })}
                          className="mt-1"
                        />
                        {errors.cardNumber && (
                          <p className="text-sm text-red-500 mt-1">{errors.cardNumber}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiry">Expiry Date</Label>
                          <Input
                            id="expiry"
                            placeholder="MM/YY"
                            value={bookingData.payment.expiryDate}
                            onChange={(e) => setBookingData({
                              ...bookingData,
                              payment: {
                                ...bookingData.payment,
                                expiryDate: e.target.value
                              }
                            })}
                            className="mt-1"
                          />
                          {errors.expiryDate && (
                            <p className="text-sm text-red-500 mt-1">{errors.expiryDate}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            placeholder="123"
                            value={bookingData.payment.cvv}
                            onChange={(e) => setBookingData({
                              ...bookingData,
                              payment: {
                                ...bookingData.payment,
                                cvv: e.target.value
                              }
                            })}
                            className="mt-1"
                          />
                          {errors.cvv && (
                            <p className="text-sm text-red-500 mt-1">{errors.cvv}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="nameOnCard">Name on Card</Label>
                        <Input
                          id="nameOnCard"
                          value={bookingData.payment.nameOnCard}
                          onChange={(e) => setBookingData({
                            ...bookingData,
                            payment: {
                              ...bookingData.payment,
                              nameOnCard: e.target.value
                            }
                          })}
                          className="mt-1"
                        />
                        {errors.nameOnCard && (
                          <p className="text-sm text-red-500 mt-1">{errors.nameOnCard}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* UPI Payment Details */}
                  {bookingData.payment.method === 'upi' && (
                    <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                      <div>
                        <Label htmlFor="upiId">UPI ID</Label>
                        <Input
                          id="upiId"
                          placeholder="yourname@upi"
                          value={bookingData.payment.upiId}
                          onChange={(e) => setBookingData({
                            ...bookingData,
                            payment: {
                              ...bookingData.payment,
                              upiId: e.target.value
                            }
                          })}
                          className="mt-1"
                        />
                        {errors.upiId && (
                          <p className="text-sm text-red-500 mt-1">{errors.upiId}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Net Banking */}
                  {bookingData.payment.method === 'netbanking' && (
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        You will be redirected to your bank's secure website to complete the payment.
                      </p>
                    </div>
                  )}

                  {/* Security Notice */}
                  <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                    <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-green-800">Secure Payment</p>
                      <p className="text-sm text-green-700">
                        Your payment information is protected with bank-level security and SSL encryption.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 4: Confirmation */}
            {currentStep === 'confirmation' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Booking Confirmation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {!isProcessing ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h3>Booking Confirmed!</h3>
                      <p className="text-muted-foreground mt-2">
                        Your booking has been successfully processed. You will receive a confirmation email shortly.
                      </p>
                      
                      <div className="bg-gray-50 rounded-lg p-4 mt-6 text-left">
                        <h4 className="mb-3">Booking Details</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Booking ID:</span>
                            <span className="font-medium">BK{Date.now()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>PG Name:</span>
                            <span className="font-medium">{pgName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Room Type:</span>
                            <span className="font-medium">{bookingData.roomType}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Check-in Date:</span>
                            <span className="font-medium">
                              {bookingData.checkInDate ? formatDate(bookingData.checkInDate) : 'N/A'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Duration:</span>
                            <span className="font-medium">{bookingData.duration} month(s)</span>
                          </div>
                        </div>
                      </div>

                      <Button
                        onClick={() => onBookingComplete(`BK${Date.now()}`)}
                        className="mt-6 bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600"
                      >
                        Continue to Dashboard
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-spin">
                        <Clock className="w-8 h-8 text-blue-600" />
                      </div>
                      <h3>Processing Payment...</h3>
                      <p className="text-muted-foreground mt-2">
                        Please wait while we process your payment securely.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Booking Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Home className="w-4 h-4 text-blue-500" />
                    <span className="font-medium">{pgName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>{pgLocation}</span>
                  </div>
                </div>

                <Separator />

                {bookingData.roomType && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Bed className="w-4 h-4 text-blue-500" />
                      <span>{bookingData.roomType}</span>
                    </div>
                    {bookingData.checkInDate && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CalIcon className="w-3 h-3" />
                        <span>From {formatDate(bookingData.checkInDate)}</span>
                      </div>
                    )}
                    <div className="text-sm text-muted-foreground">
                      Duration: {bookingData.duration} month(s)
                    </div>
                  </div>
                )}

                {selectedRoom && (
                  <>
                    <Separator />
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Monthly Rent</span>
                        <span>₹{monthlyRent.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Duration ({bookingData.duration} months)</span>
                        <span>₹{(monthlyRent * bookingData.duration).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Security Deposit</span>
                        <span>₹{securityDeposit.toLocaleString()}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-semibold">
                        <span>Total Amount</span>
                        <span>₹{totalAmount.toLocaleString()}</span>
                      </div>
                    </div>
                  </>
                )}

                <div className="text-xs text-muted-foreground">
                  * Security deposit is refundable upon checkout
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Navigation Buttons */}
        {currentStep !== 'confirmation' && (
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 'selection'}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>

            <Button
              onClick={currentStep === 'payment' ? processPayment : nextStep}
              disabled={isProcessing}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600"
            >
              {isProcessing ? (
                <>
                  <Clock className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : currentStep === 'payment' ? (
                <>
                  <Lock className="w-4 h-4" />
                  Pay ₹{totalAmount.toLocaleString()}
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}