import { MapPin, Star, Clock, Phone } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

const cinemas = [
  {
    id: 1,
    name: "CineMax Downtown",
    location: "KLCC Area",
    rating: 4.8,
    screens: 8,
    image: "https://images.unsplash.com/photo-1751823886813-0cfc86cb9478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjaW5lbWElMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTYzOTI1NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["IMAX", "Dolby Atmos", "Premium Seats"]
  },
  {
    id: 2,
    name: "CineMax Westside",
    location: "Bangsar Village",
    rating: 4.7,
    screens: 6,
    image: "https://images.unsplash.com/photo-1680479610863-13c6224a78d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjaW5lbWElMjBzZWF0c3xlbnwxfHx8fDE3NTYzOTI1NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["VIP Lounge", "Food & Beverage", "Reserved Seating"]
  },
  {
    id: 3,
    name: "CineMax Eastend",  
    location: "Ampang Park",
    rating: 4.6,
    screens: 7,
    image: "https://images.unsplash.com/photo-1520088096110-20308c23a3cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtb3ZpZSUyMHRoZWF0ZXJ8ZW58MXx8fHwxNzU2MzkyNTYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Digital Surround", "Comfortable Seating", "Snack Bar"]
  }
];

const tripLocations = [
  {
    id: 1,
    name: "Kuala Lumpur Highlights",
    location: "City Center",
    duration: "Full Day",
    highlights: ["Petronas Towers", "Batu Caves", "Cultural Heritage"]
  },
  {
    id: 2,
    name: "Nature Spots",
    location: "Rainforest Areas",
    duration: "Weekend",
    highlights: ["Waterfall Trekking", "Cave Exploration", "Wildlife Spotting"]
  },
  {
    id: 3,
    name: "Cultural Heritage",
    location: "Historical Sites",
    duration: "Half Day",
    highlights: ["Temple Visits", "Local Markets", "Traditional Arts"]
  }
];

export function LocationsSection() {
  return (
    <section id="premium" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Our Cinemas Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Cinemas</h2>
            <p className="text-gray-600 text-lg">Experience movies at Cinema & Trips locations</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {cinemas.map((cinema) => (
              <Card key={cinema.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 border-0 bg-white">
                <CardContent className="p-0">
                  <div className="relative">
                    <ImageWithFallback
                      src={cinema.image}
                      alt={cinema.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-[#ffc107] text-black">
                        <Star className="w-3 h-3 mr-1" />
                        {cinema.rating}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{cinema.name}</h3>
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm">{cinema.location}</span>
                    </div>
                    <div className="flex items-center text-gray-600 mb-4">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm">{cinema.screens} Screens</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {cinema.features.map((feature, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    
                    <button className="w-full bg-gradient-to-r from-[#ffc107] to-[#ff9800] text-black py-2 rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                      View Showtimes
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Trips Locations Section */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Trips Locations</h2>
            <p className="text-gray-600 text-lg">Discover amazing destinations with Cinema & Trips</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {tripLocations.map((location) => (
              <Card key={location.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 border border-gray-200">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{location.name}</h3>
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin className="w-4 h-4 mr-2 text-[#2e7d32]" />
                      <span className="text-sm">{location.location}</span>
                    </div>
                    <div className="flex items-center text-gray-600 mb-4">
                      <Clock className="w-4 h-4 mr-2 text-[#ffc107]" />
                      <span className="text-sm">{location.duration}</span>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-medium text-gray-800 mb-2">Includes:</h4>
                    <div className="flex flex-wrap gap-2">
                      {location.highlights.map((highlight, index) => (
                        <Badge key={index} variant="outline" className="text-xs border-[#2e7d32] text-[#2e7d32]">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-[#2e7d32] to-[#4caf50] text-white py-2 rounded-lg hover:shadow-lg transition-all duration-300 font-semibold">
                    Book Trip
                  </button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}