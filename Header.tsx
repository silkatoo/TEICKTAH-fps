import { ArrowLeft, Menu, History, Bell, User, ChevronDown, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { UserStats } from '../services/dataService';
import { User as UserType } from '../services/authService';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeaderProps {
  onBackToHome?: () => void;
  onViewBookings?: () => void;
  onShowProfile?: () => void;
  onShowAuth?: () => void;
  onSignOut?: () => void;
  showBackButton?: boolean;
  userStats?: UserStats | null;
  user?: UserType | null;
  isAuthenticated?: boolean;
}

export function Header({ 
  onBackToHome, 
  onViewBookings, 
  onShowProfile, 
  onShowAuth, 
  onSignOut,
  showBackButton = false, 
  userStats, 
  user, 
  isAuthenticated = false 
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] backdrop-blur-sm border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo and Back Button */}
        <div className="flex items-center space-x-4">
          {showBackButton && (
            <button 
              onClick={onBackToHome}
              className="text-white hover:text-[#ffc107] transition-colors p-2 rounded-lg hover:bg-white/10"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          
          {/* TICKTAH Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#ffc107] to-[#ff9800] rounded-xl flex items-center justify-center">
              <span className="text-black font-bold text-xl">T</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-2xl tracking-wide">TICKTAH</h1>
              <p className="text-[#ffc107] text-xs tracking-widest">BOOK • EXPLORE • EXPERIENCE</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          {/* User Stats - Only show if authenticated */}
          {isAuthenticated && userStats && userStats.totalBookings > 0 && (
            <div className="flex items-center space-x-4 text-white text-sm">
              <div className="text-center">
                <div className="font-bold text-[#ffc107]">{userStats.totalBookings}</div>
                <div className="text-xs">Bookings</div>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <div className="text-center">
                <div className="font-bold text-[#ffc107]">RM {userStats.totalSpent.toFixed(2)}</div>
                <div className="text-xs">Spent</div>
              </div>
            </div>
          )}

          {/* Booking History Button */}
          <Button
            onClick={onViewBookings}
            variant="ghost"
            className="text-white hover:text-[#ffc107] hover:bg-white/10 relative"
          >
            <History className="w-5 h-5 mr-2" />
            My Bookings
            {isAuthenticated && userStats && userStats.totalBookings > 0 && (
              <Badge className="absolute -top-2 -right-2 bg-[#ffc107] text-black text-xs px-1.5 py-0.5 min-w-0">
                {userStats.totalBookings}
              </Badge>
            )}
          </Button>

          {/* Notifications - Only show if authenticated */}
          {isAuthenticated && (
            <Button
              variant="ghost"
              className="text-white hover:text-[#ffc107] hover:bg-white/10 relative"
            >
              <Bell className="w-5 h-5" />
            </Button>
          )}

          {/* User Menu */}
          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="text-white hover:text-[#ffc107] hover:bg-white/10 h-auto py-2"
                >
                  <div className="flex items-center space-x-2">
                    <ImageWithFallback
                      src={user.avatar || ''}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover border-2 border-white/20"
                    />
                    <div className="text-left hidden lg:block">
                      <div className="text-sm font-medium">{user.name}</div>
                      <div className="text-xs text-gray-300 capitalize">{user.provider}</div>
                    </div>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={onShowProfile}>
                  <User className="w-4 h-4 mr-2" />
                  Profile & Settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onViewBookings}>
                  <History className="w-4 h-4 mr-2" />
                  My Bookings
                  {userStats && userStats.totalBookings > 0 && (
                    <Badge className="ml-auto bg-[#ffc107] text-black text-xs">
                      {userStats.totalBookings}
                    </Badge>
                  )}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600">
                  <Bell className="w-4 h-4 mr-2" />
                  Notifications
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onSignOut} className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              onClick={onShowAuth}
              className="bg-[#ffc107] text-black px-6 py-2 rounded-lg font-medium hover:bg-[#ffca28] transition-colors"
            >
              Sign In
            </Button>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center space-x-2">
          {/* Mobile Bookings Button */}
          <Button
            onClick={onViewBookings}
            variant="ghost"
            size="sm"
            className="text-white hover:text-[#ffc107] relative"
          >
            <History className="w-5 h-5" />
            {isAuthenticated && userStats && userStats.totalBookings > 0 && (
              <Badge className="absolute -top-1 -right-1 bg-[#ffc107] text-black text-xs px-1 py-0 min-w-0">
                {userStats.totalBookings}
              </Badge>
            )}
          </Button>

          {/* Mobile User Avatar or Sign In */}
          {isAuthenticated && user ? (
            <>
              <Button
                onClick={onShowProfile}
                variant="ghost"
                size="sm"
                className="text-white hover:text-[#ffc107] p-1"
              >
                <ImageWithFallback
                  src={user.avatar || ''}
                  alt={user.name}
                  className="w-6 h-6 rounded-full object-cover border border-white/20"
                />
              </Button>
              <Button
                onClick={onSignOut}
                variant="ghost"
                size="sm"
                className="text-white hover:text-red-400 p-1"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </>
          ) : (
            <Button
              onClick={onShowAuth}
              size="sm"
              className="bg-[#ffc107] text-black px-3 py-1 text-sm hover:bg-[#ffca28]"
            >
              Sign In
            </Button>
          )}

          <button className="text-white hover:text-[#ffc107] p-2">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}