// Data service for managing bookings and user data
export interface MovieBooking {
  id: string;
  type: 'movie';
  movie: {
    id: number;
    title: string;
    genre: string;
    rating: number;
    duration: string;
    price: number;
    poster: string;
  };
  details: {
    cinema: string;
    date: string;
    time: string;
    seats: string;
    ticketType: string;
  };
  totalPrice: number;
  bookingDate: string;
  status: 'confirmed' | 'cancelled' | 'completed';
  referenceId: string;
}

export interface TripBooking {
  id: string;
  type: 'trip';
  place: {
    id: number;
    name: string;
    location: string;
    duration: string;
    groupSize: string;
    price: number;
    rating: number;
    image: string;
    description: string;
  };
  category: {
    id: string;
    title: string;
  };
  totalPrice: number;
  bookingDate: string;
  status: 'confirmed' | 'cancelled' | 'completed';
  referenceId: string;
}

export type Booking = MovieBooking | TripBooking;

export interface UserPreferences {
  favoriteGenres: string[];
  preferredCinemas: string[];
  preferredTripTypes: string[];
  notificationsEnabled: boolean;
  theme: 'light' | 'dark' | 'auto';
}

export interface UserStats {
  totalBookings: number;
  totalSpent: number;
  favoriteMovieGenre: string;
  favoriteTripCategory: string;
  lastBookingDate: string;
}

export interface NewUserOffer {
  id: string;
  title: string;
  description: string;
  type: 'discount' | 'cashback' | 'free_credit' | 'bonus_points';
  value: number;
  currency: string;
  validUntil: string;
  isUsed: boolean;
  category: 'movie' | 'trip' | 'general';
  termsAndConditions: string[];
}

export interface UserOffers {
  welcome: NewUserOffer[];
  firstBooking: NewUserOffer[];
  seasonal: NewUserOffer[];
  loyalty: NewUserOffer[];
}

class DataService {
  private readonly BOOKINGS_KEY = 'ticktah_bookings';
  private readonly PREFERENCES_KEY = 'ticktah_preferences';
  private readonly USER_STATS_KEY = 'ticktah_user_stats';
  private readonly USER_OFFERS_KEY = 'ticktah_user_offers';

  // Booking Management
  saveBooking(booking: Omit<Booking, 'id' | 'bookingDate' | 'referenceId'>): Booking {
    const newBooking: Booking = {
      ...booking,
      id: this.generateId(),
      bookingDate: new Date().toISOString(),
      referenceId: this.generateReferenceId(),
      status: 'confirmed'
    };

    const bookings = this.getAllBookings();
    bookings.push(newBooking);
    localStorage.setItem(this.BOOKINGS_KEY, JSON.stringify(bookings));
    
    // Update user stats
    this.updateUserStats(newBooking);
    
    return newBooking;
  }

  getAllBookings(): Booking[] {
    const bookings = localStorage.getItem(this.BOOKINGS_KEY);
    return bookings ? JSON.parse(bookings) : [];
  }

  getBookingById(id: string): Booking | null {
    const bookings = this.getAllBookings();
    return bookings.find(booking => booking.id === id) || null;
  }

  getBookingsByType(type: 'movie' | 'trip'): Booking[] {
    return this.getAllBookings().filter(booking => booking.type === type);
  }

  getRecentBookings(limit: number = 5): Booking[] {
    return this.getAllBookings()
      .sort((a, b) => new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime())
      .slice(0, limit);
  }

  updateBookingStatus(id: string, status: 'confirmed' | 'cancelled' | 'completed'): boolean {
    const bookings = this.getAllBookings();
    const bookingIndex = bookings.findIndex(booking => booking.id === id);
    
    if (bookingIndex !== -1) {
      bookings[bookingIndex].status = status;
      localStorage.setItem(this.BOOKINGS_KEY, JSON.stringify(bookings));
      return true;
    }
    return false;
  }

  deleteBooking(id: string): boolean {
    const bookings = this.getAllBookings();
    const filteredBookings = bookings.filter(booking => booking.id !== id);
    
    if (filteredBookings.length !== bookings.length) {
      localStorage.setItem(this.BOOKINGS_KEY, JSON.stringify(filteredBookings));
      return true;
    }
    return false;
  }

