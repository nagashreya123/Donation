import React, { useState } from 'react';
import { Plus, Package, Heart, Users, TrendingUp } from 'lucide-react';
import { User, Item, Request } from '../App';
import { ItemCard } from './ItemCard';

interface DashboardProps {
  user: User;
  items: Item[];
  requests: Request[];
  onListItem: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  items, 
  requests, 
  onListItem 
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'items' | 'requests'>('overview');

  const userItems = items.filter(item => item.donorId === user.id);
  const userRequests = requests.filter(request => request.recipientId === user.id);
  const receivedRequests = requests.filter(request => 
    userItems.some(item => item.id === request.itemId)
  );

  const stats = [
    {
      icon: Package,
      label: user.type === 'donor' ? 'Items Donated' : 'Items Received',
      value: user.type === 'donor' ? userItems.filter(item => item.status === 'donated').length : 0,
      color: 'bg-emerald-100 text-emerald-600'
    },
    {
      icon: Heart,
      label: user.type === 'donor' ? 'Active Listings' : 'Pending Requests',
      value: user.type === 'donor' ? userItems.filter(item => item.status === 'available').length : userRequests.filter(req => req.status === 'pending').length,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Users,
      label: user.type === 'donor' ? 'People Helped' : 'Requests Made',
      value: user.type === 'donor' ? receivedRequests.length : userRequests.length,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: TrendingUp,
      label: 'Community Impact',
      value: '95%',
      color: 'bg-pink-100 text-pink-600'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {user.name}!
            </h1>
            <p className="text-gray-600 mt-1">
              {user.type === 'donor' 
                ? 'Continue making a difference in your community' 
                : 'Find items that can help you thrive'
              }
            </p>
          </div>
          {user.type === 'donor' && (
            <button
              onClick={onListItem}
              className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>List New Item</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'items', label: user.type === 'donor' ? 'My Donations' : 'Available Items' },
              { id: 'requests', label: user.type === 'donor' ? 'Received Requests' : 'My Requests' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {userItems.slice(0, 3).map(item => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <img src={item.images[0]} alt={item.title} className="w-12 h-12 rounded-lg object-cover" />
                        <div>
                          <p className="font-medium text-gray-900">{item.title}</p>
                          <p className="text-sm text-gray-500">Listed {new Date(item.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.status === 'available' ? 'bg-green-100 text-green-800' : 
                        item.status === 'requested' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'items' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {user.type === 'donor' ? 'Your Donated Items' : 'Browse Available Items'}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(user.type === 'donor' ? userItems : items.filter(item => item.status === 'available')).map(item => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    user={user}
                    onRequestItem={() => {}}
                    onAuth={() => {}}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'requests' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {user.type === 'donor' ? 'Requests for Your Items' : 'Your Requests'}
              </h3>
              <div className="space-y-4">
                {(user.type === 'donor' ? receivedRequests : userRequests).map(request => {
                  const item = items.find(i => i.id === request.itemId);
                  return (
                    <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            {item && (
                              <img src={item.images[0]} alt={item.title} className="w-12 h-12 rounded-lg object-cover" />
                            )}
                            <div>
                              <p className="font-medium text-gray-900">{item?.title}</p>
                              <p className="text-sm text-gray-500">
                                {user.type === 'donor' ? `Request from ${request.recipientName}` : `Your request`}
                              </p>
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm mb-2">{request.message}</p>
                          <p className="text-xs text-gray-500">
                            Requested on {new Date(request.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          request.status === 'approved' ? 'bg-green-100 text-green-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {request.status}
                        </span>
                      </div>
                      {user.type === 'donor' && request.status === 'pending' && (
                        <div className="flex space-x-2 mt-3">
                          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors text-sm">
                            Approve
                          </button>
                          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                            Decline
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};