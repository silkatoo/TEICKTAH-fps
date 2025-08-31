import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Star, Ticket, Search, Filter, Download, Trash2, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { dataService, Booking, MovieBooking, TripBooking } from '../services/dataService';

interface BookingHistoryProps {
  onClose: () => void;
}

export function BookingHistory({ onClose }: BookingHistoryProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    loadBookings();
  }, []);

  useEffect(() => {
    filterBookings();
  }, [bookings, searchQuery, statusFilter, typeFilter]);

  const loadBookings = () => {
    const allBookings = dataService.getAllBookings();
    setBookings(allBookings);
  };

  const filterBookings = () => {
    let filtered = bookings;

    // Search filter
    if (searchQuery) {
      filtered = dataService.searchBookings(searchQuery);
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(booking => booking.status === statusFilter);
    }

    // Type filter
    if (typeFilter !== 'all') {
      filtered = filtered.filter(booking => booking.type === typeFilter);
    }

    // Sort by booking date (newest first)
    filtered.sort((a, b) => new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime());

    setFilteredBookings(filtered);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDeleteBooking = (id: string) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      dataService.deleteBooking(id);
      loadBookings();
    }
  };

  const handleUpdateStatus = (id: string, status: 'confirmed' | 'cancelled' | 'completed') => {
    dataService.updateBookingStatus(id, status);
    loadBookings();
  };

  const handleExportData = () => {
    const data = dataService.exportUserData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticktah-bookings-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderBookingCard = (booking: Booking) => {
    const isMovie = booking.type === 'movie';
    const movieBooking = booking as MovieBooking;
    const tripBooking = booking as TripBooking;

    return (
      <Card key={booking.id} className="hover:shadow-lg transition-shadow duration-300">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                isMovie ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
              }`}>
                {isMovie ? <Ticket className="w-6 h-6" /> : <MapPin className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="font-semibold text-lg">
                  {isMovie ? movieBooking.movie.title : tripBooking.place.name}
                </h3>
                <p className="text-gray-600 text-sm">
                  {isMovie ? movieBooking.movie.genre : tripBooking.category.title}
                </p>
              </div>
            </div>
            <Badge className={getStatusColor(booking.status)}>
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
            <div>
              <span className="text-gray-500">Reference ID:</span>
              <div className="font-mono font-semibold">{booking.referenceId}</div>
            </div>
            <div>
              <span className="text-gray-500">Total Paid:</span>
              <div className="font-bold text-[#ffc107]">${booking.totalPrice}</div>
            </div>
            <div>
              <span className="text-gray-500">Booking Date:</span>
              <div>{new Date(booking.bookingDate).toLocaleDateString()}</div>
            </div>
            <div>
              <span className="text-gray-500">
                {isMovie ? 'Show Time:' : 'Duration:'}
              </span>
              <div>
                {isMovie 
                  ? `${movieBooking.details.date} at ${movieBooking.details.time}`
                  : tripBooking.place.duration
                }
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedBooking(booking)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Booking Details</DialogTitle>
                  </DialogHeader>
                  {selectedBooking && renderBookingDetails(selectedBooking)}
                </DialogContent>
              </Dialog>
              
              {booking.status === 'confirmed' && (
                <Select onValueChange={(value) => handleUpdateStatus(booking.id, value as any)}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Update" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="completed">Mark Complete</SelectItem>
                    <SelectItem value="cancelled">Cancel</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDeleteBooking(booking.id)}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderBookingDetails = (booking: Booking) => {
    const isMovie = booking.type === 'movie';
    const movieBooking = booking as MovieBooking;
    const tripBooking = booking as TripBooking;

    return (
      <div className="space-y-6">
        <div className="flex items-start space-x-4">
          <ImageWithFallback
            src={isMovie ? movieBooking.movie.poster : tripBooking.place.image}
            alt={isMovie ? movieBooking.movie.title : tripBooking.place.name}
            className="w-32 h-48 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-2">
              {isMovie ? movieBooking.movie.title : tripBooking.place.name}
            </h3>
            <div className="space-y-2 text-sm">
              {isMovie ? (
                <>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-500 mr-2" />
                    {movieBooking.movie.rating} • {movieBooking.movie.genre}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-gray-500 mr-2" />
                    {movieBooking.movie.duration}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 text-gray-500 mr-2" />
                    {movieBooking.details.cinema}
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-500 mr-2" />
                    {tripBooking.place.rating} • {tripBooking.category.title}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-gray-500 mr-2" />
                    {tripBooking.place.duration}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 text-gray-500 mr-2" />
                    {tripBooking.place.location}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
          <div>
            <span className="text-gray-600 text-sm">Reference ID</span>
            <p className="font-mono font-bold">{booking.referenceId}</p>
          </div>
          <div>
            <span className="text-gray-600 text-sm">Status</span>
            <p className="font-semibold capitalize">{booking.status}</p>
          </div>
          <div>
            <span className="text-gray-600 text-sm">Booking Date</span>
            <p>{new Date(booking.bookingDate).toLocaleString()}</p>
          </div>
          <div>
            <span className="text-gray-600 text-sm">Total Amount</span>
            <p className="font-bold text-xl text-[#ffc107]">${booking.totalPrice}</p>
          </div>
        </div>

        {isMovie && (
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold mb-2">Movie Details</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div><span className="text-gray-600">Date:</span> {movieBooking.details.date}</div>
              <div><span className="text-gray-600">Time:</span> {movieBooking.details.time}</div>
              <div><span className="text-gray-600">Seats:</span> {movieBooking.details.seats}</div>
              <div><span className="text-gray-600">Type:</span> {movieBooking.details.ticketType}</div>
            </div>
          </div>
        )}

        {!isMovie && (
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold mb-2">Trip Details</h4>
            <p className="text-sm text-gray-700 mb-2">{tripBooking.place.description}</p>
            <div className="text-sm">
              <span className="text-gray-600">Group Size:</span> {tripBooking.place.groupSize}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
        <div className="sticky top-0 bg-gradient-to-r from-[#0f2027] to-[#2c5364] text-white px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">My Bookings</h2>
          <Button 
            onClick={onClose}
            variant="ghost" 
            className="text-white hover:text-[#ffc107]"
          >
            ✕
          </Button>
        </div>

        <div className="p-6">
          {/* Filters and Search */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search bookings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="movie">Movies</SelectItem>
                <SelectItem value="trip">Trips</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>

            <Button onClick={handleExportData} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>

          {/* Bookings List */}
          <div className="max-h-[60vh] overflow-y-auto">
            {filteredBookings.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Ticket className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">No bookings found</h3>
                <p className="text-gray-600">
                  {searchQuery || statusFilter !== 'all' || typeFilter !== 'all'
                    ? 'Try adjusting your filters or search terms.'
                    : 'Start booking movies and trips to see them here!'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map(renderBookingCard)}
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-[#ffc107]">{bookings.length}</div>
                <div className="text-sm text-gray-600">Total Bookings</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {bookings.filter(b => b.status === 'confirmed').length}
                </div>
                <div className="text-sm text-gray-600">Confirmed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">
                  {bookings.filter(b => b.status === 'completed').length}
                </div>
                <div className="text-sm text-gray-600">Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#ffc107]">
                  ${bookings.reduce((sum, booking) => sum + booking.totalPrice, 0)}
                </div>
                <div className="text-sm text-gray-600">Total Spent</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}