import React from 'react';
import { ArrowRight, Heart, Users, Package } from 'lucide-react';

interface HeroProps {
  onAuth: (mode: 'login' | 'signup', type?: 'donor' | 'recipient') => void;
}

export const Hero: React.FC<HeroProps> = ({ onAuth }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block">Turn unused items</span>
                <span className="block text-emerald-600">into meaningful gifts</span>
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Connect with your community through giving. Every donation creates a positive impact, 
                and every recipient gets exactly what they need. Join thousands making a difference.
              </p>
              
              <div className="mt-8 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <button
                    onClick={() => onAuth('signup', 'donor')}
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 md:py-4 md:text-lg md:px-10 transition-all transform hover:scale-105"
                  >
                    Start Donating
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <button
                    onClick={() => onAuth('signup', 'recipient')}
                    className="w-full flex items-center justify-center px-8 py-3 border border-emerald-600 text-base font-medium rounded-md text-emerald-600 bg-white hover:bg-emerald-50 md:py-4 md:text-lg md:px-10 transition-all"
                  >
                    Find Items
                  </button>
                </div>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-6">
                <div className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto bg-emerald-100 rounded-full">
                    <Package className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div className="mt-2">
                    <div className="text-2xl font-bold text-gray-900">15k+</div>
                    <div className="text-sm text-gray-500">Items Donated</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto bg-blue-100 rounded-full">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="mt-2">
                    <div className="text-2xl font-bold text-gray-900">8.5k</div>
                    <div className="text-sm text-gray-500">Happy Recipients</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto bg-orange-100 rounded-full">
                    <Heart className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="mt-2">
                    <div className="text-2xl font-bold text-gray-900">95%</div>
                    <div className="text-sm text-gray-500">Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
          src="https://images.pexels.com/photos/6995074/pexels-photo-6995074.jpeg?auto=compress&cs=tinysrgb&w=800"
          alt="People sharing and donating items in community"
        />
      </div>
    </div>
  );
};