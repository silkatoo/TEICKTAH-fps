import { useState } from 'react';
import { Star, Calendar, Clock, MapPin, ChevronLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

const movies = [
  {
    id: 1,
    title: "The Quantum Chronicles",
    genre: "Sci-Fi Action",
    rating: 8.9,
    duration: "2h 15min",
    price: 35,
    poster: "https://images.unsplash.com/photo-1659835347242-97835d671db7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NTYzMzExNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 2,
    title: "Urban Legends",
    genre: "Action Thriller",
    rating: 8.7,
    duration: "1h 58min",
    price: 30,
    poster: "https://images.unsplash.com/photo-1745564371387-7707cc41e958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMGFjdGlvbnxlbnwxfHx8fDE3NTYzNjY2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 3,
    title: "Comedy Night Live",
    genre: "Comedy",
    rating: 8.5,
    duration: "1h 45min",
    price: 28,
    poster: "https://images.unsplash.com/photo-1747807112118-6dd39da7f7fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMGNvbWVkeXxlbnwxfHx8fDE3NTYzMjQwNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 4,
    title: "Dragon's Quest",
    genre: "Fantasy Adventure",
    rating: 9.1,
    duration: "2h 30min",
    price: 40,
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbW92aWUlMjBwb3N0ZXJ8ZW58MXx8fHwxNzU2MzMyMzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 5,
    title: "Mystery Manor",
    genre: "Horror Mystery",
    rating: 8.3,
    duration: "1h 52min",
    price: 32,
    poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3Jyb3IlMjBtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NTYzMzIzNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 6,
    title: "Summer Romance",
    genre: "Romantic Drama",
    rating: 8.0,
    duration: "2h 5min",
    price: 29,
    poster: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbmNlJTIwbW92aWUlMjBwb3N0ZXJ8ZW58MXx8fHwxNzU2MzMyMzkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

interface CinemaSectionProps {
  onMovieSelect: (movie: any) => void;
}

export function CinemaSection({ onMovieSelect }: CinemaSectionProps) {
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [bookingDetails, setBookingDetails] = useState({
    cinema: '',
    date: '',
    time: '',
    seats: '',
    ticketType: ''
  });

  const handleMovieSelect = (movie: any) => {
    setSelectedMovie(movie);
  };

  const handleBookingSubmit = () => {
    if (selectedMovie && bookingDetails.cinema && bookingDetails.date && bookingDetails.time && bookingDetails.seats && bookingDetails.ticketType) {
      const bookingData = {
        type: 'movie',
        movie: selectedMovie,
        details: bookingDetails,
        totalPrice: selectedMovie.price * parseInt(bookingDetails.seats)
      };
      onMovieSelect(bookingData);
    }
  };

  const isFormComplete = selectedMovie && bookingDetails.cinema && bookingDetails.date && bookingDetails.time && bookingDetails.seats && bookingDetails.ticketType;

  return (
    <section className="min-h-screen py-12 bg-gradient-to-b from-[#0f2027] to-[#203a43]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-white mb-4">🎬 Book Movie Tickets</h2>
          <p className="text-gray-300 text-xl">Choose from our premium movie selection</p>
        </div>

        {!selectedMovie ? (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <Card key={movie.id} className="bg-white/10 backdrop-blur-sm border-white/20 hover:transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-[#ffc107]/20 cursor-pointer"
                onClick={() => handleMovieSelect(movie)}>
                <CardContent className="p-0">
                  <div className="relative">
                    <ImageWithFallback
                      src={movie.poster}
                      alt={movie.title}
                      className="w-full h-80 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-4 right-4 bg-[#ffc107] text-black">
                      <Star className="w-3 h-3 mr-1" />
                      {movie.rating}
                    </Badge>
                    <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                      RM {movie.price}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-white mb-1">{movie.title}</h3>
                    <p className="text-gray-300 text-sm mb-2">{movie.genre}</p>
                    <div className="flex items-center text-gray-400 text-sm">
                      <Clock className="w-4 h-4 mr-1" />
                      {movie.duration}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <Button 
                onClick={() => setSelectedMovie(null)}
                variant="ghost" 
                className="text-white hover:text-[#ffc107] mb-4"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back to Movies
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <ImageWithFallback
                  src={selectedMovie.poster}
                  alt={selectedMovie.title}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              <div className="text-white">
                <h3 className="text-3xl font-bold mb-4">{selectedMovie.title}</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Badge className="bg-[#ffc107] text-black mr-3">
                      <Star className="w-4 h-4 mr-1" />
                      {selectedMovie.rating}
                    </Badge>
                    <span className="text-gray-300">{selectedMovie.genre}</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Clock className="w-5 h-5 mr-2" />
                    {selectedMovie.duration}
                  </div>
                  <div className="text-2xl font-bold text-[#ffc107]">
                    RM {selectedMovie.price} per ticket
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-white/95 backdrop-blur-sm shadow-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-center text-gray-800">Complete Your Booking</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Cinema Location</label>
                    <Select onValueChange={(value) => setBookingDetails({...bookingDetails, cinema: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select cinema" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="downtown">TICKTAH Downtown</SelectItem>
                        <SelectItem value="westside">TICKTAH Westside</SelectItem>
                        <SelectItem value="eastend">TICKTAH East End</SelectItem>
                        <SelectItem value="mall">TICKTAH Shopping Mall</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <Select onValueChange={(value) => setBookingDetails({...bookingDetails, date: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select date" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="today">Today - Aug 28</SelectItem>
                        <SelectItem value="tomorrow">Tomorrow - Aug 29</SelectItem>
                        <SelectItem value="friday">Friday - Aug 30</SelectItem>
                        <SelectItem value="saturday">Saturday - Aug 31</SelectItem>
                        <SelectItem value="sunday">Sunday - Sep 1</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Show Time</label>
                    <Select onValueChange={(value) => setBookingDetails({...bookingDetails, time: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="14:00">2:00 PM</SelectItem>
                        <SelectItem value="17:00">5:00 PM</SelectItem>
                        <SelectItem value="20:00">8:00 PM</SelectItem>
                        <SelectItem value="22:30">10:30 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Number of Seats</label>
                    <Select onValueChange={(value) => setBookingDetails({...bookingDetails, seats: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Number of seats" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Seat</SelectItem>
                        <SelectItem value="2">2 Seats</SelectItem>
                        <SelectItem value="3">3 Seats</SelectItem>
                        <SelectItem value="4">4 Seats</SelectItem>
                        <SelectItem value="5">5 Seats</SelectItem>
                        <SelectItem value="6">6 Seats</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ticket Type</label>
                  <Select onValueChange={(value) => setBookingDetails({...bookingDetails, ticketType: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select ticket type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard - RM {selectedMovie.price}</SelectItem>
                      <SelectItem value="vip">VIP - RM {selectedMovie.price + 10}</SelectItem>
                      <SelectItem value="premium">Premium - RM {selectedMovie.price + 15}</SelectItem>
                      <SelectItem value="student">Student - RM {selectedMovie.price - 5}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {isFormComplete && (
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Booking Summary</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div>Movie: {selectedMovie.title}</div>
                      <div>Cinema: {bookingDetails.cinema}</div>
                      <div>Date & Time: {bookingDetails.date} at {bookingDetails.time}</div>
                      <div>Seats: {bookingDetails.seats}</div>
                      <div>Type: {bookingDetails.ticketType}</div>
                      <div className="font-bold text-lg text-[#ffc107] mt-2">
                        Total: RM {selectedMovie.price * parseInt(bookingDetails.seats)}
                      </div>
                    </div>
                  </div>
                )}

                <Button 
                  onClick={handleBookingSubmit}
                  disabled={!isFormComplete}
                  className="w-full bg-gradient-to-r from-[#ffc107] to-[#ff9800] text-black hover:shadow-xl font-semibold py-3 disabled:opacity-50"
                >
                  {isFormComplete ? 'Proceed to Payment' : 'Complete Booking Details'}
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}