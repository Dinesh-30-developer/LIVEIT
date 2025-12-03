import React, { useState, useMemo } from 'react';
import { PGCard } from './PGCard';
import { FilterSort, FilterOptions } from './FilterSort';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Search, 
  MapPin, 
  Bell,
  User,
  Heart,
  Menu,
  Grid3X3,
  List,
  Calendar
} from 'lucide-react';

interface DashboardProps {
  userLocation: { latitude: number; longitude: number; city: string };
  onViewDetails: (pgId: string) => void;
}

export function Dashboard({ userLocation, onViewDetails }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [5000, 50000],
    pgType: [],
    distance: 50,
    rating: 0,
    amenities: [],
    sortBy: 'relevance'
  });

  // Mock PG data
  const mockPGData = [
    {
      id: '1',
      name: 'Comfort Zone PG',
      location: 'Koramangala, Bangalore',
      distance: '2.3 km',
      price: 12000,
      rating: 4.5,
      reviewCount: 128,
      image: 'https://images.unsplash.com/photo-1555854877-bab0e460b1e5?w=400&h=300&fit=crop',
      amenities: ['wifi', 'meals', 'laundry', 'security', 'parking'],
      pgType: 'boys' as const,
      availability: 3,
      verified: true
    },
    {
      id: '2',
      name: 'Pearl Residency',
      location: 'HSR Layout, Bangalore',
      distance: '3.1 km',
      price: 15000,
      rating: 4.2,
      reviewCount: 89,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      amenities: ['wifi', 'meals', 'ac', 'gym', 'security'],
      pgType: 'girls' as const,
      availability: 2,
      verified: true
    },
    {
      id: '3',
      name: 'Urban Nest',
      location: 'BTM Layout, Bangalore',
      distance: '4.5 km',
      price: 10000,
      rating: 4.0,
      reviewCount: 156,
      image: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=400&h=300&fit=crop',
      amenities: ['wifi', 'laundry', 'power', 'balcony'],
      pgType: 'unisex' as const,
      availability: 5,
      verified: false
    },
    {
      id: '4',
      name: 'Elite Stay',
      location: 'Electronic City, Bangalore',
      distance: '6.2 km',
      price: 18000,
      rating: 4.7,
      reviewCount: 203,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
      amenities: ['wifi', 'meals', 'ac', 'gym', 'parking', 'tv'],
      pgType: 'boys' as const,
      availability: 1,
      verified: true
    },
    {
      id: '5',
      name: 'Safe Haven',
      location: 'Whitefield, Bangalore',
      distance: '8.1 km',
      price: 13500,
      rating: 4.3,
      reviewCount: 92,
      image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=400&h=300&fit=crop',
      amenities: ['wifi', 'meals', 'security', 'garden', 'laundry'],
      pgType: 'girls' as const,
      availability: 4,
      verified: true
    },
    {
      id: '6',
      name: 'Budget Friendly PG',
      location: 'Marathahalli, Bangalore',
      distance: '5.8 km',
      price: 8500,
      rating: 3.8,
      reviewCount: 67,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
      amenities: ['wifi', 'meals', 'laundry'],
      pgType: 'unisex' as const,
      availability: 7,
      verified: false
    }
  ];

  const filteredPGs = useMemo(() => {
    let filtered = mockPGData.filter(pg => {
      // Search filter
      if (searchQuery && !pg.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !pg.location.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Price filter
      if (pg.price < filters.priceRange[0] || pg.price > filters.priceRange[1]) {
        return false;
      }

      // PG Type filter
      if (filters.pgType.length > 0 && !filters.pgType.includes(pg.pgType)) {
        return false;
      }

      // Rating filter
      if (filters.rating > 0 && pg.rating < filters.rating) {
        return false;
      }

      // Amenities filter
      if (filters.amenities.length > 0 && !filters.amenities.every(amenity => pg.amenities.includes(amenity))) {
        return false;
      }

      return true;
    });

    // Sort
    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'distance':
        filtered.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
        break;
      default:
        // Keep original order for relevance
        break;
    }

    return filtered;
  }, [searchQuery, filters]);

  const handleViewDetails = (id: string) => {
    onViewDetails(id);
  };

  const resetFilters = () => {
    setFilters({
      priceRange: [5000, 50000],
      pgType: [],
      distance: 50,
      rating: 0,
      amenities: [],
      sortBy: 'relevance'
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
                  LIVIT
                </h1>
              </div>
              <div className="hidden sm:flex items-center gap-3">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{userLocation.city}</span>
                </div>
                <Badge className="bg-blue-100 text-blue-700">
                  Student
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Heart className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Calendar className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <User className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className="w-full lg:w-80 flex-shrink-0">
            <FilterSort 
              filters={filters}
              onFiltersChange={setFilters}
              onReset={resetFilters}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Search and Controls */}
            <div className="space-y-4 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by PG name or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    {filteredPGs.length} PGs found
                  </span>
                  {(filters.pgType.length > 0 || filters.amenities.length > 0) && (
                    <Badge variant="outline">
                      Filtered
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* PG Grid/List */}
            {filteredPGs.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-lg mb-2">No PGs found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search criteria or filters
                </p>
                <Button onClick={resetFilters} variant="outline">
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className={
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' 
                  : 'space-y-4'
              }>
                {filteredPGs.map((pg) => (
                  <PGCard
                    key={pg.id}
                    pg={pg}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}