  // User Preferences
  saveUserPreferences(preferences: Partial<UserPreferences>): void {
    const currentPreferences = this.getUserPreferences();
    const updatedPreferences = { ...currentPreferences, ...preferences };
    localStorage.setItem(this.PREFERENCES_KEY, JSON.stringify(updatedPreferences));
  }

  getUserPreferences(): UserPreferences {
    const preferences = localStorage.getItem(this.PREFERENCES_KEY);
    return preferences ? JSON.parse(preferences) : {
      favoriteGenres: [],
      preferredCinemas: [],
      preferredTripTypes: [],
      notificationsEnabled: true,
      theme: 'auto'
    };
  }

  // User Statistics
  private updateUserStats(newBooking: Booking): void {
    const stats = this.getUserStats();
    const bookings = this.getAllBookings();
    
    const updatedStats: UserStats = {
      totalBookings: bookings.length,
      totalSpent: bookings.reduce((sum, booking) => sum + booking.totalPrice, 0),
      favoriteMovieGenre: this.getMostFrequentMovieGenre(bookings),
      favoriteTripCategory: this.getMostFrequentTripCategory(bookings),
      lastBookingDate: newBooking.bookingDate
    };

    localStorage.setItem(this.USER_STATS_KEY, JSON.stringify(updatedStats));
  }

  getUserStats(): UserStats {
    const stats = localStorage.getItem(this.USER_STATS_KEY);
    return stats ? JSON.parse(stats) : {
      totalBookings: 0,
      totalSpent: 0,
      favoriteMovieGenre: '',
      favoriteTripCategory: '',
      lastBookingDate: ''
    };
  }

  // Search and Filter
  searchBookings(query: string): Booking[] {
    const bookings = this.getAllBookings();
    const lowercaseQuery = query.toLowerCase();
    
    return bookings.filter(booking => {
      if (booking.type === 'movie') {
        return booking.movie.title.toLowerCase().includes(lowercaseQuery) ||
               booking.movie.genre.toLowerCase().includes(lowercaseQuery) ||
               booking.details.cinema.toLowerCase().includes(lowercaseQuery);
      } else {
        return booking.place.name.toLowerCase().includes(lowercaseQuery) ||
               booking.place.location.toLowerCase().includes(lowercaseQuery) ||
               booking.category.title.toLowerCase().includes(lowercaseQuery);
      }
    });
  }

  // Export/Import Data
  exportUserData(): string {
    const data = {
      bookings: this.getAllBookings(),
      preferences: this.getUserPreferences(),
      stats: this.getUserStats(),
      exportDate: new Date().toISOString()
    };
    return JSON.stringify(data, null, 2);
  }

  importUserData(jsonData: string): boolean {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.bookings) {
        localStorage.setItem(this.BOOKINGS_KEY, JSON.stringify(data.bookings));
      }
      if (data.preferences) {
        localStorage.setItem(this.PREFERENCES_KEY, JSON.stringify(data.preferences));
      }
      if (data.stats) {
        localStorage.setItem(this.USER_STATS_KEY, JSON.stringify(data.stats));
      }
      
