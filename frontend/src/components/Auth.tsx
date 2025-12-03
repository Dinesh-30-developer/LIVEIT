import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  Phone,
  GraduationCap,
  Home,
  CheckCircle
} from 'lucide-react';

interface AuthProps {
  onAuthSuccess: (userType: 'student' | 'owner', userData: any) => void;
  preSelectedUserType?: 'student' | 'owner';
}

type UserType = 'student' | 'owner';

export function Auth({ onAuthSuccess, preSelectedUserType }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedUserType, setSelectedUserType] = useState<UserType>(preSelectedUserType || 'student');
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phone: '',
    collegeName: '',
    pgName: '',
    pgAddress: '',
    experience: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin) {
      if (!formData.fullName) {
        newErrors.fullName = 'Full name is required';
      }

      if (!formData.phone) {
        newErrors.phone = 'Phone number is required';
      }

      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }

      const currentUserType = preSelectedUserType || selectedUserType;
      
      if (currentUserType === 'student' && !formData.collegeName) {
        newErrors.collegeName = 'College/Institution name is required';
      }

      if (currentUserType === 'owner') {
        if (!formData.pgName) {
          newErrors.pgName = 'PG name is required';
        }
        if (!formData.pgAddress) {
          newErrors.pgAddress = 'PG address is required';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const currentUserType = preSelectedUserType || selectedUserType;
      
      const userData = {
        id: `${currentUserType}-${Date.now()}`,
        email: formData.email,
        fullName: formData.fullName,
        phone: formData.phone,
        userType: currentUserType,
        ...(currentUserType === 'student' ? {
          collegeName: formData.collegeName
        } : {
          pgName: formData.pgName,
          pgAddress: formData.pgAddress,
          experience: formData.experience
        })
      };

      onAuthSuccess(currentUserType, userData);
    } catch (error) {
      console.error('Authentication failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-pink-50/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">🏠</span>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
            LIVIT
          </h1>
          <p className="text-muted-foreground mt-2">
            {isLogin ? 'Welcome back!' : 'Create your account'}
          </p>
        </div>

        <Card className="border-blue-100">
          <CardHeader className="space-y-4">
            <CardTitle className="text-center">
              {isLogin ? 'Sign In' : 'Sign Up'}
              {preSelectedUserType && (
                <Badge className={`ml-2 ${
                  preSelectedUserType === 'student' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'
                }`}>
                  {preSelectedUserType === 'student' ? 'Student' : 'Owner'}
                </Badge>
              )}
            </CardTitle>
            
            {/* User Type Display for Pre-selected */}
            {preSelectedUserType && (
              <div className="flex items-center gap-2 p-3 bg-gradient-to-r from-blue-50 to-pink-50 rounded-lg">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-sm">
                  {isLogin ? 'Signing in' : 'Creating account'} as {preSelectedUserType === 'student' ? 'Student' : 'PG Owner'}
                </span>
              </div>
            )}
            
            {/* User Type Selection - only show if no pre-selection and not login */}
            {!isLogin && !preSelectedUserType && (
              <div className="space-y-3">
                <Label>I am a:</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedUserType('student')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedUserType === 'student'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <GraduationCap className={`w-8 h-8 mx-auto mb-2 ${
                      selectedUserType === 'student' ? 'text-blue-500' : 'text-gray-400'
                    }`} />
                    <div className="text-sm font-medium">Student</div>
                    <div className="text-xs text-muted-foreground">Looking for PG</div>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setSelectedUserType('owner')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedUserType === 'owner'
                        ? 'border-pink-500 bg-pink-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Home className={`w-8 h-8 mx-auto mb-2 ${
                      selectedUserType === 'owner' ? 'text-pink-500' : 'text-gray-400'
                    }`} />
                    <div className="text-sm font-medium">Owner</div>
                    <div className="text-xs text-muted-foreground">List your PG</div>
                  </button>
                </div>
                
                {selectedUserType && (
                  <div className="flex items-center gap-2 p-3 bg-gradient-to-r from-blue-50 to-pink-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">
                      Creating account as {selectedUserType === 'student' ? 'Student' : 'PG Owner'}
                    </span>
                  </div>
                )}
              </div>
            )}
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Basic Fields */}
              <div className="space-y-4">
                {!isLogin && (
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-sm text-red-500 mt-1">{errors.fullName}</p>
                    )}
                  </div>
                )}

                <div>
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>

                {!isLogin && (
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-sm text-red-500 mt-1">{errors.phone}</p>
                    )}
                  </div>
                )}

                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="pl-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-sm text-red-500 mt-1">{errors.password}</p>
                  )}
                </div>

                {!isLogin && (
                  <div>
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    {errors.confirmPassword && (
                      <p className="text-sm text-red-500 mt-1">{errors.confirmPassword}</p>
                    )}
                  </div>
                )}
              </div>

              {/* User Type Specific Fields */}
              {!isLogin && (preSelectedUserType || selectedUserType) === 'student' && (
                <div className="space-y-4 p-4 bg-blue-50/50 rounded-lg border border-blue-200">
                  <h4 className="flex items-center gap-2 text-blue-700">
                    <GraduationCap className="w-4 h-4" />
                    Student Information
                  </h4>
                  <div>
                    <Label htmlFor="collegeName">College/Institution Name</Label>
                    <Input
                      id="collegeName"
                      type="text"
                      placeholder="Enter your college or institution name"
                      value={formData.collegeName}
                      onChange={(e) => handleInputChange('collegeName', e.target.value)}
                    />
                    {errors.collegeName && (
                      <p className="text-sm text-red-500 mt-1">{errors.collegeName}</p>
                    )}
                  </div>
                </div>
              )}

              {!isLogin && (preSelectedUserType || selectedUserType) === 'owner' && (
                <div className="space-y-4 p-4 bg-pink-50/50 rounded-lg border border-pink-200">
                  <h4 className="flex items-center gap-2 text-pink-700">
                    <Home className="w-4 h-4" />
                    PG Owner Information
                  </h4>
                  <div>
                    <Label htmlFor="pgName">PG Name</Label>
                    <Input
                      id="pgName"
                      type="text"
                      placeholder="Enter your PG name"
                      value={formData.pgName}
                      onChange={(e) => handleInputChange('pgName', e.target.value)}
                    />
                    {errors.pgName && (
                      <p className="text-sm text-red-500 mt-1">{errors.pgName}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="pgAddress">PG Address</Label>
                    <Input
                      id="pgAddress"
                      type="text"
                      placeholder="Enter your PG address"
                      value={formData.pgAddress}
                      onChange={(e) => handleInputChange('pgAddress', e.target.value)}
                    />
                    {errors.pgAddress && (
                      <p className="text-sm text-red-500 mt-1">{errors.pgAddress}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="experience">Years of Experience (Optional)</Label>
                    <Input
                      id="experience"
                      type="text"
                      placeholder="How long have you been running PGs?"
                      value={formData.experience}
                      onChange={(e) => handleInputChange('experience', e.target.value)}
                    />
                  </div>
                </div>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    {isLogin ? 'Signing In...' : 'Creating Account...'}
                  </div>
                ) : (
                  isLogin ? 'Sign In' : 'Create Account'
                )}
              </Button>

              {/* Toggle between login/signup */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setErrors({});
                    setFormData({
                      email: '',
                      password: '',
                      confirmPassword: '',
                      fullName: '',
                      phone: '',
                      collegeName: '',
                      pgName: '',
                      pgAddress: '',
                      experience: ''
                    });
                  }}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {isLogin ? (
                    <>Don't have an account? <span className="text-blue-600 font-medium">Sign up</span></>
                  ) : (
                    <>Already have an account? <span className="text-blue-600 font-medium">Sign in</span></>
                  )}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}