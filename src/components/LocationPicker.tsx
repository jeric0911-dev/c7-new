
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, Navigation } from 'lucide-react';

interface LocationPickerProps {
  value: string;
  onChange: (location: string) => void;
}

const LocationPicker: React.FC<LocationPickerProps> = ({ value, onChange }) => {
  const [showInput, setShowInput] = useState(false);

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          onChange(`Current Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`);
        },
        (error) => {
          console.error('Error getting location:', error);
          onChange('Current Location (unable to get coordinates)');
        }
      );
    } else {
      onChange('Current Location (geolocation not supported)');
    }
  };

  const getDirectionsUrl = (location: string) => {
    const encodedLocation = encodeURIComponent(location);
    return `https://www.google.com/maps/dir/?api=1&destination=${encodedLocation}&travelmode=walking`;
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => setShowInput(!showInput)}
          className="flex-1 bg-secondary/20 border-border hover:bg-secondary/30"
        >
          <MapPin size={16} className="mr-2" />
          {showInput ? 'Hide Input' : 'Enter Location'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleCurrentLocation}
          className="bg-secondary/20 border-border hover:bg-secondary/30"
        >
          <Navigation size={16} className="mr-2" />
          Current
        </Button>
      </div>
      
      {showInput && (
        <Input
          placeholder="Enter meeting location..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="bg-input border-border text-foreground placeholder-muted-foreground"
        />
      )}
      
      {value && (
        <div className="flex items-center justify-between p-3 bg-secondary/10 rounded-md border border-border">
          <span className="text-sm text-foreground">{value}</span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => window.open(getDirectionsUrl(value), '_blank')}
            className="text-primary hover:text-primary/80"
          >
            <Navigation size={14} className="mr-1" />
            Directions
          </Button>
        </div>
      )}
    </div>
  );
};

export default LocationPicker;
