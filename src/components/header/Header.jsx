import React, { useState } from 'react';
import { ArrowRight, Play, Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative overflow-hidden bg-black">
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      
      {/* Navigation */}
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 md:py-6 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Zone FX" className="h-8 sm:h-10 md:h-12 w-auto" />
          </div>
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <a href="#courses" className="text-gray-400 hover:text-green-500 transition-colors text-sm sm:text-base">Courses</a>
            <a href="#features" className="text-gray-400 hover:text-green-500 transition-colors text-sm sm:text-base">Features</a>
            <a href="#testimonials" className="text-gray-400 hover:text-green-500 transition-colors text-sm sm:text-base">Reviews</a>
            <a href="#pricing" className="text-gray-400 hover:text-green-500 transition-colors text-sm sm:text-base">Pricing</a>
          </div>
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <Button variant="ghost" className="text-gray-400 hover:text-white hover:bg-gray-800 text-sm sm:text-base px-4 sm:px-5 py-2">Sign In</Button>
            <Button className="bg-green-600 hover:bg-green-700 text-black text-sm sm:text-base px-5 sm:px-6 py-2">Get Started</Button>
          </div>
          
          {/* Mobile menu button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-400 hover:text-green-500 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-gray-900 border-t border-gray-800 shadow-xl">
            <div className="flex flex-col p-4 space-y-4">
              <a href="#courses" className="text-gray-400 hover:text-green-500 transition-colors py-2">Courses</a>
              <a href="#features" className="text-gray-400 hover:text-green-500 transition-colors py-2">Features</a>
              <a href="#testimonials" className="text-gray-400 hover:text-green-500 transition-colors py-2">Reviews</a>
              <a href="#pricing" className="text-gray-400 hover:text-green-500 transition-colors py-2">Pricing</a>
              <div className="flex flex-col gap-3 pt-4 border-t border-gray-800">
                <Button variant="ghost" className="text-gray-400 hover:text-white hover:bg-gray-800 w-full">Sign In</Button>
                <Button className="bg-green-600 hover:bg-green-700 text-black w-full">Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 sm:space-y-8 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-green-950 border border-green-800 text-green-400 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="hidden sm:inline">Professional Trading Education Platform</span>
              <span className="sm:hidden">Trading Education</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
              Master Trading from
              <span className="block bg-gradient-to-r from-green-500 to-emerald-400 bg-clip-text text-transparent">
                Zero to Hero
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-xl mx-auto md:mx-0 leading-relaxed">
              Zone FX o'quv markazida siz nafaqat forex asoslarini, balki real bozor
              strategiyalarini ham o'rganasiz. Yutuqqa birinchi qadamni bugun tashlang!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-black group w-full sm:w-auto">
                Start Learning Free
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="border-green-600 text-green-500 hover:bg-green-950 group w-full sm:w-auto">
                <Play className="mr-2 w-4 h-4" />
                Watch Demo
              </Button>
            </div>

          </div>

          <div className="relative mt-8 md:mt-0 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl blur-3xl opacity-20"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-green-800/50 w-full max-w-lg">
              <img
                src="/zf.jpg"
                alt="Zone FX Trading Platform"
                className="w-full h-auto"
                onError={(e) => {
                  console.error('Rasm yuklanmadi:', e.target.src);
                }}
              />
            </div>

            {/* Floating Stats Cards - Hidden on mobile, visible on tablets and up */}
            <div className="hidden lg:block absolute -left-4 top-1/4 bg-gray-900 border border-green-800 rounded-xl shadow-lg p-3 max-w-[140px]">
              <div className="text-green-500 text-xs">Portfolio Growth</div>
              <div className="text-xl text-white">+127%</div>
              <div className="text-xs text-gray-400">Last 6 months</div>
            </div>

            <div className="hidden lg:block absolute -right-4 bottom-1/4 bg-gray-900 border border-green-800 rounded-xl shadow-lg p-3 max-w-[140px]">
              <div className="text-green-500 text-xs">Success Rate</div>
              <div className="text-xl text-white">94%</div>
              <div className="text-xs text-gray-400">Student satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
