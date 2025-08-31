import { Play } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function NatureHighlight() {
  return (
    <section id="explore" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1721151599824-ca38a4b73292?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheXNpYSUyMHdhdGVyZmFsbCUyMHJhaW5mb3Jlc3R8ZW58MXx8fHwxNzU2MzkyNTE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Malaysia Rainforest Waterfall"
          className="w-full h-full object-cover"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2e7d32]/30 to-[#0f2027]/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-6 hover:bg-white/30 transition-all duration-300 cursor-pointer group">
            <Play className="w-8 h-8 text-white ml-1 group-hover:scale-110 transition-transform duration-300" />
          </div>
        </div>

        <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Where movies meet
          <span className="block bg-gradient-to-r from-[#2e7d32] to-[#ffc107] bg-clip-text text-transparent">
            nature
          </span>
        </h2>
        
        <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
          Immersive cinematic journeys that blend storytelling with Malaysia's natural beauty.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button className="bg-gradient-to-r from-[#2e7d32] to-[#4caf50] text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-[#2e7d32]/25">
            Explore Nature Trips
          </Button>
          <Button variant="outline" className="border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-gray-800 transform hover:scale-105 transition-all duration-300">
            View All Experiences
          </Button>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <div className="flex space-x-2">
          <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
          <div className="w-2 h-2 bg-white/20 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
      </div>
    </section>
  );
}