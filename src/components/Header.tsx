import React from 'react';
import { Heart, User, LogOut, Home, LayoutDashboard } from 'lucide-react';
import { User as UserType } from '../App';

interface HeaderProps {
  user: UserType | null;
  onAuth?: (mode: 'login' | 'signup', type?: 'donor' | 'recipient') => void;
  onLogout?: () => void;
  onNavigate?: (view: 'home' | 'dashboard') => void;
  currentView?: string;
}

export const Header: React.FC<HeaderProps> = ({ 
  user, 
  onAuth, 
  onLogout, 
  onNavigate,
  currentView 
}) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onNavigate?.('home')}
          >
            <Heart className="h-8 w-8 text-emerald-600" />
            <span className="text-xl font-bold text-gray-900">GiveForward</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => onNavigate?.('home')}
              className={`text-gray-700 hover:text-emerald-600 transition-colors ${
                currentView === 'home' ? 'text-emerald-600 font-medium' : ''
              }`}
            >
              Browse Items
            </button>
            <a href="#how-it-works" className="text-gray-700 hover:text-emerald-600 transition-colors">
              How It Works
            </a>
            <a href="#about" className="text-gray-700 hover:text-emerald-600 transition-colors">
              About
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <button
                  onClick={() => onNavigate?.('home')}
                  className={`p-2 rounded-lg hover:bg-gray-100 transition-colors ${
                    currentView === 'home' ? 'bg-gray-100 text-emerald-600' : 'text-gray-600'
                  }`}
                  title="Home"
                >
                  <Home className="h-5 w-5" />
                </button>
                <button
                  onClick={() => onNavigate?.('dashboard')}
                  className={`p-2 rounded-lg hover:bg-gray-100 transition-colors ${
                    currentView === 'dashboard' ? 'bg-gray-100 text-emerald-600' : 'text-gray-600'
                  }`}
                  title="Dashboard"
                >
                  <LayoutDashboard className="h-5 w-5" />
                </button>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-sm font-medium text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{user.type}</p>
                    </div>
                  </div>
                  <button
                    onClick={onLogout}
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                    title="Logout"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={() => onAuth?.('login')}
                  className="text-gray-700 hover:text-emerald-600 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => onAuth?.('signup')}
                  className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};