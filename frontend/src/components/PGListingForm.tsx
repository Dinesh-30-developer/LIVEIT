import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  X,
  Upload,
  MapPin,
  Home,
  Bed,
  IndianRupee,
  Users,
  CheckCircle,
  AlertTriangle,
  Camera,
  Trash2
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface PGListingFormProps {
  onBack: () => void;
  onComplete: (listingData: any) => void;
  editingListing?: any;
}

interface ListingData {
  basicInfo: {
    name: string;
    description: string;
    address: string;
    city: string;
    pincode: string;
    pgType: 'boys' | 'girls' | 'unisex';
    totalFloors: number;
    builtYear: string;
  };
  rooms: {
    type: string;
    count: number;
    price: number;
    deposit: number;
    features: string[];
  }[];
  amenities: string[];
  rules: {
    guestPolicy: string;
    smokingAllowed: boolean;
    alcoholAllowed: boolean;
    curfewTime: string;
    noticePeriod: number;
  };
  contact: {
    ownerName: string;
    phone: string;
    email: string;
    alternatePhone?: string;
  };
  images: string[];
  pricing: {
    securityDeposit: number;
    maintenanceCharges: number;
    electricityCharges: string;
    wifiCharges: number;
  };
}

type FormStep = 'basic' | 'rooms' | 'amenities' | 'rules' | 'contact' | 'images' | 'pricing' | 'review';

