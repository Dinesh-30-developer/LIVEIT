import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  MapPin, 
  Star, 
  Wifi, 
  Car, 
  UtensilsCrossed, 
  WashingMachine,
  Zap,
  Shield,
  Heart,
  Share2
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PGData {
  id: string;
  name: string;
  location: string;
  distance: string;
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  amenities: string[];
  pgType: 'boys' | 'girls' | 'unisex';
  availability: number;
  verified: boolean;
}

interface PGCardProps {
  pg: PGData;
  onViewDetails: (id: string) => void;
}

export function PGCard({ pg, onViewDetails }: PGCardProps) {
  const amenityIcons: Record<string, React.ComponentType<any>> = {
    wifi: Wifi,
    parking: Car,
    meals: UtensilsCrossed,
    laundry: WashingMachine,
    power: Zap,
    security: Shield,
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'boys': return 'bg-blue-100 text-blue-700';
      case 'girls': return 'bg-pink-100 text-pink-700';
      case 'unisex': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 border-blue-100 hover:border-blue-200">
      <div className="relative">
        <ImageWithFallback
          src={pg.image}
          alt={pg.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {pg.verified && (
            <Badge className="bg-green-500 hover:bg-green-600">
              <Shield className="w-3 h-3 mr-1" />
              Verified
            </Badge>
          )}
          <Badge className={getTypeColor(pg.pgType)}>
            {pg.pgType.charAt(0).toUpperCase() + pg.pgType.slice(1)}
          </Badge>
        </div>
        <div className="absolute top-3 right-3 flex gap-2">
          <Button size="sm" variant="secondary" className="w-8 h-8 p-0 bg-white/90 hover:bg-white">
            <Heart className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="secondary" className="w-8 h-8 p-0 bg-white/90 hover:bg-white">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
        <div className="absolute bottom-3 right-3">
          <Badge className="bg-white/90 text-gray-900 hover:bg-white">
            ₹{pg.price.toLocaleString()}/month
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <h3 className="truncate">{pg.name}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span className="truncate">{pg.location}</span>
              <span>•</span>
              <span>{pg.distance}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm">{pg.rating}</span>
              <span className="text-sm text-muted-foreground">({pg.reviewCount})</span>
            </div>
            <span className="text-sm text-green-600">
              {pg.availability} beds available
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {pg.amenities.slice(0, 4).map((amenity) => {
              const IconComponent = amenityIcons[amenity.toLowerCase()];
              return (
                <div key={amenity} className="flex items-center gap-1 text-xs text-muted-foreground">
                  {IconComponent && <IconComponent className="w-3 h-3" />}
                  <span className="capitalize">{amenity}</span>
                </div>
              );
            })}
            {pg.amenities.length > 4 && (
              <span className="text-xs text-muted-foreground">
                +{pg.amenities.length - 4} more
              </span>
            )}
          </div>

          <Button 
            onClick={() => onViewDetails(pg.id)} 
            className="w-full bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600"
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}