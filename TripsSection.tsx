import { useState } from 'react';
import { MapPin, Camera, Leaf, Building, Waves, Utensils, Mountain, ChevronLeft, Users, Clock, Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

const tripCategories = [
  {
    id: 'urban',
    title: "Urban Adventures",
    description: "Explore modern city attractions and skyscrapers",
    icon: Building,
    color: "from-[#ffc107] to-[#ff9800]",
    places: [
      {
        id: 1,
        name: "Petronas Twin Towers",
        location: "Kuala Lumpur City Center",
        duration: "Half Day",
        groupSize: "2-15 people",
        price: 120,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1748504801753-a93a087110fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrdWFsYSUyMGx1bXB1ciUyMHRvd2VycyUyMHNreWxpbmV8ZW58MXx8fHwxNzU2Mzk1NDI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        description: "Visit Malaysia's iconic twin towers with observation deck access"
      },
      {
        id: 2,
        name: "KL Tower & City Tour",
        location: "Kuala Lumpur",
        duration: "Full Day",
        groupSize: "4-20 people",
        price: 120,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1748504801753-a93a087110fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrdWFsYSUyMGx1bXB1ciUyMHRvd2VycyUyMHNreWxpbmV8ZW58MXx8fHwxNzU2Mzk1NDI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        description: "Complete city tour including KL Tower, Chinatown, and shopping districts"
      }
    ]
  },
  {
    id: 'nature',
    title: "Nature Escapes",
    description: "Discover rainforests, waterfalls and wildlife",
    icon: Leaf,
    color: "from-[#2e7d32] to-[#388e3c]",
    places: [
      {
        id: 3,
        name: "Cameron Highlands",
        location: "Pahang State",
        duration: "2 Days",
        groupSize: "2-12 people",
        price: 350,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1672219386269-486cbbe9a50f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheXNpYSUyMGhpZ2hsYW5kcyUyMGNhbWVyb24lMjB0ZWF8ZW58MXx8fHwxNzU2Mzk1NDUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        description: "Tea plantations, strawberry farms, and cool mountain air"
      },
      {
        id: 4,
        name: "Taman Negara Rainforest",
        location: "National Park",
        duration: "3 Days",
        groupSize: "4-10 people",
        price: 480,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1707085015463-8a3c3d359db1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheXNpYSUyMG5hdHVyZSUyMHJhaW5mb3Jlc3R8ZW58MXx8fHwxNzU2Mzk1NDMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        description: "World's oldest rainforest with canopy walks and wildlife"
      }
    ]
  },
  {
    id: 'cultural',
    title: "Cultural Heritage",
    description: "Historic temples, museums and traditional sites",
    icon: MapPin,
    color: "from-[#8e24aa] to-[#ab47bc]",
    places: [
      {
        id: 5,
        name: "Batu Caves Temple",
        location: "Selangor",
        duration: "Half Day",
        groupSize: "2-20 people",
        price: 95,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1647783284028-544c5666a6ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheXNpYSUyMGN1bHR1cmFsJTIwdGVtcGxlJTIwaGVyaXRhZ2V8ZW58MXx8fHwxNzU2Mzk1NDM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        description: "Hindu temple complex with stunning limestone caves"
      },
      {
        id: 6,
        name: "Malacca Heritage Trail",
        location: "Malacca State",
        duration: "Full Day",
        groupSize: "4-15 people",
        price: 200,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1647783284028-544c5666a6ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheXNpYSUyMGN1bHR1cmFsJTIwdGVtcGxlJTIwaGVyaXRhZ2V8ZW58MXx8fHwxNzU2Mzk1NDM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        description: "UNESCO World Heritage sites and colonial architecture"
      }
    ]
  },
  {
    id: 'coastal',
    title: "Coastal Paradise",
    description: "Beautiful beaches and island getaways",
    icon: Waves,
    color: "from-[#0277bd] to-[#0288d1]",
    places: [
      {
        id: 7,
        name: "Langkawi Island",
        location: "Kedah State",
        duration: "3 Days",
        groupSize: "2-8 people",
        price: 650,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1692955833501-527e2b07d7c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheXNpYSUyMGJlYWNoJTIwaXNsYW5kcyUyMHJlc29ydHxlbnwxfHx8fDE3NTYzOTU0Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        description: "Pristine beaches, cable car rides, and duty-free shopping"
      },
      {
        id: 8,
        name: "Penang Island Beaches",
        location: "Penang State",
        duration: "2 Days",
        groupSize: "2-12 people",
        price: 400,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1692955833501-527e2b07d7c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheXNpYSUyMGJlYWNoJTIwaXNsYW5kcyUyMHJlc29ydHxlbnwxfHx8fDE3NTYzOTU0Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        description: "Beach resorts, water sports, and Georgetown heritage"
      }
    ]
  },
  {
    id: 'culinary',
    title: "Food Adventures",
    description: "Street food tours and local cuisine experiences",
    icon: Utensils,
    color: "from-[#f57c00] to-[#ff9800]",
    places: [
      {
        id: 9,
        name: "Jalan Alor Food Street",
        location: "Kuala Lumpur",
        duration: "Evening",
        groupSize: "2-10 people",
        price: 105,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1558877398-9655d929c409?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheXNpYSUyMGZvb2QlMjBtYXJrZXQlMjBzdHJlZXR8ZW58MXx8fHwxNzU2Mzk1NDQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        description: "Famous street food district with authentic Malaysian cuisine"
      },
      {
        id: 10,
        name: "Penang Food Trail",
        location: "Georgetown, Penang",
        duration: "Full Day",
        groupSize: "4-8 people",
        price: 95,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1558877398-9655d929c409?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheXNpYSUyMGZvb2QlMjBtYXJrZXQlMjBzdHJlZXR8ZW58MXx8fHwxNzU2Mzk1NDQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        description: "Complete culinary journey through Malaysia's food capital"
      }
    ]
  }
];

interface TripsSectionProps {
  onTripSelect: (trip: any) => void;
}

export function TripsSection({ onTripSelect }: TripsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<any>(null);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedPlace(null);
  };

  const handlePlaceSelect = (place: any) => {
    setSelectedPlace(place);
  };

  const handleBookTrip = () => {
    if (selectedPlace) {
      const tripData = {
        type: 'trip',
        place: selectedPlace,
        category: tripCategories.find(cat => cat.id === selectedCategory),
        totalPrice: selectedPlace.price
      };
      onTripSelect(tripData);
    }
  };

  const goBack = () => {
    if (selectedPlace) {
      setSelectedPlace(null);
    } else if (selectedCategory) {
      setSelectedCategory(null);
    }
  };

  return (
    <section className="min-h-screen py-12 bg-gradient-to-b from-[#f8f9fa] to-[#e8f5e8]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-800 mb-4">🌍 Explore Malaysia</h2>
          <p className="text-gray-600 text-xl">Discover amazing destinations and create unforgettable memories</p>
        </div>

        {!selectedCategory ? (
          // Category Selection
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tripCategories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Card 
                  key={category.id} 
                  className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:transform hover:scale-105 border-0 cursor-pointer"
                  onClick={() => handleCategorySelect(category.id)}
                >
                  <CardContent className="p-0">
                    <div className="relative h-64">
                      <ImageWithFallback
                        src={category.places[0].image}
                        alt={category.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-70 group-hover:opacity-50 transition-opacity duration-300`}></div>
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                      
                      <div className="absolute top-6 left-6">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                      </div>

                      <div className="absolute bottom-6 left-6 right-6">
                        <h3 className="text-2xl font-bold text-white mb-2">{category.title}</h3>
                        <p className="text-white/90 leading-relaxed">{category.description}</p>
                        <div className="mt-3 text-sm text-white/80">
                          {category.places.length} destinations available
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : !selectedPlace ? (
          // Places in Category
          <div>
            <div className="mb-8">
              <Button 
                onClick={goBack}
                variant="ghost" 
                className="text-gray-600 hover:text-[#2e7d32] mb-4"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back to Categories
              </Button>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">
                {tripCategories.find(cat => cat.id === selectedCategory)?.title}
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {tripCategories.find(cat => cat.id === selectedCategory)?.places.map((place) => (
                <Card 
                  key={place.id}
                  className="group overflow-hidden hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
                  onClick={() => handlePlaceSelect(place)}
                >
                  <CardContent className="p-0">
                    <div className="relative h-64">
                      <ImageWithFallback
                        src={place.image}
                        alt={place.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        ${place.price}
                      </div>
                      <Badge className="absolute top-4 left-4 bg-[#ffc107] text-black">
                        <Star className="w-3 h-3 mr-1" />
                        {place.rating}
                      </Badge>
                    </div>
                    <div className="p-6">
                      <h4 className="text-xl font-bold text-gray-800 mb-2">{place.name}</h4>
                      <p className="text-gray-600 mb-3">{place.description}</p>
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-500 mb-4">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {place.location}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {place.duration}
                        </div>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1" />
                          {place.groupSize}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          // Place Details
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <Button 
                onClick={goBack}
                variant="ghost" 
                className="text-gray-600 hover:text-[#2e7d32] mb-4"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back to Places
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <ImageWithFallback
                  src={selectedPlace.image}
                  alt={selectedPlace.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">{selectedPlace.name}</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center">
                    <Badge className="bg-[#ffc107] text-black mr-3">
                      <Star className="w-4 h-4 mr-1" />
                      {selectedPlace.rating}
                    </Badge>
                    <span className="text-gray-600">{selectedPlace.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-5 h-5 mr-2" />
                    Duration: {selectedPlace.duration}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="w-5 h-5 mr-2" />
                    Group Size: {selectedPlace.groupSize}
                  </div>
                  <div className="text-3xl font-bold text-[#2e7d32]">
                    ${selectedPlace.price} per person
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {selectedPlace.description}
                </p>
              </div>
            </div>

            <Card className="bg-white shadow-2xl">
              <CardContent className="p-8">
                <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Book Your Adventure</h4>
                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <h5 className="font-semibold text-gray-800 mb-3">Trip Summary</h5>
                  <div className="space-y-2 text-gray-600">
                    <div>Destination: {selectedPlace.name}</div>
                    <div>Location: {selectedPlace.location}</div>
                    <div>Duration: {selectedPlace.duration}</div>
                    <div>Category: {tripCategories.find(cat => cat.id === selectedCategory)?.title}</div>
                    <div className="font-bold text-xl text-[#2e7d32] mt-3">
                      Total: ${selectedPlace.price} per person
                    </div>
                  </div>
                </div>
                <Button 
                  onClick={handleBookTrip}
                  className="w-full bg-gradient-to-r from-[#2e7d32] to-[#4caf50] text-white hover:shadow-xl font-semibold py-3 text-lg"
                >
                  Book This Trip
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}