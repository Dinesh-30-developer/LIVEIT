import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { MapPin, Navigation, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface LocationAccessProps {
  onLocationAccess: (location: { latitude: number; longitude: number; city: string }) => void;
}

export function LocationAccess({ onLocationAccess }: LocationAccessProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLocationRequest = () => {
    setIsLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      setIsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        // Simulate reverse geocoding to get city name
        setTimeout(() => {
          setIsLoading(false);
          onLocationAccess({
            latitude,
            longitude,
            city: "Your City" // In real app, this would be from reverse geocoding
          });
        }, 1500);
      },
      (error) => {
        setIsLoading(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setError("Location access denied. Please enable location services.");
            break;
          case error.POSITION_UNAVAILABLE:
            setError("Location information is unavailable.");
            break;
          case error.TIMEOUT:
            setError("Location request timed out.");
            break;
          default:
            setError("An unknown error occurred.");
            break;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  };

  const handleSkip = () => {
    // Use default location (demo mode)
    onLocationAccess({
      latitude: 12.9716,
      longitude: 77.5946,
      city: "Bangalore"
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-pink-50 p-4">
      <div className="w-full max-w-md">
        <Card className="border-2 border-blue-100 shadow-lg">
          <CardHeader className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-pink-500 rounded-full mx-auto mb-4">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl">Enable Location</CardTitle>
            <CardDescription>
              Help us find the best PG accommodations near you
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Navigation className="w-5 h-5 text-blue-500 mt-0.5" />
                <div>
                  <h4>Personalized Recommendations</h4>
                  <p className="text-sm text-muted-foreground">
                    Get PG suggestions based on your current location
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-pink-500 mt-0.5" />
                <div>
                  <h4>Distance & Travel Time</h4>
                  <p className="text-sm text-muted-foreground">
                    See exact distances and commute times to nearby locations
                  </p>
                </div>
              </div>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-3">
              <Button
                onClick={handleLocationRequest}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
              >
                {isLoading ? (
                  <>
                    <Navigation className="w-4 h-4 mr-2 animate-spin" />
                    Getting your location...
                  </>
                ) : (
                  <>
                    <MapPin className="w-4 h-4 mr-2" />
                    Allow Location Access
                  </>
                )}
              </Button>
              
              <Button
                variant="outline"
                onClick={handleSkip}
                className="w-full border-pink-200 text-pink-600 hover:bg-pink-50"
              >
                Skip for now
              </Button>
            </div>

            <p className="text-xs text-center text-muted-foreground">
              Your location data is only used to improve your experience and is never shared with third parties.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}