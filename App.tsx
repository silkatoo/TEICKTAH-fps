import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { CinemaSection } from "./components/CinemaSection";
import { TripsSection } from "./components/TripsSection";
import { PaymentSection } from "./components/PaymentSection";
import { BookingHistory } from "./components/BookingHistory";
import { AuthModal } from "./components/AuthModal";
import { UserProfile } from "./components/UserProfile";
import { NewUserOffers } from "./components/NewUserOffers";
import { Footer } from "./components/Footer";
import { dataService, UserStats, NewUserOffer } from "./services/dataService";
import { authService, AuthState, User } from "./services/authService";

export default function App() {
  const [activeSection, setActiveSection] = useState<
    "home" | "cinema" | "trips" | "bookings"
  >("home");
  const [showPayment, setShowPayment] = useState(false);
  const [showBookingHistory, setShowBookingHistory] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [showNewUserOffers, setShowNewUserOffers] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [selectedOffer, setSelectedOffer] = useState<NewUserOffer | null>(null);
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  });

  useEffect(() => {
    // Load user stats on app initialization
    setUserStats(dataService.getUserStats());

    // Listen for auth state changes
    const unsubscribe = authService.onAuthStateChange((newAuthState) => {
      setAuthState(newAuthState);
      // Refresh user stats when auth state changes
      if (newAuthState.isAuthenticated) {
        setUserStats(dataService.getUserStats());
      }
    });

    return unsubscribe;
  }, []);

  const handleBookTickets = () => {
    setActiveSection("cinema");
    setShowPayment(false);
  };

  const handleExploreTrips = () => {
    setActiveSection("trips");
    setShowPayment(false);
  };

  const handleViewBookings = () => {
    if (!authState.isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    setShowBookingHistory(true);
  };

  const handleShowProfile = () => {
    if (!authState.isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    setShowUserProfile(true);
  };

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    // Refresh user stats after successful auth
    setUserStats(dataService.getUserStats());
    
    // Show welcome offers for new users
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      // Check if this is a new user (less than 24 hours since creation)
      const userCreated = new Date(currentUser.createdAt);
      const now = new Date();
      const hoursSinceCreation = (now.getTime() - userCreated.getTime()) / (1000 * 60 * 60);
      
      if (hoursSinceCreation <= 24) {
        setTimeout(() => {
          setShowNewUserOffers(true);
        }, 1000); // Show offers after 1 second delay
      }
    }
  };

  const handleSignOut = async () => {
    await authService.signOut();
    setShowUserProfile(false);
    setShowBookingHistory(false);
    setShowPayment(false);
    setShowNewUserOffers(false);
    setActiveSection("home");
    setSelectedItem(null);
    setSelectedOffer(null);
    setUserStats(dataService.getUserStats());
  };

  const handleBackToHome = () => {
    setActiveSection("home");
    setShowPayment(false);
    setSelectedItem(null);
    setSelectedOffer(null);
  };

  const handleItemSelection = (item: any) => {
    if (!authState.isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    setSelectedItem(item);
    setShowPayment(true);
  };

  const handleOfferSelect = (offer: NewUserOffer) => {
    setSelectedOffer(offer);
    setShowNewUserOffers(false);
  };

  const handlePaymentSuccess = (booking: any) => {
    // Save the booking to our data service
    const savedBooking = dataService.saveBooking({
      type: booking.type,
      ...(booking.type === 'movie' ? {
        movie: booking.movie,
        details: booking.details
      } : {
        place: booking.place,
        category: booking.category
      }),
      totalPrice: booking.totalPrice,
      status: 'confirmed'
    });

    // Mark offer as used if it was applied
    if (selectedOffer && !selectedOffer.isUsed) {
      dataService.useOffer(selectedOffer.id);
      setSelectedOffer(null);
    }

    // Update user stats
    setUserStats(dataService.getUserStats());
    
    // Close payment and return to home
    setShowPayment(false);
    setSelectedItem(null);
    setActiveSection("home");

    return savedBooking;
  };

  return (
    <div className="min-h-screen">
      <Header
        onBackToHome={handleBackToHome}
        onViewBookings={handleViewBookings}
        onShowProfile={handleShowProfile}
        onShowAuth={() => setShowAuthModal(true)}
        onSignOut={handleSignOut}
        showBackButton={activeSection !== "home"}
        userStats={userStats}
        user={authState.user}
        isAuthenticated={authState.isAuthenticated}
      />

      {activeSection === "home" && (
        <HeroSection
          onBookTickets={handleBookTickets}
          onExploreTrips={handleExploreTrips}
          userStats={userStats}
        />
      )}

      {activeSection === "cinema" && (
        <CinemaSection onMovieSelect={handleItemSelection} />
      )}

      {activeSection === "trips" && (
        <TripsSection onTripSelect={handleItemSelection} />
      )}

      {showPayment && selectedItem && (
        <PaymentSection
          selectedItem={selectedItem}
          selectedOffer={selectedOffer}
          onBack={() => setShowPayment(false)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {showBookingHistory && (
        <BookingHistory onClose={() => setShowBookingHistory(false)} />
      )}

      {showAuthModal && (
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {showUserProfile && (
        <UserProfile
          isOpen={showUserProfile}
          onClose={() => setShowUserProfile(false)}
          onSignOut={handleSignOut}
        />
      )}

      {showNewUserOffers && (
        <NewUserOffers
          isOpen={showNewUserOffers}
          onClose={() => setShowNewUserOffers(false)}
          onOfferSelect={handleOfferSelect}
        />
      )}

      <Footer />
    </div>
  );
}