export function PGListingForm({ onBack, onComplete, editingListing }: PGListingFormProps) {
  const [currentStep, setCurrentStep] = useState<FormStep>('basic');
  const [listingData, setListingData] = useState<ListingData>({
    basicInfo: {
      name: '',
      description: '',
      address: '',
      city: '',
      pincode: '',
      pgType: 'boys',
      totalFloors: 1,
      builtYear: ''
    },
    rooms: [],
    amenities: [],
    rules: {
      guestPolicy: 'not-allowed',
      smokingAllowed: false,
      alcoholAllowed: false,
      curfewTime: '10:00 PM',
      noticePeriod: 30
    },
    contact: {
      ownerName: '',
      phone: '',
      email: '',
      alternatePhone: ''
    },
    images: [],
    pricing: {
      securityDeposit: 0,
      maintenanceCharges: 0,
      electricityCharges: 'included',
      wifiCharges: 0
    }
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const steps = [
    { key: 'basic', title: 'Basic Info', icon: Home },
    { key: 'rooms', title: 'Rooms', icon: Bed },
    { key: 'amenities', title: 'Amenities', icon: CheckCircle },
    { key: 'rules', title: 'Rules', icon: AlertTriangle },
    { key: 'contact', title: 'Contact', icon: Users },
    { key: 'images', title: 'Photos', icon: Camera },
    { key: 'pricing', title: 'Pricing', icon: IndianRupee },
    { key: 'review', title: 'Review', icon: CheckCircle }
  ];

  const currentStepIndex = steps.findIndex(step => step.key === currentStep);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const availableAmenities = [
    'wifi', 'ac', 'meals', 'laundry', 'parking', 'security', 'gym', 'tv', 
    'fridge', 'microwave', 'geyser', 'study-table', 'chair', 'wardrobe',
    'balcony', 'garden', 'rooftop', 'elevator', 'power-backup', 'water-filter'
  ];

  const roomTypes = [
    'Single Occupancy', 'Double Sharing', 'Triple Sharing', 'Quad Sharing'
  ];

  const validateStep = (step: FormStep): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 'basic':
        if (!listingData.basicInfo.name) newErrors.name = 'PG name is required';
        if (!listingData.basicInfo.address) newErrors.address = 'Address is required';
        if (!listingData.basicInfo.city) newErrors.city = 'City is required';
        if (!listingData.basicInfo.pincode) newErrors.pincode = 'Pincode is required';
        break;
      
      case 'rooms':
        if (listingData.rooms.length === 0) newErrors.rooms = 'At least one room type is required';
        break;
      
      case 'contact':
        if (!listingData.contact.ownerName) newErrors.ownerName = 'Owner name is required';
        if (!listingData.contact.phone) newErrors.phone = 'Phone number is required';
        if (!listingData.contact.email) newErrors.email = 'Email is required';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      const stepOrder: FormStep[] = ['basic', 'rooms', 'amenities', 'rules', 'contact', 'images', 'pricing', 'review'];
      const currentIndex = stepOrder.indexOf(currentStep);
      if (currentIndex < stepOrder.length - 1) {
        setCurrentStep(stepOrder[currentIndex + 1]);
      }
    }
  };

  const prevStep = () => {
    const stepOrder: FormStep[] = ['basic', 'rooms', 'amenities', 'rules', 'contact', 'images', 'pricing', 'review'];
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1]);
    }
  };

  const addRoom = () => {
    setListingData({
      ...listingData,
      rooms: [...listingData.rooms, {
        type: '',
        count: 1,
        price: 0,
        deposit: 0,
        features: []
      }]
    });
  };

  const updateRoom = (index: number, field: string, value: any) => {
    const updatedRooms = [...listingData.rooms];
    updatedRooms[index] = { ...updatedRooms[index], [field]: value };
    setListingData({ ...listingData, rooms: updatedRooms });
  };

  const removeRoom = (index: number) => {
    const updatedRooms = listingData.rooms.filter((_, i) => i !== index);
    setListingData({ ...listingData, rooms: updatedRooms });
  };

  const toggleAmenity = (amenity: string) => {
    const updatedAmenities = listingData.amenities.includes(amenity)
      ? listingData.amenities.filter(a => a !== amenity)
      : [...listingData.amenities, amenity];
    setListingData({ ...listingData, amenities: updatedAmenities });
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      // In a real app, you would upload these files to a server
      const mockUrls = Array.from(files).map((file, index) => 
        `https://images.unsplash.com/photo-${1555854877 + index}-bab0e460b1e5?w=400&h=300&fit=crop`
      );
      setListingData({
        ...listingData,
        images: [...listingData.images, ...mockUrls]
      });
    }
  };

  const removeImage = (index: number) => {
    const updatedImages = listingData.images.filter((_, i) => i !== index);
    setListingData({ ...listingData, images: updatedImages });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('PG listing created successfully!');
      onComplete(listingData);
    } catch (error) {
      toast.error('Failed to create listing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatAmenityName = (amenity: string) => {
    return amenity.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-pink-50/30">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
            <div className="text-center">
              <div className="font-medium">Create PG Listing</div>
              <div className="text-sm text-muted-foreground">Step {currentStepIndex + 1} of {steps.length}</div>
            </div>
            <div className="w-32" />
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Progress Steps */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4 overflow-x-auto">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = step.key === currentStep;
                const isCompleted = index < currentStepIndex;
                
                return (
                  <div key={step.key} className="flex items-center min-w-0">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                      isCompleted 
                        ? 'bg-green-500 border-green-500 text-white' 
                        : isActive 
                        ? 'bg-blue-500 border-blue-500 text-white' 
                        : 'bg-white border-gray-300 text-gray-400'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className={`ml-2 min-w-0 ${index < steps.length - 1 ? 'mr-4' : ''}`}>
                      <div className={`text-sm whitespace-nowrap ${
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

        {/* Form Content */}
        <Card>
          <CardContent className="p-6">
            {/* Basic Info Step */}
            {currentStep === 'basic' && (
              <div className="space-y-6">
                <div>
                  <h3 className="mb-4">Basic Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <Label htmlFor="name">PG Name *</Label>
                      <Input
                        id="name"
                        value={listingData.basicInfo.name}
                        onChange={(e) => setListingData({
                          ...listingData,
                          basicInfo: { ...listingData.basicInfo, name: e.target.value }
                        })}
                        className="mt-1"
                      />
                      {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={listingData.basicInfo.description}
                        onChange={(e) => setListingData({
                          ...listingData,
                          basicInfo: { ...listingData.basicInfo, description: e.target.value }
                        })}
                        placeholder="Describe your PG..."
                        className="mt-1"
                        rows={4}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <Label htmlFor="address">Full Address *</Label>
                      <Textarea
                        id="address"
                        value={listingData.basicInfo.address}
                        onChange={(e) => setListingData({
                          ...listingData,
                          basicInfo: { ...listingData.basicInfo, address: e.target.value }
                        })}
                        className="mt-1"
                        rows={2}
                      />
                      {errors.address && <p className="text-sm text-red-500 mt-1">{errors.address}</p>}
                    </div>

                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        value={listingData.basicInfo.city}
                        onChange={(e) => setListingData({
                          ...listingData,
                          basicInfo: { ...listingData.basicInfo, city: e.target.value }
                        })}
                        className="mt-1"
                      />
                      {errors.city && <p className="text-sm text-red-500 mt-1">{errors.city}</p>}
                    </div>

                    <div>
                      <Label htmlFor="pincode">Pincode *</Label>
                      <Input
                        id="pincode"
                        value={listingData.basicInfo.pincode}
                        onChange={(e) => setListingData({
                          ...listingData,
                          basicInfo: { ...listingData.basicInfo, pincode: e.target.value }
                        })}
                        className="mt-1"
                      />
                      {errors.pincode && <p className="text-sm text-red-500 mt-1">{errors.pincode}</p>}
                    </div>

                    <div>
                      <Label>PG Type</Label>
                      <Select
                        value={listingData.basicInfo.pgType}
                        onValueChange={(value: 'boys' | 'girls' | 'unisex') => setListingData({
                          ...listingData,
                          basicInfo: { ...listingData.basicInfo, pgType: value }
                        })}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="boys">Boys Only</SelectItem>
                          <SelectItem value="girls">Girls Only</SelectItem>
                          <SelectItem value="unisex">Co-ed / Unisex</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="floors">Total Floors</Label>
                      <Input
                        id="floors"
                        type="number"
                        min="1"
                        value={listingData.basicInfo.totalFloors}
                        onChange={(e) => setListingData({
                          ...listingData,
                          basicInfo: { ...listingData.basicInfo, totalFloors: parseInt(e.target.value) || 1 }
                        })}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="builtYear">Built Year</Label>
                      <Input
                        id="builtYear"
                        type="number"
                        min="1900"
                        max="2024"
                        value={listingData.basicInfo.builtYear}
                        onChange={(e) => setListingData({
                          ...listingData,
                          basicInfo: { ...listingData.basicInfo, builtYear: e.target.value }
                        })}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Rooms Step */}
            {currentStep === 'rooms' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3>Room Configuration</h3>
                  <Button onClick={addRoom} className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Room Type
                  </Button>
                </div>

                {listingData.rooms.length === 0 ? (
                  <div className="text-center py-8">
                    <Bed className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h4>No room types added yet</h4>
                    <p className="text-muted-foreground mb-4">Add different room types and their details</p>
                    <Button onClick={addRoom}>Add First Room Type</Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {listingData.rooms.map((room, index) => (
                      <Card key={index} className="border-2">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-4">
                            <h4>Room Type {index + 1}</h4>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeRoom(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div>
                              <Label>Room Type</Label>
                              <Select
                                value={room.type}
                                onValueChange={(value) => updateRoom(index, 'type', value)}
                              >
                                <SelectTrigger className="mt-1">
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                  {roomTypes.map(type => (
                                    <SelectItem key={type} value={type}>{type}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>

                            <div>
                              <Label>Number of Rooms</Label>
                              <Input
                                type="number"
                                min="1"
                                value={room.count}
                                onChange={(e) => updateRoom(index, 'count', parseInt(e.target.value) || 1)}
                                className="mt-1"
                              />
                            </div>

                            <div>
                              <Label>Monthly Rent (₹)</Label>
                              <Input
                                type="number"
                                min="0"
                                value={room.price}
                                onChange={(e) => updateRoom(index, 'price', parseInt(e.target.value) || 0)}
                                className="mt-1"
                              />
                            </div>

                            <div>
                              <Label>Security Deposit (₹)</Label>
                              <Input
                                type="number"
                                min="0"
                                value={room.deposit}
                                onChange={(e) => updateRoom(index, 'deposit', parseInt(e.target.value) || 0)}
                                className="mt-1"
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {errors.rooms && <p className="text-sm text-red-500">{errors.rooms}</p>}
              </div>
            )}

            {/* Amenities Step */}
            {currentStep === 'amenities' && (
              <div className="space-y-6">
                <h3>Amenities & Facilities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {availableAmenities.map((amenity) => (
                    <div
                      key={amenity}
                      className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        listingData.amenities.includes(amenity)
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => toggleAmenity(amenity)}
                    >
                      <div className="text-center">
                        <div className="text-sm font-medium">{formatAmenityName(amenity)}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6">
                  <p className="text-sm text-muted-foreground">
                    Selected: {listingData.amenities.length} amenities
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {listingData.amenities.map((amenity) => (
                      <Badge key={amenity} variant="secondary">
                        {formatAmenityName(amenity)}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Rules Step */}
            {currentStep === 'rules' && (
              <div className="space-y-6">
                <h3>Rules & Policies</h3>
                
                <div className="space-y-4">
                  <div>
                    <Label>Guest Policy</Label>
                    <Select
                      value={listingData.rules.guestPolicy}
                      onValueChange={(value) => setListingData({
                        ...listingData,
                        rules: { ...listingData.rules, guestPolicy: value }
                      })}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="not-allowed">No Guests Allowed</SelectItem>
                        <SelectItem value="same-gender">Same Gender Only</SelectItem>
                        <SelectItem value="with-permission">With Prior Permission</SelectItem>
                        <SelectItem value="allowed">Guests Allowed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="smoking"
                        checked={listingData.rules.smokingAllowed}
                        onCheckedChange={(checked) => setListingData({
                          ...listingData,
                          rules: { ...listingData.rules, smokingAllowed: checked as boolean }
                        })}
                      />
                      <Label htmlFor="smoking">Smoking Allowed</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="alcohol"
                        checked={listingData.rules.alcoholAllowed}
                        onCheckedChange={(checked) => setListingData({
                          ...listingData,
                          rules: { ...listingData.rules, alcoholAllowed: checked as boolean }
                        })}
                      />
                      <Label htmlFor="alcohol">Alcohol Allowed</Label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="curfew">Curfew Time</Label>
                      <Select
                        value={listingData.rules.curfewTime}
                        onValueChange={(value) => setListingData({
                          ...listingData,
                          rules: { ...listingData.rules, curfewTime: value }
                        })}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="no-curfew">No Curfew</SelectItem>
                          <SelectItem value="10:00 PM">10:00 PM</SelectItem>
                          <SelectItem value="11:00 PM">11:00 PM</SelectItem>
                          <SelectItem value="12:00 AM">12:00 AM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="notice">Notice Period (Days)</Label>
                      <Input
                        id="notice"
                        type="number"
                        min="0"
                        value={listingData.rules.noticePeriod}
                        onChange={(e) => setListingData({
                          ...listingData,
                          rules: { ...listingData.rules, noticePeriod: parseInt(e.target.value) || 30 }
                        })}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Contact Step */}
            {currentStep === 'contact' && (
              <div className="space-y-6">
                <h3>Contact Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ownerName">Owner Name *</Label>
                    <Input
                      id="ownerName"
                      value={listingData.contact.ownerName}
                      onChange={(e) => setListingData({
                        ...listingData,
                        contact: { ...listingData.contact, ownerName: e.target.value }
                      })}
                      className="mt-1"
                    />
                    {errors.ownerName && <p className="text-sm text-red-500 mt-1">{errors.ownerName}</p>}
                  </div>

                  <div>
                    <Label htmlFor="phone">Primary Phone *</Label>
                    <Input
                      id="phone"
                      value={listingData.contact.phone}
                      onChange={(e) => setListingData({
                        ...listingData,
                        contact: { ...listingData.contact, phone: e.target.value }
                      })}
                      className="mt-1"
                    />
                    {errors.phone && <p className="text-sm text-red-500 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={listingData.contact.email}
                      onChange={(e) => setListingData({
                        ...listingData,
                        contact: { ...listingData.contact, email: e.target.value }
                      })}
                      className="mt-1"
                    />
                    {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <Label htmlFor="alternatePhone">Alternate Phone</Label>
                    <Input
                      id="alternatePhone"
                      value={listingData.contact.alternatePhone || ''}
                      onChange={(e) => setListingData({
                        ...listingData,
                        contact: { ...listingData.contact, alternatePhone: e.target.value }
                      })}
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Images Step */}
            {currentStep === 'images' && (
              <div className="space-y-6">
                <h3>Property Photos</h3>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <input
                    type="file"
                    id="images"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <label htmlFor="images" className="cursor-pointer">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h4>Upload Property Photos</h4>
                    <p className="text-muted-foreground">
                      Click to upload or drag and drop multiple images
                    </p>
                  </label>
                </div>

                {listingData.images.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {listingData.images.map((image, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={image}
                          alt={`Property ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Pricing Step */}
            {currentStep === 'pricing' && (
              <div className="space-y-6">
                <h3>Additional Pricing</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="maintenance">Maintenance Charges (₹/month)</Label>
                    <Input
                      id="maintenance"
                      type="number"
                      min="0"
                      value={listingData.pricing.maintenanceCharges}
                      onChange={(e) => setListingData({
                        ...listingData,
                        pricing: { ...listingData.pricing, maintenanceCharges: parseInt(e.target.value) || 0 }
                      })}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="wifi">WiFi Charges (₹/month)</Label>
                    <Input
                      id="wifi"
                      type="number"
                      min="0"
                      value={listingData.pricing.wifiCharges}
                      onChange={(e) => setListingData({
                        ...listingData,
                        pricing: { ...listingData.pricing, wifiCharges: parseInt(e.target.value) || 0 }
                      })}
                      className="mt-1"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label>Electricity Charges</Label>
                    <Select
                      value={listingData.pricing.electricityCharges}
                      onValueChange={(value) => setListingData({
                        ...listingData,
                        pricing: { ...listingData.pricing, electricityCharges: value }
                      })}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="included">Included in Rent</SelectItem>
                        <SelectItem value="actual">As per Actual Usage</SelectItem>
                        <SelectItem value="fixed">Fixed Monthly Rate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Review Step */}
            {currentStep === 'review' && (
              <div className="space-y-6">
                <h3>Review Your Listing</h3>
                
                <ScrollArea className="h-96 border rounded-lg p-4">
                  <div className="space-y-4">
                    <div>
                      <h4>Basic Information</h4>
                      <div className="bg-gray-50 p-3 rounded mt-2">
                        <p><strong>Name:</strong> {listingData.basicInfo.name}</p>
                        <p><strong>Type:</strong> {listingData.basicInfo.pgType}</p>
                        <p><strong>Location:</strong> {listingData.basicInfo.city}</p>
                      </div>
                    </div>

                    <div>
                      <h4>Rooms ({listingData.rooms.length} types)</h4>
                      <div className="space-y-2 mt-2">
                        {listingData.rooms.map((room, index) => (
                          <div key={index} className="bg-gray-50 p-3 rounded">
                            <p><strong>{room.type}:</strong> {room.count} rooms at ₹{room.price}/month</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4>Amenities ({listingData.amenities.length})</h4>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {listingData.amenities.map((amenity) => (
                          <Badge key={amenity} variant="secondary">
                            {formatAmenityName(amenity)}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4>Images ({listingData.images.length})</h4>
                      <div className="grid grid-cols-4 gap-2 mt-2">
                        {listingData.images.slice(0, 4).map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Property ${index + 1}`}
                            className="w-full h-16 object-cover rounded"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 'basic'}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </Button>

          {currentStep === 'review' ? (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Creating Listing...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Create Listing
                </>
              )}
            </Button>
          ) : (
            <Button
              onClick={nextStep}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}