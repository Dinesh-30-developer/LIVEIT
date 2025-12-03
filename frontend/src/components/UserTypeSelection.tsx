import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import {
  GraduationCap,
  Building,
  Users,
  Search,
  MapPin,
  Shield,
  Star,
  TrendingUp,
  Home,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

interface UserTypeSelectionProps {
  onSelectUserType: (userType: 'student' | 'owner') => void;
}

const slides = [
  {
    id: 'welcome',
    title: 'Welcome to LIVIT',
    subtitle: 'Your trusted PG accommodation platform',
    content: 'Find your perfect PG or manage your property with ease'
  },
  {
    id: 'features',
    title: 'Why Choose LIVIT?',
    subtitle: 'Everything you need in one place',
    content: 'Smart matching, secure payments, and verified properties'
  },
  {
    id: 'userType',
    title: 'Choose your role',
    subtitle: 'Get started with the right experience for you',
    content: 'Select how you\'d like to use our platform'
  }
];

export function UserTypeSelection({ onSelectUserType }: UserTypeSelectionProps) {
  const [currentSlide, setCurrentSlide] = React.useState(0);

  const goToNextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const goToPrevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-pink-50/30 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">🏠</span>
            </div>
            <div>
              <h1 className="bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent text-3xl font-bold">
                LIVIT
              </h1>
              <p className="text-sm text-muted-foreground">{slides[currentSlide].subtitle}</p>
            </div>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl mb-4">{slides[currentSlide].title}</h2>
            <p className="text-muted-foreground">
              {slides[currentSlide].content}
            </p>
          </div>

          {/* Slide Indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? 'bg-gradient-to-r from-blue-500 to-pink-500 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Conditional Content Based on Current Slide */}
        {currentSlide === 0 && (
          <div className="max-w-3xl mx-auto text-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="p-6 bg-white/50 rounded-xl border border-blue-100">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Search className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="mb-2">Smart Search</h3>
                <p className="text-sm text-muted-foreground">AI-powered matching for your perfect PG</p>
              </div>
              <div className="p-6 bg-white/50 rounded-xl border border-pink-100">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-pink-600" />
                </div>
                <h3 className="mb-2">Secure & Safe</h3>
                <p className="text-sm text-muted-foreground">Verified properties and secure payments</p>
              </div>
              <div className="p-6 bg-white/50 rounded-xl border border-purple-100">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="mb-2">Community</h3>
                <p className="text-sm text-muted-foreground">Connect with fellow students and owners</p>
              </div>
            </div>
          </div>
        )}

        {currentSlide === 1 && (
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-xl text-blue-600 mb-4">For Students</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <MapPin className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Location-Based Search</h4>
                      <p className="text-sm text-muted-foreground">Find PGs near your college or workplace</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Star className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Verified Reviews</h4>
                      <p className="text-sm text-muted-foreground">Read authentic reviews from other students</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Shield className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Instant Booking</h4>
                      <p className="text-sm text-muted-foreground">Book your room with secure online payments</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <h3 className="text-xl text-pink-600 mb-4">For Owners</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Home className="w-4 h-4 text-pink-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Easy Listing</h4>
                      <p className="text-sm text-muted-foreground">List your PG properties in minutes</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <TrendingUp className="w-4 h-4 text-pink-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Revenue Tracking</h4>
                      <p className="text-sm text-muted-foreground">Monitor your income and occupancy rates</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Users className="w-4 h-4 text-pink-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Tenant Management</h4>
                      <p className="text-sm text-muted-foreground">Manage bookings and tenant communications</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentSlide === 2 && (
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Student Card */}
              <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-blue-200 cursor-pointer group">
                <CardHeader className="text-center pb-4">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                    <GraduationCap className="w-10 h-10 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">I'm a Student</CardTitle>
                  <p className="text-muted-foreground">
                    Looking for PG accommodation near my college or workplace
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <Search className="w-4 h-4 text-blue-500" />
                      <span>Find PGs near your location</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <MapPin className="w-4 h-4 text-blue-500" />
                      <span>Filter by amenities and budget</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Star className="w-4 h-4 text-blue-500" />
                      <span>Read reviews from other students</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Shield className="w-4 h-4 text-blue-500" />
                      <span>Secure booking and payments</span>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <Button 
                      onClick={() => onSelectUserType('student')}
                      className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
                    >
                      Continue as Student
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <Badge variant="secondary" className="text-xs">Free to use</Badge>
                    <Badge variant="secondary" className="text-xs">No hidden fees</Badge>
                    <Badge variant="secondary" className="text-xs">Instant booking</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Owner Card */}
              <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-pink-200 cursor-pointer group">
                <CardHeader className="text-center pb-4">
                  <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-pink-200 transition-colors">
                    <Building className="w-10 h-10 text-pink-600" />
                  </div>
                  <CardTitle className="text-xl">I'm a PG Owner</CardTitle>
                  <p className="text-muted-foreground">
                    I want to list and manage my PG properties
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <Home className="w-4 h-4 text-pink-500" />
                      <span>List your PG properties</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Users className="w-4 h-4 text-pink-500" />
                      <span>Manage tenants and bookings</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <TrendingUp className="w-4 h-4 text-pink-500" />
                      <span>Track payments and revenue</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Star className="w-4 h-4 text-pink-500" />
                      <span>Manage reviews and feedback</span>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <Button 
                      onClick={() => onSelectUserType('owner')}
                      className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white"
                    >
                      Continue as Owner
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <Badge variant="secondary" className="text-xs">Easy management</Badge>
                    <Badge variant="secondary" className="text-xs">Real-time analytics</Badge>
                    <Badge variant="secondary" className="text-xs">Secure payments</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <Button
            variant="outline"
            onClick={goToPrevSlide}
            disabled={currentSlide === 0}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </Button>

          {currentSlide < 2 ? (
            <Button
              onClick={goToNextSlide}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={() => goToSlide(0)}
              className="flex items-center gap-2"
            >
              Start Over
              <ArrowLeft className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            Trusted by 10,000+ students and 500+ PG owners across India
          </p>
          <div className="flex items-center justify-center gap-6 mt-4 text-xs text-muted-foreground">
            <span>🔒 Secure & Safe</span>
            <span>⚡ Quick Setup</span>
            <span>📱 Mobile Friendly</span>
            <span>🎯 Location Based</span>
          </div>
        </div>
      </div>
        
      {/* Fixed Navigation Arrows */}
      {currentSlide > 0 && (
        <button
          onClick={goToPrevSlide}
          className="fixed left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-105 z-10"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>
      )}
      
      {currentSlide < slides.length - 1 && (
        <button
          onClick={goToNextSlide}
          className="fixed right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-105 z-10"
        >
          <ChevronRight className="w-6 h-6 text-gray-600" />
        </button>
      )}
    </div>
  );
}