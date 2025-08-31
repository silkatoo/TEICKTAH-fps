import { Star, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0f2027] to-[#000000] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#ffc107] to-[#ff9800] rounded-xl flex items-center justify-center">
                <span className="text-black font-bold text-xl">T</span>
              </div>
              <div>
                <span className="text-2xl font-bold tracking-wider">TICKTAH</span>
                <div className="text-[#ffc107] text-xs tracking-widest">BOOK • EXPLORE • EXPERIENCE</div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your gateway to premium cinema experiences and unforgettable travel adventures. 
              Discover Malaysia's best destinations and entertainment in one platform.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#ffc107] hover:text-black transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#ffc107] hover:text-black transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#ffc107] hover:text-black transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#ffc107] hover:text-black transition-all duration-300">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-[#ffc107]">Quick Access</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-[#ffc107] transition-colors duration-300">Book Tickets</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#ffc107] transition-colors duration-300">Explore Trips</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#ffc107] transition-colors duration-300">My Bookings</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#ffc107] transition-colors duration-300">Special Offers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#ffc107] transition-colors duration-300">Help Center</a></li>
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-[#2e7d32]">Experiences</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-[#2e7d32] transition-colors duration-300">Premium Cinema</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#2e7d32] transition-colors duration-300">Urban Adventures</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#2e7d32] transition-colors duration-300">Nature Escapes</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#2e7d32] transition-colors duration-300">Cultural Heritage</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#2e7d32] transition-colors duration-300">Food Adventures</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Get In Touch</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#ffc107] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">TICKTAH Headquarters</p>
                  <p className="text-gray-300">KLCC, Kuala Lumpur, Malaysia</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#ffc107]" />
                <p className="text-gray-300">+60 3-2161-TICK (8425)</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#ffc107]" />
                <p className="text-gray-300">hello@ticktah.my</p>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="font-semibold mb-3">Stay in the Loop</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-l-lg focus:outline-none focus:border-[#ffc107] text-white placeholder-gray-400"
                />
                <button className="px-6 py-2 bg-gradient-to-r from-[#ffc107] to-[#ff9800] text-black font-semibold rounded-r-lg hover:shadow-lg transition-all duration-300">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 TICKTAH. All rights reserved. | Redefining Entertainment & Travel
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-[#ffc107] transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-[#ffc107] transition-colors duration-300">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-[#ffc107] transition-colors duration-300">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}