import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { 
  Filter, 
  SlidersHorizontal, 
  MapPin, 
  Star, 
  IndianRupee,
  Users,
  X
} from 'lucide-react';

export interface FilterOptions {
  priceRange: [number, number];
  pgType: string[];
  distance: number;
  rating: number;
  amenities: string[];
  sortBy: string;
}

interface FilterSortProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  onReset: () => void;
}

export function FilterSort({ filters, onFiltersChange, onReset }: FilterSortProps) {
  const [isOpen, setIsOpen] = useState(false);

  const amenitiesList = [
    'wifi', 'parking', 'meals', 'laundry', 'power', 'security', 
    'gym', 'ac', 'tv', 'refrigerator', 'balcony', 'garden'
  ];

  const pgTypes = ['boys', 'girls', 'unisex'];
  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'distance', label: 'Nearest First' },
    { value: 'newest', label: 'Newest First' }
  ];

  const updateFilters = (key: keyof FilterOptions, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleAmenity = (amenity: string) => {
    const updatedAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];
    updateFilters('amenities', updatedAmenities);
  };

  const togglePGType = (type: string) => {
    const updatedTypes = filters.pgType.includes(type)
      ? filters.pgType.filter(t => t !== type)
      : [...filters.pgType, type];
    updateFilters('pgType', updatedTypes);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.priceRange[0] > 5000 || filters.priceRange[1] < 50000) count++;
    if (filters.distance < 50) count++;
    if (filters.rating > 0) count++;
    if (filters.pgType.length > 0) count++;
    if (filters.amenities.length > 0) count++;
    return count;
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Sort */}
      <div className="space-y-3">
        <Label>Sort By</Label>
        <Select value={filters.sortBy} onValueChange={(value) => updateFilters('sortBy', value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select sorting option" />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Label>Price Range (per month)</Label>
        <div className="px-2">
          <Slider
            value={filters.priceRange}
            onValueChange={(value) => updateFilters('priceRange', value as [number, number])}
            max={50000}
            min={5000}
            step={1000}
            className="w-full"
          />
        </div>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>₹{filters.priceRange[0].toLocaleString()}</span>
          <span>₹{filters.priceRange[1].toLocaleString()}</span>
        </div>
      </div>

      {/* Distance */}
      <div className="space-y-3">
        <Label>Distance (km)</Label>
        <div className="px-2">
          <Slider
            value={[filters.distance]}
            onValueChange={(value) => updateFilters('distance', value[0])}
            max={50}
            min={1}
            step={1}
            className="w-full"
          />
        </div>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Within {filters.distance} km</span>
        </div>
      </div>

      {/* Rating */}
      <div className="space-y-3">
        <Label>Minimum Rating</Label>
        <div className="px-2">
          <Slider
            value={[filters.rating]}
            onValueChange={(value) => updateFilters('rating', value[0])}
            max={5}
            min={0}
            step={0.5}
            className="w-full"
          />
        </div>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{filters.rating === 0 ? 'Any rating' : `${filters.rating}+ stars`}</span>
        </div>
      </div>

      {/* PG Type */}
      <div className="space-y-3">
        <Label>PG Type</Label>
        <div className="flex flex-wrap gap-2">
          {pgTypes.map((type) => (
            <Badge
              key={type}
              variant={filters.pgType.includes(type) ? "default" : "outline"}
              className={`cursor-pointer capitalize ${
                filters.pgType.includes(type) 
                  ? 'bg-gradient-to-r from-blue-500 to-pink-500' 
                  : 'hover:bg-accent'
              }`}
              onClick={() => togglePGType(type)}
            >
              <Users className="w-3 h-3 mr-1" />
              {type}
            </Badge>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div className="space-y-3">
        <Label>Amenities</Label>
        <div className="grid grid-cols-2 gap-3">
          {amenitiesList.map((amenity) => (
            <div key={amenity} className="flex items-center space-x-2">
              <Checkbox
                id={amenity}
                checked={filters.amenities.includes(amenity)}
                onCheckedChange={() => toggleAmenity(amenity)}
              />
              <Label htmlFor={amenity} className="text-sm capitalize cursor-pointer">
                {amenity}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Reset */}
      <Button 
        variant="outline" 
        onClick={onReset} 
        className="w-full"
      >
        Reset All Filters
      </Button>
    </div>
  );

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="relative">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters & Sort
              {getActiveFiltersCount() > 0 && (
                <Badge className="ml-2 bg-gradient-to-r from-blue-500 to-pink-500">
                  {getActiveFiltersCount()}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filters & Sort</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Filter Panel */}
      <div className="hidden lg:block">
        <Card className="sticky top-4">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filters & Sort
            </CardTitle>
            {getActiveFiltersCount() > 0 && (
              <Badge className="bg-gradient-to-r from-blue-500 to-pink-500">
                {getActiveFiltersCount()}
              </Badge>
            )}
          </CardHeader>
          <CardContent>
            <FilterContent />
          </CardContent>
        </Card>
      </div>
    </>
  );
}