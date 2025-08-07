import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { ItemGrid } from './components/ItemGrid';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { Dashboard } from './components/Dashboard';
import { ListItemModal } from './components/ListItemModal';

export interface User {
  id: string;
  name: string;
  email: string;
  type: 'donor' | 'recipient';
  location: string;
  verified: boolean;
  avatar?: string;
  bio?: string;
  joinedAt: string;
}

export interface Item {
  id: string;
  title: string;
  description: string;
  category: string;
  condition: 'new' | 'like-new' | 'good' | 'fair';
  images: string[];
  donorId: string;
  donorName: string;
  location: string;
  status: 'available' | 'requested' | 'donated';
  createdAt: string;
  requestedBy?: string[];
}

export interface Request {
  id: string;
  itemId: string;
  recipientId: string;
  recipientName: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [userType, setUserType] = useState<'donor' | 'recipient'>('donor');
  const [currentView, setCurrentView] = useState<'home' | 'dashboard'>('home');
  const [showListModal, setShowListModal] = useState(false);

  const [items, setItems] = useState<Item[]>([
    {
      id: '1',
      title: 'Winter Coat - Medium',
      description: 'Warm winter coat in excellent condition. Perfect for cold weather.',
      category: 'Clothing',
      condition: 'like-new',
      images: ['https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=400'],
      donorId: 'donor1',
      donorName: 'Sarah Johnson',
      location: 'Downtown, City Center',
      status: 'available',
      createdAt: '2025-01-08T10:00:00Z'
    },
    {
      id: '2',
      title: 'Children\'s Books Set',
      description: 'Collection of 15 children\'s books, ages 5-10. Educational and entertaining.',
      category: 'Books',
      condition: 'good',
      images: ['https://images.pexels.com/photos/1741230/pexels-photo-1741230.jpeg?auto=compress&cs=tinysrgb&w=400'],
      donorId: 'donor2',
      donorName: 'Mike Chen',
      location: 'Westside District',
      status: 'available',
      createdAt: '2025-01-07T15:30:00Z'
    },
    {
      id: '3',
      title: 'Kitchen Appliance Bundle',
      description: 'Blender, toaster, and coffee maker. All in working condition.',
      category: 'Electronics',
      condition: 'good',
      images: ['https://images.pexels.com/photos/4226865/pexels-photo-4226865.jpeg?auto=compress&cs=tinysrgb&w=400'],
      donorId: 'donor3',
      donorName: 'Emma Wilson',
      location: 'North Hills',
      status: 'available',
      createdAt: '2025-01-06T09:15:00Z'
    }
  ]);

  const [requests, setRequests] = useState<Request[]>([]);

  const handleAuth = (userData: Omit<User, 'id' | 'joinedAt'>) => {
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      joinedAt: new Date().toISOString()
    };
    setUser(newUser);
    setShowAuthModal(false);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
  };

  const handleListItem = (itemData: Omit<Item, 'id' | 'donorId' | 'donorName' | 'status' | 'createdAt'>) => {
    if (!user) return;

    const newItem: Item = {
      ...itemData,
      id: Date.now().toString(),
      donorId: user.id,
      donorName: user.name,
      status: 'available',
      createdAt: new Date().toISOString()
    };

    setItems(prev => [newItem, ...prev]);
    setShowListModal(false);
  };

  const handleRequestItem = (itemId: string, message: string) => {
    if (!user) return;

    const newRequest: Request = {
      id: Date.now().toString(),
      itemId,
      recipientId: user.id,
      recipientName: user.name,
      message,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    setRequests(prev => [...prev, newRequest]);
    
    setItems(prev => prev.map(item => 
      item.id === itemId 
        ? { ...item, requestedBy: [...(item.requestedBy || []), user.id] }
        : item
    ));
  };

  const openAuth = (mode: 'login' | 'signup', type?: 'donor' | 'recipient') => {
    setAuthMode(mode);
    if (type) setUserType(type);
    setShowAuthModal(true);
  };

  if (currentView === 'dashboard' && user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header 
          user={user} 
          onLogout={handleLogout}
          onNavigate={setCurrentView}
          currentView={currentView}
        />
        <Dashboard 
          user={user} 
          items={items}
          requests={requests}
          onListItem={() => setShowListModal(true)}
        />
        {showListModal && user.type === 'donor' && (
          <ListItemModal
            onClose={() => setShowListModal(false)}
            onSubmit={handleListItem}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header 
        user={user} 
        onAuth={openAuth}
        onLogout={handleLogout}
        onNavigate={setCurrentView}
        currentView={currentView}
      />
      
      <Hero onAuth={openAuth} />
      <Features />
      <HowItWorks />
      
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Available Items</h2>
            <p className="text-xl text-gray-600">
              Discover items waiting for their next loving home
            </p>
          </div>
          <ItemGrid 
            items={items} 
            user={user}
            onRequestItem={handleRequestItem}
            onAuth={openAuth}
          />
        </div>
      </section>

      <Footer />

      {showAuthModal && (
        <AuthModal
          mode={authMode}
          userType={userType}
          onClose={() => setShowAuthModal(false)}
          onSubmit={handleAuth}
          onToggleMode={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
          onToggleType={() => setUserType(userType === 'donor' ? 'recipient' : 'donor')}
        />
      )}
    </div>
  );
}

export default App;