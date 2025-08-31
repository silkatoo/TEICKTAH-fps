import { Ticket, MapPin, Zap, Star, TrendingUp, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { UserStats, dataService } from '../services/dataService';

interface HeroSectionProps {
  onBookTickets: () => void;
  onExploreTrips: () => void;
  userStats?: UserStats | null;
}

export function HeroSection({ onBookTickets, onExploreTrips, userStats }: HeroSectionProps) {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Split Background */}
      <div className="absolute inset-0 flex">
        {/* Cinema Side */}
        <div className="w-1/2 relative">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1548095115-45697e222a58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjBtb3ZpZSUyMHRoZWF0ZXIlMjBkYXJrfGVufDF8fHx8MTc1NjM5MjQyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Cinema Theater"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f2027]/80 to-transparent"></div>
        </div>
        
        {/* Travel Side */}
        <div className="w-1/2 relative">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1519860153616-7eeaf39fffd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrdWFsYSUyMGx1bXB1ciUyMHBldHJvbmFzJTIwdG93ZXJzfGVufDF8fHx8MTc1NjM5MjQzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Kuala Lumpur Skyline"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#2e7d32]/60 to-transparent"></div>
        </div>
      </div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="inline-flex items-center space-x-3 mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-[#ffc107] to-[#ff9800] rounded-2xl flex items-center justify-center shadow-2xl">
              <span className="text-black font-bold text-3xl">T</span>
            </div>
            <Star className="w-8 h-8 text-[#ffc107] animate-pulse" />
          </div>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-[#ffc107] to-white bg-clip-text text-transparent">
          TICKTAH
        </h1>
        <p className="text-2xl md:text-3xl mb-8 font-light text-[#ffc107] tracking-widest">
          BOOK • EXPLORE • EXPERIENCE
        </p>
        <p className="text-lg md:text-xl mb-12 text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Your gateway to premium cinema experiences and unforgettable travel adventures.
        </p>
        
        {/* Main Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button 
            onClick={onBookTickets}
            className="group flex items-center space-x-4 bg-gradient-to-r from-[#ffc107] to-[#ff9800] text-black px-12 py-6 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#ffc107]/40 transform hover:scale-105 transition-all duration-300 min-w-[250px]"
          >
            <Ticket className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            <span>BOOK TICKETS</span>
          </button>
          <button 
            onClick={onExploreTrips}
            className="group flex items-center space-x-4 bg-gradient-to-r from-[#2e7d32] to-[#4caf50] text-white px-12 py-6 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#2e7d32]/40 transform hover:scale-105 transition-all duration-300 min-w-[250px]"
          >
            <MapPin className="w-6 h-6 group-hover:bounce transition-transform" />
            <span>EXPLORE TRIPS</span>
          </button>
        </div>
        
        {/* User Stats or Platform Stats */}
        {userStats && userStats.totalBookings > 0 ? (
          <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 mt-16 max-w-2xl mx-auto">
            <div className="text-center mb-4">
              <h3 className="text-lg font-semibold text-white">Welcome back!</h3>
              <p className="text-gray-300 text-sm">Your TICKTAH journey continues</p>
            </div>
            <div className="flex justify-center items-center space-x-8 text-center">
              <div className="flex flex-col items-center">
                <div className="text-2xl font-bold text-[#ffc107]">{userStats.totalBookings}</div>
                <div className="text-sm text-gray-400">Total Bookings</div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="flex flex-col items-center">
                <div className="text-2xl font-bold text-[#ffc107]">${userStats.totalSpent}</div>
                <div className="text-sm text-gray-400">Total Spent</div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="flex flex-col items-center">
                <div className="text-lg font-bold text-[#ffc107]">
                  {userStats.favoriteMovieGenre || userStats.favoriteTripCategory || 'Explorer'}
                </div>
                <div className="text-sm text-gray-400">Your Style</div>
              </div>
            </div>
            {userStats.lastBookingDate && (
              <div className="text-center mt-4">
                <div className="flex items-center justify-center text-gray-400 text-sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Last booking: {new Date(userStats.lastBookingDate).toLocaleDateString()}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex justify-center items-center space-x-8 mt-16 text-center">
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-[#ffc107]">50K+</div>
              <div className="text-sm text-gray-400">Tickets Booked</div>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-[#ffc107]">15K+</div>
              <div className="text-sm text-gray-400">Trips Planned</div>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-[#ffc107]">98%</div>
              <div className="text-sm text-gray-400">Satisfaction</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}