      return true;
    } catch (error) {
      console.error('Error importing user data:', error);
      return false;
    }
  }

  // New User Offers Management
  initializeNewUserOffers(userId: string): UserOffers {
    const welcomeDate = new Date();
    const validUntil = new Date();
    validUntil.setDate(validUntil.getDate() + 30); // 30 days validity

    const defaultOffers: UserOffers = {
      welcome: [
        {
          id: `welcome_${userId}_1`,
          title: 'Welcome RM 20 Credit',
          description: 'Get RM 20 free credit to spend on your first booking!',
          type: 'free_credit',
          value: 20,
          currency: 'MYR',
          validUntil: validUntil.toISOString(),
          isUsed: false,
          category: 'general',
          termsAndConditions: [
            'Valid for 30 days from account creation',
            'Can be used on movies or trips',
            'Minimum booking value of RM 50 required',
            'Non-transferable and non-refundable'
          ]
        },
        {
          id: `welcome_${userId}_2`,
          title: '50% Off First Movie Ticket',
          description: 'Enjoy 50% discount on your first movie booking!',
          type: 'discount',
          value: 50,
          currency: 'MYR',
          validUntil: validUntil.toISOString(),
          isUsed: false,
          category: 'movie',
          termsAndConditions: [
            'Valid for first movie booking only',
            'Maximum discount of RM 15',
            'Cannot be combined with other offers',
            'Valid for 30 days from account creation'
          ]
        }
      ],
      firstBooking: [
        {
          id: `first_booking_${userId}_1`,
          title: 'RM 10 Cashback',
          description: 'Get RM 10 cashback on your first trip booking!',
          type: 'cashback',
          value: 10,
          currency: 'MYR',
          validUntil: validUntil.toISOString(),
          isUsed: false,
          category: 'trip',
          termsAndConditions: [
            'Valid for first trip booking only',
            'Minimum booking value of RM 100 required',
            'Cashback credited within 24 hours',
            'Valid for 30 days from account creation'
          ]
        }
      ],
      seasonal: [
        {
          id: `seasonal_${userId}_1`,
          title: 'Malaysia Day Special',
          description: '31% off on all Malaysian destination trips!',
          type: 'discount',
          value: 31,
          currency: 'MYR',
          validUntil: new Date('2024-09-16').toISOString(),
          isUsed: false,
          category: 'trip',
          termsAndConditions: [
            'Valid until September 16, 2024',
            'Applicable to Malaysian destinations only',
            'Cannot be combined with other offers',
            'Subject to availability'
          ]
        }
      ],
      loyalty: []
    };

    localStorage.setItem(this.USER_OFFERS_KEY, JSON.stringify(defaultOffers));
    return defaultOffers;
  }

  getUserOffers(): UserOffers {
    const offers = localStorage.getItem(this.USER_OFFERS_KEY);
    return offers ? JSON.parse(offers) : {
      welcome: [],
      firstBooking: [],
      seasonal: [],
      loyalty: []
    };
  }

  useOffer(offerId: string): boolean {
    const offers = this.getUserOffers();
    let offerFound = false;

    // Search through all offer categories
    Object.keys(offers).forEach(category => {
      const categoryOffers = offers[category as keyof UserOffers];
      const offerIndex = categoryOffers.findIndex(offer => offer.id === offerId);
      
      if (offerIndex !== -1) {
        categoryOffers[offerIndex].isUsed = true;
        offerFound = true;
      }
    });

    if (offerFound) {
      localStorage.setItem(this.USER_OFFERS_KEY, JSON.stringify(offers));
    }

    return offerFound;
  }

  getValidOffers(): NewUserOffer[] {
    const offers = this.getUserOffers();
    const now = new Date();
    const validOffers: NewUserOffer[] = [];

    Object.keys(offers).forEach(category => {
      const categoryOffers = offers[category as keyof UserOffers];
      categoryOffers.forEach(offer => {
        if (!offer.isUsed && new Date(offer.validUntil) > now) {
          validOffers.push(offer);
        }
      });
    });

    return validOffers.sort((a, b) => new Date(a.validUntil).getTime() - new Date(b.validUntil).getTime());
  }

  // Format currency for Malaysian Ringgit
  formatCurrency(amount: number): string {
    return `RM ${amount.toFixed(2)}`;
  }

  // Clear all data
  clearAllData(): void {
    localStorage.removeItem(this.BOOKINGS_KEY);
    localStorage.removeItem(this.PREFERENCES_KEY);
    localStorage.removeItem(this.USER_STATS_KEY);
    localStorage.removeItem(this.USER_OFFERS_KEY);
  }

  // Helper methods
  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  private generateReferenceId(): string {
    return 'TICKTAH-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }

  private getMostFrequentMovieGenre(bookings: Booking[]): string {
    const movieBookings = bookings.filter(b => b.type === 'movie') as MovieBooking[];
    if (movieBookings.length === 0) return '';
    
    const genreCounts: { [key: string]: number } = {};
    movieBookings.forEach(booking => {
      const genre = booking.movie.genre;
      genreCounts[genre] = (genreCounts[genre] || 0) + 1;
    });
    
    return Object.keys(genreCounts).reduce((a, b) => 
      genreCounts[a] > genreCounts[b] ? a : b
    );
  }

  private getMostFrequentTripCategory(bookings: Booking[]): string {
    const tripBookings = bookings.filter(b => b.type === 'trip') as TripBooking[];
    if (tripBookings.length === 0) return '';
    
    const categoryCounts: { [key: string]: number } = {};
    tripBookings.forEach(booking => {
      const category = booking.category.title;
      categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    });
    
    return Object.keys(categoryCounts).reduce((a, b) => 
      categoryCounts[a] > categoryCounts[b] ? a : b
    );
  }
}

export const dataService = new DataService();